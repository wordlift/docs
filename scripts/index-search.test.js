const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { test } = require("node:test");
const { getSiteRecords, replaceIndex } = require("./index-search");
const { getRecords } = require("./search-records");

const URL_ = "https://docs.wordlift.io/guide/";
const page = (article, head = "") =>
  `<html><head>${head}</head><body><div id="__docusaurus"><article>${article}</article></div></body></html>`;

test("creates one record per heading and paragraph", () => {
  const records = getRecords(
    page(`<h1>Guide</h1><p>Intro.</p>
      <h2 id="setup">Setup<a href="#setup">\u200b</a></h2><p>Install <b>it</b>;</p>
      <h3 id="linux">Linux</h3><h2 id="next">Next</h2>`),
    URL_,
  );
  assert.deepEqual(
    records.map((r) => [r.type, r.url, r.hierarchy.lvl1, r.hierarchy.lvl2, r.content, r.weight.level]),
    [
      ["lvl0", URL_, null, null, null, 100],
      ["content", URL_, null, null, "Intro", 0],
      ["lvl1", `${URL_}#setup`, "Setup \u200b", null, null, 90],
      ["content", `${URL_}#setup`, "Setup \u200b", null, "Install  it ", 0],
      ["lvl2", `${URL_}#linux`, "Setup \u200b", "Linux", null, 80],
      ["lvl1", `${URL_}#next`, "Next", null, null, 90],
    ],
  );
  assert.ok(records.every((r) => r.hierarchy.lvl0 === "Guide"));
});

test("keeps the object ID of the retired scraper", () => {
  // Read from the live index, where the scraper created it.
  const url = "https://docs.wordlift.io/api/gsc-url-inspections/google-search-console-url-inspections/";
  const [record] = getRecords(page("<h1>Google Search Console - URL Inspections</h1>"), url);
  assert.equal(record.objectID, "ff28ff618a027b76ade2766c45c160adf8250630");
});

test("finds the closest anchor", () => {
  const anchorOf = (article) => getRecords(page(article), URL_).at(-1).anchor;
  assert.equal(anchorOf('<h2><a id="first"></a><a name="last"></a>Title</h2>'), "last");
  assert.equal(anchorOf('<div id="before"></div><section><h2>Title</h2></section>'), "before");
  assert.equal(anchorOf('<h2 id="__hidden">Title</h2>'), null);
});

test("escapes markup", () => {
  const [record] = getRecords(page(`<p>&lt;b&gt; "R&amp;D" 'x'</p>`), URL_);
  assert.equal(record.content, "&lt;b&gt; &quot;R&D&quot; &#x27;x&#x27;");
});

test("skips empty nodes, headings that wrap a paragraph, and noindex pages", () => {
  const records = getRecords(page("<h2></h2><p> </p><h3><p>Contact</p></h3>"), URL_);
  assert.deepEqual(records.map((r) => [r.type, r.content]), [["content", "Contact"]]);
  for (const attribute of ["name", "property"]) {
    const robots = `<meta ${attribute}="robots" content="noindex, follow">`;
    assert.deepEqual(getRecords(page("<h1>Search</h1>", robots), URL_), []);
  }
});

test("adds the page metadata", () => {
  const [record] = getRecords(
    page(
      "<h1>Guide</h1>",
      `<meta name="docsearch:language" content="en"><meta name="docsearch:version" content="1, current">
       <meta name="docsearch:empty" content="">`,
    ),
    URL_,
  );
  assert.equal(record.language, "en");
  assert.deepEqual(record.version, ["1", "current"]);
  assert.ok(!("empty" in record));
});

test("indexes the pages that are linked from the home page", (t) => {
  const buildDir = fs.mkdtempSync(path.join(os.tmpdir(), "index-search-"));
  t.after(() => fs.rmSync(buildDir, { recursive: true }));
  const write = (name, html) => {
    fs.mkdirSync(path.join(buildDir, name), { recursive: true });
    fs.writeFileSync(path.join(buildDir, name, "index.html"), page(html));
  };
  write("", `<h1>Home</h1><a href="/guide#setup">1</a><a href="/llms.txt">2</a>
    <a href="https://wordlift.io/blog/">3</a><a href="http://[">4</a><a href="mailto:a@b.c">5</a><a href="/50%/">6</a>`);
  write("guide", '<h1>Guide</h1><a href="next/">1</a><a href="/">2</a>');
  write("guide/next", "<h1>Next</h1>");
  write("orphan", "<h1>Orphan</h1>");
  const warn = t.mock.method(console, "warn", () => {});

  assert.deepEqual(
    getSiteRecords(buildDir).map((record) => record.url),
    ["https://docs.wordlift.io", URL_, `${URL_}next/`],
  );
  assert.deepEqual(
    warn.mock.calls.map((call) => call.arguments),
    [["Skipped a malformed link: https://docs.wordlift.io/50%/"]],
  );
});

/** Records the calls, and fails the one named `failOn`. */
function fakeClient(failOn) {
  const calls = [];
  const call = (name, describe) => async (request) => {
    calls.push(describe(request));
    if (name === failOn) throw new Error("Not enough rights");
    return { taskID: calls.length };
  };
  return {
    calls,
    operationIndex: call("operationIndex", ({ indexName, operationIndexParams: params }) =>
      [params.operation, indexName, params.destination].join(" "),
    ),
    clearObjects: call("clearObjects", ({ indexName }) => `clear ${indexName}`),
    saveObjects: call("saveObjects", ({ indexName, objects }) => `save ${indexName} ${objects.length}`),
    waitForTask: async () => {},
  };
}

test("fills a temporary index and moves it over the live one", async () => {
  const client = fakeClient();
  await replaceIndex(client, [{ objectID: "1" }, { objectID: "2" }], 2);
  assert.deepEqual(client.calls, [
    "copy docs_wordlift_io docs_wordlift_io_tmp",
    "clear docs_wordlift_io_tmp",
    "save docs_wordlift_io_tmp 2",
    "move docs_wordlift_io_tmp docs_wordlift_io",
  ]);
});

test("leaves the live index alone when something goes wrong", async () => {
  const tooFew = fakeClient();
  await assert.rejects(replaceIndex(tooFew, [{ objectID: "1" }], 2), /index was not changed/);
  assert.deepEqual(tooFew.calls, []);

  const refused = fakeClient("saveObjects");
  await assert.rejects(replaceIndex(refused, [{ objectID: "1" }], 1), /Not enough rights/);
  assert.ok(!refused.calls.some((call) => call.startsWith("move")));
});
