---
title: Capabilities and limits
sidebar_label: 📋 Capabilities and limits
sidebar_position: 6
description: What the agent in the WordLift dashboard can do, with example questions, the data each capability needs, its limits, and what to do about each message it can show.
toc_min_heading_level: 2
toc_max_heading_level: 2
---

# Capabilities and limits

This page lists what the agent in the WordLift dashboard can do, the data each capability needs, its limits, and the messages you can see. For how the tools behind these capabilities are organized, see [Tools](./tools.md).

## Capabilities {#capabilities}

You don't pick tools: ask your question, and the agent chooses the tools it needs. While it works, each step shows a name, listed below under **Steps you may see**.

| Capability | Try asking | Data it needs | Go further |
| --- | --- | --- | --- |
| **Search performance** | "Which pages lost the most clicks in the last 28 days?" | Google Search Console | [Rankings drop audit](./workflows/rankings-drop-audit.md), [Search Console](./workflows/google-search-console.md) |
| **Traffic and engagement** | "How much traffic did AI assistants send us in the last 60 days?" | Google Analytics | [AI visibility](./workflows/ai-visibility-analysis.md) |
| **Knowledge graph** | "Which entities is ‹URL› missing for the query ‹query›?" | A URL and a query; the selected graph for internal links | [Entity research](./workflows/enhanced-entity-research.md), [Internal links](./workflows/create-internal-links.md) |
| **SERP and AI search** | "Does an AI Overview cite my site for ‹query›?" | A query | [AI visibility](./workflows/ai-visibility-analysis.md) |
| **Keywords and demand** | "Suggest keywords around ‹topic› and show their seasonality." | A topic | [Keyword discovery](./workflows/keyword-discovery.md), [Cannibalization](./workflows/keyword-cannibalization.md) |
| **Content evaluation** | "Evaluate how well ‹URL› matches the query ‹query›." | A URL or a text | [Content quality](./workflows/content-evaluation.md), [Query match](./workflows/analyzing-query-match.md) |
| **Authority** | "Compare the domain authority of ‹domain› and ‹competitor›." | A domain or brand | – |
| **Local SEO** | "Analyze the Google Business Profile of ‹business› in ‹city›." | A business name and location | [Local SEO](./workflows/local-seo-analysis.md), [Local SEO tools](./workflows/local-seo-tools-guide.md) |
| **Community research** | "What do people on Reddit ask about ‹topic›?" | A topic | [Reddit research](./workflows/research-content-ideas.md) |
| **Web research** | "Read ‹URL› and summarize what it says about ‹topic›." | A question or a URL | – |
| **Monitor** | "Summarize this graph's Monitor status report." | [Monitor](/monitor/) turned on for the graph | – |
| **Writing and reports** | "Draft five LinkedIn posts from ‹URL›." | Depends on the question | [Social posts](./workflows/create-social-media-posts.md), [Product descriptions](./workflows/create-product-description.md) |
| **Graph updates** | "Add this JSON-LD to the knowledge graph: …" | The selected graph, not connected to WordPress | [Authorship markup](./workflows/adding-authorship-markup.md) |

Not sure what the agent can see for your graph? Ask: "What data do you have access to for this site? Which sources are connected, and what is missing?"

<details>
<summary>Steps you may see, by capability</summary>

- **Search performance:** Querying Search Console, Listing the Search Console properties, Checking Search Console
- **Traffic and engagement:** Querying Google Analytics, Checking Google Analytics
- **Knowledge graph:** Searching the knowledge graphs, Resolving entities, Reading where the graph's entities came from, Running entity gap analysis, Extracting structured data
- **SERP and AI search:** Analyzing SERP, Checking AI Overviews, Asking Google AI Mode, Analyzing AI shopping results, Fanning out the query
- **Keywords and demand:** Suggesting keywords, Reading Google Trends
- **Content evaluation:** Evaluating content quality, Evaluating the page content, Checking the facts, Analyzing the text
- **Authority:** Checking domain authority, Checking brand authority
- **Local SEO:** Analyzing the Business Profile, Analyzing the Local Pack, Tracking business rankings, Analyzing Business questions and answers
- **Community research:** Analyzing Reddit
- **Web research:** Searching the web, Reading a web page, Searching the website, Searching recent pages, Searching the Google Knowledge Graph, Looking up the Google Knowledge Graph
- **Monitor:** Reading the Monitor report
- **Writing and reports:** Writing a paragraph, Creating the author markup, Drawing the diagram
- **Graph updates:** Updating the knowledge graph

</details>

## Data sources {#data-sources}

| Source | How to connect | Without it |
| --- | --- | --- |
| Knowledge graph | Always available: the graph selected in the dashboard. | – |
| Google Search Console | The graph's **Data Sources** page, with a site picked. See [Connect your data](./getting-started.md#connect-data). | No clicks, queries or rankings. |
| Google Analytics | The graph's **Data Sources** page, with a property picked. See [Connect your data](./getting-started.md#connect-data). | No traffic or engagement. |
| Web and search results | Always available. | – |

Starter prompts that need a missing source are hidden. The dashboard doesn't connect Google Business Profile: Local SEO tools look up a business by its name and location, so they don't need that connection.

## Limits {#limits}

| Limit | Details |
| --- | --- |
| Plan | Agent WordLift is not included in starter plans. Some tools, such as entity gap analysis, authorship markup and graph updates, are available only on accounts that include them. |
| Monthly requests | Each plan has a monthly allowance of agent requests. When it is used up, you can't send messages until it resets. See [Check your usage](./use-the-agent.md#check-your-usage). |
| One graph at a time | A conversation belongs to one graph and reads only that graph's data. Conversations don't move to another graph. |
| Run time | The agent stops working on a question after 10 minutes, also when it works in the background. |
| Questions from the agent | The agent asks you at most two questions per message you send. |
| Editing | You can't edit a sent message or regenerate an answer. **Edit as new** starts a new conversation instead. |
| File upload | You can't upload files. Paste the text or give a URL instead. |
| File links | Links to files and images the agent created expire. See [Charts, diagrams and files](./use-the-agent.md#charts-and-files). |
| Share links | Only people signed in to WordLift can open a share link. |
| Older conversations | Conversations from agent.wordlift.io are not imported. See [Manage conversations](./use-the-agent.md#manage-conversations). |
| Language | Some analyses of texts and queries don't support Chinese. |

:::caution Check the answers
The agent can make mistakes. Each answer shows the steps the agent took, so you can see where its numbers came from. Check important numbers and claims before you act on them.
:::

## Messages you may see {#messages}

### Plan and usage

| Message | What to do |
| --- | --- |
| Agent WordLift isn't in your plan | The plan of the graph's account doesn't include the agent. Select **See plans**. |
| You've reached your agent request limit | Wait for the reset date shown, or select **See plans**. |
| Search Console isn't connected, so the agent can't see clicks, queries and rankings | Select **Connect Search Console** and pick a site. |
| Analytics isn't connected, so the agent can't see traffic and engagement | Select **Connect Analytics** and pick a property. |

### While the agent works

| Message | What to do |
| --- | --- |
| The agent needs your input | Select an option or type a reply. See [Answer the agent's questions](./use-the-agent.md#answer-questions). |
| Stopped by you | Select **Ask again** to put the question back in the box, then send it. |
| Couldn't finish this answer. | The run failed or hit the 10-minute limit. Select **Ask again**; for a long task, split it into smaller questions. |
| Reconnecting… | Wait: the agent keeps working and the answer continues. |
| Connection lost | Select **Reconnect**. |

### Access and connection

| Message | What to do |
| --- | --- |
| The agent isn't available right now | Select **Retry**, or try again later. |
| Your session has expired | Select **Sign in again**. |
| You don't have access to the agent for this graph | Ask an administrator of this graph for access, or pick another graph. |

### Conversations and files

| Message | What to do |
| --- | --- |
| This conversation isn't available for this graph | It was deleted or belongs to another graph. Select **New conversation**. |
| This conversation no longer exists. | It was deleted before your rename, delete or share. No action needed. |
| This file is no longer available. | The file's link expired. Ask the agent to create the file again. |
| This link no longer works. | The share link was turned off or the conversation deleted. Ask the owner for a new link. |

If a message keeps coming back, write to [support@wordlift.io](mailto:support@wordlift.io).

## Next steps {#next-steps}

Pick a capability above and follow its workflow, or browse the [Prompt Library](./prompt-reference.md) for more questions to ask.
