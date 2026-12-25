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
const BUILD_DIR = path.join(__dirname, "..", "build");
/** The site has about 5,000 records: far fewer means that the build is broken. */
const MIN_RECORDS = 2500;

/**
 * Follows links from the home page, as the scraper did. The sitemap also lists
 * outdated pages that nothing links to, which must stay out of search.
 */
function getSiteRecords(buildDir) {
  const urls = new Set([`${SITE_URL}/`]);
  const records = [];

  for (const url of urls) {
    const file = path.join(buildDir, decodeURIComponent(new URL(url).pathname), "index.html");
    if (!fs.existsSync(file)) continue; // Not a page, for example a download.
    const html = fs.readFileSync(file, "utf8");
    records.push(...getRecords(html, url));
    getLinks(html, url).forEach((link) => urls.add(link)); // Also visited by this loop.
  }
  return records;
}

/**
 * Replaces the index in one step, so search never serves a partial index.
 * Algolia keeps the index's settings, rules and synonyms.
 */
async function replaceIndex(client, records, minRecords = MIN_RECORDS) {
  if (records.length < minRecords) {
    throw new Error(
      `Found ${records.length} records, expected at least ${minRecords}: the index was not changed.`,
    );
  }
  await client.replaceAllObjects({ indexName: INDEX_NAME, objects: records });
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
