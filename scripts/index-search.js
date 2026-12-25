/**
 * Indexes the built site into Algolia, after `npm run build`.
 *
 * Stopgap for the algolia/docsearch-scraper Docker image, which was removed
 * from Docker Hub.
 *
 *   ALGOLIA_APP_ID=... ALGOLIA_WRITE_KEY=... npm run index:search
 *   npm run index:search -- --dry-run   # only counts the records
 */
const fs = require("fs");
const path = require("path");
const { algoliasearch } = require("algoliasearch");
const { getLinks, getRecords } = require("./search-records");

const SITE_URL = "https://docs.wordlift.io";
const INDEX_NAME = "docs_wordlift_io";
/** The scraper's name for it, in case the write key is limited to these two. */
const TMP_INDEX_NAME = `${INDEX_NAME}_tmp`;
const BUILD_DIR = path.join(__dirname, "..", "build");
/** The site has about 5,000 records: far fewer means that the build is broken. */
const MIN_RECORDS = 2500;

/** The URL's decoded path, or null when it has a malformed `%` escape. */
function decodePath(url) {
  try {
    return decodeURIComponent(new URL(url).pathname);
  } catch {
    return null;
  }
}

/**
 * Follows links from the home page, as the scraper did. The sitemap also lists
 * outdated pages that nothing links to, which must stay out of search.
 */
function getSiteRecords(buildDir) {
  const homeUrl = `${SITE_URL}/`;
  const urls = new Set([homeUrl]);
  const records = [];

  for (const url of urls) {
    const page = decodePath(url);
    if (page === null) {
      console.warn(`Skipped a malformed link: ${url}`);
      continue;
    }
    const file = path.join(buildDir, page, "index.html");
    if (!fs.existsSync(file)) continue; // Not a page, for example a download.
    const html = fs.readFileSync(file, "utf8");
    // The scraper indexed the home page without the slash, and IDs depend on it.
    records.push(...getRecords(html, url === homeUrl ? SITE_URL : url));
    getLinks(html, url).forEach((link) => urls.add(link)); // Also visited by this loop.
  }
  return records;
}

/**
 * Fills a temporary index, then moves it over the live one, so search never
 * serves a partial index. The settings, rules and synonyms are kept.
 *
 * Unlike the client's `replaceAllObjects`, the temporary index has a fixed name,
 * so the next run reuses what a cancelled deploy leaves behind.
 */
async function replaceIndex(client, records, minRecords = MIN_RECORDS) {
  if (records.length < minRecords) {
    throw new Error(
      `Found ${records.length} records, expected at least ${minRecords}: the index was not changed.`,
    );
  }
  const wait = ({ taskID }) => client.waitForTask({ indexName: TMP_INDEX_NAME, taskID });

  await wait(
    await client.operationIndex({
      indexName: INDEX_NAME,
      operationIndexParams: {
        operation: "copy",
        destination: TMP_INDEX_NAME,
        scope: ["settings", "rules", "synonyms"],
      },
    }),
  );
  await wait(await client.clearObjects({ indexName: TMP_INDEX_NAME }));
  await client.saveObjects({
    indexName: TMP_INDEX_NAME,
    objects: records,
    waitForTasks: true,
  });
  await wait(
    await client.operationIndex({
      indexName: TMP_INDEX_NAME,
      operationIndexParams: { operation: "move", destination: INDEX_NAME },
    }),
  );
}

async function main() {
  const records = getSiteRecords(BUILD_DIR);
  console.log(`Found ${records.length} records.`);
  if (process.argv.includes("--dry-run")) return;

  const { ALGOLIA_APP_ID, ALGOLIA_WRITE_KEY } = process.env;
  if (!ALGOLIA_APP_ID || !ALGOLIA_WRITE_KEY) {
    throw new Error("Set ALGOLIA_APP_ID and ALGOLIA_WRITE_KEY.");
  }
  await replaceIndex(algoliasearch(ALGOLIA_APP_ID, ALGOLIA_WRITE_KEY), records);
  console.log(`Replaced ${INDEX_NAME}.`);
}

if (require.main === module) {
  main().catch((error) => {
    console.error(`Search indexing failed: ${error.message}`);
    process.exitCode = 1;
  });
}

module.exports = { getSiteRecords, replaceIndex };
