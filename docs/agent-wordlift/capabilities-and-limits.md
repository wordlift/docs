---
title: 📋 Capabilities and limits
sidebar_position: 3
description: Reference for what the agent in the WordLift dashboard can do, the data each capability needs, its limits, and the messages it can show.
toc_min_heading_level: 2
toc_max_heading_level: 2
---

# Capabilities and limits

This page lists what the agent in the WordLift dashboard can do, the data each capability needs, its limits, and the messages you can see. For how the tools behind these capabilities are organized, see [Tools](./tools.md).

## Capabilities

The agent picks the tools it needs for each question. While it works, each step shows a name such as "Querying Search Console".

| Capability | What it covers | Data it needs | Steps you may see |
| --- | --- | --- | --- |
| Search performance | Clicks, impressions, queries, pages, rankings and drops | Google Search Console connected to the graph | Querying Search Console, Listing the Search Console properties, Checking Search Console |
| Traffic and engagement | Sessions, engagement, conversions, traffic from AI assistants | Google Analytics connected to the graph | Querying Google Analytics, Checking Google Analytics |
| Knowledge graph | Entities, entity gaps, where entities came from, internal linking, structured data | The selected knowledge graph | Searching the knowledge graphs, Resolving entities, Reading where the graph's entities came from, Running entity gap analysis, Extracting structured data |
| Graph updates | Changes to entities in the knowledge graph | The selected knowledge graph | Updating the knowledge graph |
| SERP and AI search | Who ranks for a query, AI Overviews and the sources they cite, Google AI Mode, AI shopping results, fan-out queries | A query, and optionally a country and language | Analyzing SERP, Checking AI Overviews, Asking Google AI Mode, Analyzing AI shopping results, Fanning out the query |
| Keywords and demand | Keyword ideas, seasonality | A topic or seed keyword | Suggesting keywords, Reading Google Trends |
| Content evaluation | Page quality, match with a query, fact-checking | A URL or a text | Evaluating content quality, Evaluating the page content, Checking the facts, Analyzing the text |
| Authority | Domain and brand authority | A domain or a brand | Checking domain authority, Checking brand authority |
| Local SEO | Google Business Profile, Local Pack, local rankings, business questions and answers | A business name and location | Analyzing the Business Profile, Analyzing the Local Pack, Tracking business rankings, Analyzing Business questions and answers |
| Community research | Reddit discussions on a topic | A topic | Analyzing Reddit |
| Web research | Searching the web, your site and the Google Knowledge Graph; reading pages | A question or a URL | Searching the web, Reading a web page, Searching the website, Searching recent pages, Searching the Google Knowledge Graph, Looking up the Google Knowledge Graph |
| Monitor | The graph's Monitor status report | Monitor turned on for the graph | Reading the Monitor report |
| Writing and reports | Drafts, outlines, author markup, diagrams, charts and downloadable reports | Depends on the question | Writing a paragraph, Creating the author markup, Drawing the diagram |

To check which sources the agent can use for your graph, ask: "What data do you have access to for this site? Which sources are connected, and what is missing?"

## Data sources

| Source | How to connect | Without it |
| --- | --- | --- |
| Knowledge graph | Always available: the agent reads the graph selected in the dashboard. | – |
| Google Search Console | The graph's **Data Sources** page, with a site picked. See [Get started](./getting-started.md#2-connect-search-console-and-google-analytics). | The agent can't see clicks, queries and rankings. Starter prompts that need it are hidden. |
| Google Analytics | The graph's **Data Sources** page, with a property picked. | The agent can't see traffic and engagement. Starter prompts that need it are hidden. |
| Web and search results | Always available. | – |

The dashboard doesn't connect Google Business Profile. Local SEO tools look up a business by its name and location, so they don't need that connection.

## Limits {#limits}

| Limit | Details |
| --- | --- |
| Plan | Agent WordLift is not included in starter plans. |
| Monthly requests | Each plan has a monthly allowance of agent requests. Usage shows at the top of the agent. When it is used up, you can't send messages until it resets. |
| One graph at a time | A conversation belongs to one graph and reads only that graph's data. Conversations and their context don't move to another graph. |
| Run time | A run stops after 10 minutes. |
| Background runs | A run goes on when you leave the page or close the side panel, within the same 10 minutes. |
| Questions from the agent | The agent can pause a run to ask you something, at most twice per question you send. |
| Editing | You can't edit a sent message or regenerate an answer in place. **Edit as new** starts a new conversation instead. |
| File upload | You can't upload files to the agent. Paste text or give a URL instead. |
| File links | Links to files and images the agent created expire. Older files can show "No longer available". |
| Share links | Only people signed in to WordLift can open a share link. |
| Older conversations | Conversations from agent.wordlift.io are not imported. Open them from **Older conversations**. |
| Language | Some analyses of texts and queries don't support Chinese. |
| Accuracy | The agent can make mistakes. Check important numbers and claims. |

## Messages you may see

| Message | What it means | What to do |
| --- | --- | --- |
| Agent WordLift isn't in your plan | The graph's plan doesn't include the agent. | Select **See plans** to upgrade. |
| You've reached your agent request limit | The monthly allowance is used up. | Wait for the reset date shown, or select **See plans**. |
| Search Console isn't connected, so the agent can't see clicks, queries and rankings | No Search Console site is connected to the graph. | Select **Connect Search Console** and pick a site. |
| Analytics isn't connected, so the agent can't see traffic and engagement | No Google Analytics property is connected to the graph. | Select **Connect Analytics** and pick a property. |
| The agent needs your input | The agent paused to ask you something. | Select an option or type a reply. |
| Waiting for the agent… | Your message is queued. | Wait, or select **Stop** to take it off the queue. |
| Stopped by you | You stopped the run. | Select **Ask again** to send the question again. |
| The agent took too long | The run reached the 10-minute limit. | Split the question into smaller ones, then select **Ask again**. |
| The agent couldn't finish this answer. | The run failed. | Select **Ask again**. If it keeps failing, write to [support@wordlift.io](mailto:support@wordlift.io). |
| Reconnecting… | The connection dropped. The run goes on. | Wait: the answer continues where it was. |
| Connection lost | The agent couldn't reconnect. | Select **Reconnect**. |
| The agent isn't available right now | The agent can't be reached. | Select **Retry**, or try again later. |
| Your session has expired | You were signed out. | Select **Sign in again**. |
| You don't have access to the agent for this graph | Your account can't use the agent on this graph. | Pick another graph, or ask the graph's owner. |
| This conversation isn't available for this graph | The conversation was deleted or belongs to another graph. | Select **New conversation**. |
| This conversation no longer exists. | You tried to rename or delete a conversation that was already deleted. | No action needed. |
| No longer available | The link to a file or image expired. | Ask the agent to create it again. |
| This link no longer works. | A share link was turned off, or its conversation was deleted. | Ask the owner for a new link. |
