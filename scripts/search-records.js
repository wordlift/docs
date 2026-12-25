/**
 * Turns a built page into Algolia records.
 *
 * Produces the same records, including `objectID`, as the retired
 * algolia/docsearch-scraper v1.16.0 did with this site's config, so that the
 * index settings, ranking and click analytics keep working unchanged.
 * Reference: https://github.com/algolia/docsearch-scraper
 * (scraper/src/strategies/default_strategy.py).
 */
const { createHash } = require("crypto");
const cheerio = require("cheerio");

const LEVELS = ["lvl0", "lvl1", "lvl2", "lvl3", "lvl4", "lvl5", "lvl6"];
const HEADING_LEVELS = { h2: "lvl1", h3: "lvl2", h4: "lvl3", h5: "lvl4", h6: "lvl5" };
const SELECTOR =
  "h1, article h2, article h3, article h4, article h5, article h6, article p";

const emptyLevels = () => Object.fromEntries(LEVELS.map((level) => [level, null]));

/** Escapes like the scraper: everything except `&`, which it leaves as is. */
const escapeHtml = (text) =>
  text
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");

function textNodes(node) {
  if (node.type === "text") return [node.data];
  return (node.children ?? []).flatMap(textNodes);
}

function getText(node) {
  const text = textNodes(node)
    .filter(Boolean)
    .join(" ")
    .trim()
    .replace(/^[.,;:§¶]+|[.,;:§¶]+$/g, "");
  return text === "" ? null : escapeHtml(text);
}

const ownAnchor = (node) => {
  const anchor = node.attribs?.name ?? node.attribs?.id;
  return anchor && !anchor.startsWith("__") ? anchor : null;
};

/** The element's own anchor, else its last child's, else the closest before it. */
function getAnchor($, node) {
  const own = ownAnchor(node);
  if (own) return own;

  const child = $(node).find("[name],[id]").last().get(0);
  const inner = child && ownAnchor(child);
  if (inner) return inner;

  for (let el = node; el; el = el.parent) {
    for (let sibling = el; sibling; sibling = sibling.prev) {
      const anchor = ownAnchor(sibling);
      if (anchor) return anchor;
    }
  }
  return null;
}

/** Matches Python's `json.dumps(value, sort_keys=True)`, which the ID hashes. */
function pythonJson(value) {
  if (value !== null && typeof value === "object") {
    const entries = Object.keys(value)
      .sort()
      .map((key) => `${pythonJson(key)}: ${pythonJson(value[key])}`);
    return `{${entries.join(", ")}}`;
  }
  return JSON.stringify(value).replace(
    /[\u007f-\uffff]/g,
    (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`,
  );
}

function getObjectID(hierarchy, position, url) {
  const filled = Object.fromEntries(
    Object.entries(hierarchy).filter(([, value]) => value !== null),
  );
  return createHash("sha1")
    .update(pythonJson({ hierarchy_to_hash: filled, position, url }))
    .digest("hex");
}

/** Reads `<meta name="docsearch:*">`, which Docusaurus adds to each page. */
function getMetadata($) {
  const metadata = {};
  $("meta[name^='docsearch:']").each((_, meta) => {
    const name = meta.attribs.name.slice("docsearch:".length);
    const content = meta.attribs.content;
    if (!content) return;
    metadata[name] =
      name === "version" ? content.split(",").map((token) => token.trim()) : content;
  });
  return metadata;
}

/**
 * @param {string} html the built page
 * @param {string} pageUrl its public URL
 * @returns {object[]} one record per heading and paragraph
 */
function getRecords(html, pageUrl) {
  const $ = cheerio.load(html);
  // Docusaurus writes `property="robots"` on some pages.
  if ($("meta:is([name='robots'],[property='robots'])[content*='noindex']").length > 0) {
    return [];
  }

  const metadata = getMetadata($);
  const records = [];
  let headings = emptyLevels();
  let anchors = emptyLevels();

  $(SELECTOR).each((position, node) => {
    const type = node.name === "h1" ? "lvl0" : (HEADING_LEVELS[node.name] ?? "content");
    // The API pages have `<h3><p>Contact</p></h3>`. The scraper saw an empty
    // heading there and indexed the paragraph, so skip the duplicate heading.
    const wrapsParagraph = type !== "content" && $(node).children("p").length > 0;
    const text = wrapsParagraph ? null : getText(node);

    if (type !== "content") {
      const depth = LEVELS.indexOf(type);
      const keepParents = (levels, value) =>
        Object.fromEntries(
          LEVELS.map((level, index) => [
            level,
            index < depth ? levels[level] : index === depth ? value : null,
          ]),
        );
      headings = keepParents(headings, text);
      anchors = keepParents(anchors, getAnchor($, node));
    }
    if (text === null) return;

    const content = type === "content" ? text : null;
    const hierarchy = { ...headings, lvl0: headings.lvl0 ?? "" };
    const radio = { ...emptyLevels(), ...(type !== "content" && { [type]: text }) };
    delete radio.lvl6; // The scraper only lists the configured levels here.
    const anchor = LEVELS.map((level) => anchors[level]).findLast((a) => a !== null) ?? null;
    const url = anchor === null ? pageUrl : `${pageUrl}#${anchor}`;

    records.push({
      objectID: getObjectID(hierarchy, position, url),
      type,
      url,
      url_without_anchor: pageUrl,
      url_without_variables: url,
      no_variables: true,
      anchor,
      content,
      content_camel: content,
      hierarchy,
      hierarchy_camel: [hierarchy],
      hierarchy_radio: radio,
      hierarchy_radio_camel: radio,
      tags: [],
      weight: {
        page_rank: 0,
        level: type === "content" ? 0 : 100 - LEVELS.indexOf(type) * 10,
        position,
      },
      ...metadata,
    });
  });

  return records;
}

/** The site's pages that a page links to, as absolute URLs with a trailing slash. */
function getLinks(html, pageUrl) {
  const $ = cheerio.load(html);
  const { origin } = new URL(pageUrl);
  return $("a[href]")
    .toArray()
    .filter((link) => URL.canParse(link.attribs.href, pageUrl))
    .map((link) => new URL(link.attribs.href, pageUrl))
    .filter((url) => url.origin === origin)
    .map((url) => `${origin}${url.pathname.replace(/\/?$/, "/")}`);
}

module.exports = { getLinks, getRecords };
