---
title: Ask your AI assistant about Monitor
description: Ask your AI assistant about your Monitor results through the WordLift MCP Server, from AI readiness opportunities to the pages that fail and where to fix them, decide what to fix first, and create or change segments and expectations in plain language.
sidebar_position: 4
last_updated: 2026-12-29
---

# Ask your AI assistant about Monitor

Ask your AI assistant about your Monitor results instead of reading them in the dashboard. Assistants such as Claude and ChatGPT connect through the WordLift Model Context Protocol (MCP) Server. They read the same AI readiness, bot readiness and semantic data quality results you see in **Monitor** > **Status**, and the page results you see in **Monitor** > **URLs**, and answer in plain language.

Use it to get a quick summary of your site, compare segments, find the pages that have a problem, decide which fixes to make first, or create and change your segments and expectations.

## Prerequisites

- WordLift has set up the pages to monitor for your account, and at least 1 monitoring run has finished.
- You have connected the WordLift MCP Server to your AI assistant. For the setup steps, see [Agent WordLift MCP integration](../agent-wordlift/integrations.md#agent-wordlift-model-context-protocol-mcp-integration).
- For answers about segments, you have segments with expectations (see [Define segments and expectations](./define-segments-and-expectations.md)).

## Ask about your monitored pages

1. Open a new chat in your assistant and check that the WordLift tools are turned on.
2. Ask about your site, for example:
   - "What can you tell me about my monitored URLs?"
   - "How is my website doing?"
   - "Which segments need the most attention?"
   - "Which AI crawlers can reach my site?"
   - "Why does the Product segment score so low?"
3. Read the answer. For a question about your monitored URLs, the assistant lists each segment with its number of pages. It also shows the required rules each segment passes and the recommended markup it is missing.

   ![The assistant summarizes monitored URLs by segment, with required rules and recommended markup gaps](/img/monitor/mcp-monitored-urls.png)

For a question about your whole site, the assistant follows the dashboard's order: AI readiness first, then bot readiness, then semantic data quality.

### Read the scores in the answers

The assistant reports the same scores as the dashboard (see [Scores in the Monitor reference](./reference.md#scores)). Two cases often raise questions:

- **A segment with no score.** A segment whose rules are all recommended has no score by design. The assistant shows it as "—", like the dashboard, and leaves it out of a ranking by score.
- **A warning.** On a segment, a warning means only recommended rules fail: the assistant suggests it as an improvement, not as a failure.

## Ask about AI readiness

Ask what your site could do to be found, understood and used by AI. For what each check verifies, see [Site-wide checks in the Monitor reference](./reference.md#site-wide-checks).

1. Ask, for example:
   - "How ready is my site for AI?"
   - "What could I add to help AI understand my site?"
   - "Which AI crawlers does my robots.txt block, and which does it allow?"
   - "How do I publish an llms.txt?"
   - "When did Monitor last check AI readiness?"
2. Read the answer. For each check, the assistant gives its state, what the last check found and, when there is something to do, the next step: how to add it, how to fix it, or what it means if it is intentional.

Like the dashboard, the assistant presents a missing signal as an opportunity that depends on your goals, not as a failure. A crawler you block is reported as your policy. A check that couldn't run, for example because your bot protection refused the request, is reported as not verified, not as missing.

## Ask about a segment

Ask about one segment by its name to see which rules hold it back and on how many pages.

1. Ask, for example:
   - "How is the Blog segment doing?"
   - "Which rules does the Product segment fail, and on how many pages?"
   - "Which required rules fail on product pages?"
   - "Which of my segments have no required rules?"
2. Read the answer. For each expectation of the segment, the assistant gives its severity and how many of the segment's pages pass it, fail it or are still waiting for a result.

Name the segment as it appears in the dashboard, in any case: you don't need its ID. Monitor never answers about a segment with a similar name instead: if no segment has the name you give, the assistant suggests the closest names, or lists your segments.

To see which pages are behind these numbers, ask for them (see [Find the pages that have a problem](#find-the-pages-that-have-a-problem)).

## Find the pages that have a problem

Ask which pages are behind a number in the report, instead of filtering the list in **Monitor** > **URLs**.

1. Ask, for example:
   - "Which pages have no title?"
   - "Which pages of the Blog segment have structured data errors?"
   - "Which are my slowest pages?"
   - "Which pages under /products have a failing check?"
   - "Which pages are in no segment?"
2. Read the answer. The assistant says how many pages match and lists the first ones, at most 10 at a time. For each page, it can tell you the status, the checks that fail or warn, and how many required and recommended rules the page passes or fails.
3. Ask "Show me the others" to get the next pages.

A page's status comes from its checks alone, so a page can be OK and still fail an expectation. Ask for the pages with the lowest expectation score to find those.

## Ask about one page

Ask about a page by its full URL to see what is wrong with it and where to fix it.

1. Ask, for example:
   - "What is wrong with https://example.com/blog/my-post?"
   - "Which rules does this page fail?"
   - "Which structured data errors does this page have, and where do I fix them?"
   - "Which resources are broken on this page?"
2. Read the answer. The assistant gives the result of each check on the page, the rules the page fails, its structured data errors and the resources that failed to load.

For each structured data error, the assistant tells you where to fix it:

- **On your website.** The error is in your site's own markup, for example from your theme, a plugin or a custom integration.
- **In the WordLift platform.** WordLift provides that data: fix it on the entity in WordLift.
- **Not determined.** Monitor couldn't tell where the data comes from.

On a page with many errors, the assistant sees the first ones and the total. Recommended properties that are missing are optional enhancements, not errors: they don't affect the check or the score.

The answer covers only pages that are already monitored, as they were at the last check. For the entities found on the page and the JSON-LD differences, open the page in the dashboard (see [Inspect URL results](./inspect-url-results.md)).

## Decide what to fix first

Ask which segments need the most attention. The assistant ranks segments by their failing checks and explains why each one matters, so you get a starting point for your backlog.

If your Knowledge Graph is also connected to Google Search Console, the assistant can weigh the Monitor results against your search traffic. In this example, it ranks a segment first despite its fewer failing checks, because that segment holds the page with the most impressions.

![The assistant ranks the segments that need the most attention](/img/monitor/mcp-segment-priorities.png)

Ask follow-up questions in the same chat to narrow down a segment or a rule. You can also ask the assistant to turn the answer into an action plan for your team.

## Create and change segments

Ask the assistant to set up your segments instead of editing them in **Monitor** > **Segments**. For what a segment is and how it matches pages, see [Define segments and expectations](./define-segments-and-expectations.md).

1. Ask for the change, for example:
   - "Which segments do I have in Monitor?"
   - "Create a Blog segment with every page under /blog, and /blog itself."
   - "Add the page /about to the Blog segment."
   - "Rename the Blog segment to Articles."
   - "Delete the Articles segment."
2. Read the answer. The assistant reports the segment as Monitor saved it, with its glob patterns, its static URLs and how many monitored pages it matches now.

The assistant writes paths such as `/blog` on your account's website, so you don't need to give it the domain. A change applies only to what you ask for: adding a page keeps the segment's other patterns and URLs.

A segment only selects pages that are already monitored. If the assistant reports 0 matching pages, the patterns and URLs match none of them: check them, or ask WordLift to monitor those pages.

:::caution
Deleting a segment is permanent. The assistant deletes one only when you ask for it by name. The pages stay monitored and the expectations stay in your account, but the segment no longer groups them.
:::

Segment changes apply to the next run. Until then, the results the assistant reports still reflect the previous segments.

## Create and change expectations

Ask the assistant to set the rules your segments must meet instead of editing them in the segment editor. For what an expectation is, see [Define segments and expectations](./define-segments-and-expectations.md#add-expectations).

1. Ask for the change, for example:
   - "Which expectations does the Product segment have?"
   - "Product pages must carry a Product with offers.price."
   - "Blog posts should have a BlogPosting with author.name, as recommended."
   - "Product pages must not carry a Recipe."
   - "Apply the offers.price rule to the Outlet segment too, as recommended."
   - "Delete the expectation that blog posts have author.name."
2. Read the answer. The assistant reports the expectation as Monitor saved it: its type, its property if it has one, whether it must be present or absent, and the segments it applies to with their severity.

An expectation is a rule on a schema.org type, such as `Product`, and optionally a property path on it, such as `offers.price` or `author.name`. The rule says the type or property must be present, unless you ask for it to be absent. It applies to 1 or more segments, each with its own severity: required unless you ask for recommended. For what each severity counts toward, see [Expectations in the Monitor reference](./reference.md#expectations).

Monitor saves types and properties as bare schema.org terms, so `https://schema.org/Product`, `schema:Product` and `Product` are the same rule. Terms from other vocabularies are refused.

A rule never changes once it is saved, so its history stays consistent. A change updates only the segments it applies to and their severity. To change the rule itself, for example from `offers.price` to `offers.priceCurrency`, the assistant creates the new rule and deletes the old one. If you ask for a rule that already exists, the assistant reuses it: it adds the new segments, and the segments it already applies to keep their severity.

A segment can have at most 20 expectations.

:::caution
Deleting an expectation is permanent. The assistant deletes one only when you ask for it. The segments stay, but they no longer check that rule.
:::

Expectation changes apply to the next run, like segment changes.

## Example: from a low score to a new rule

A typical conversation moves from the whole site to one segment, then to a change:

1. "How is my website doing?" The assistant summarizes AI readiness, bot readiness and semantic data quality, and names the segment with the lowest score, for example Blog.
2. "Why does Blog score so low?" The assistant lists the Blog rules that fail, for example that 40 of 50 posts lack `author.name`.
3. "Which Blog pages should I look at first?" The assistant lists the pages that meet the fewest rules. Ask about one of them to see the rules it fails.
4. "Blog posts must have a BlogPosting with author.name." The assistant creates the expectation, or reuses it if it already exists, and reports it as Monitor saved it.
5. "When will I see the effect?" After the next run: until then, the results still reflect the previous rules.

Ask the assistant to turn the conversation into a task list for your team at any point.

## Result

You have a plain-language summary of your Monitor results and a ranked list of the segments to work on first. The answers reflect the last finished run, so changes to your site, your segments or your expectations show up after the next run.

## What the assistant can see

- **AI readiness.** The assistant sees the 6 site-wide checks grouped into Reach, Understand and Act, with the same states as the dashboard. It names the AI crawlers your crawl rules block, and, like the dashboard, it treats a blocked crawler as your policy, not a failure.
- **Bot readiness and semantic data quality.** The assistant sees the results by check and by segment, and for a segment, how many of its pages pass or fail each rule.
- **Segments and expectations.** The assistant can create, change and delete both (see [Create and change segments](#create-and-change-segments) and [Create and change expectations](#create-and-change-expectations)).
- **Pages.** The assistant can find the monitored pages that have a problem and explain one page (see [Find the pages that have a problem](#find-the-pages-that-have-a-problem) and [Ask about one page](#ask-about-one-page)). It sees the latest check of each page, not its history.

## Next steps

- [Read Monitor status](./read-monitor-status.md) to see the same results in the dashboard.
- [Define segments and expectations](./define-segments-and-expectations.md) to change the rules the assistant reports on.
- [Monitor reference](./reference.md) for every check, score and limit.
