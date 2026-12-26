---
title: Get started with the agent
sidebar_label: 🚀 Get started
sidebar_position: 1
description: Open the agent in the WordLift dashboard on one of your knowledge graphs, connect Google Search Console and Google Analytics, and ask your first question. No API key needed.
---

# Get started with the agent

The agent works in the WordLift dashboard, on one of your knowledge graphs. You sign in to the dashboard as usual: there is no API key to copy. In a few minutes you can ask it your first question.

**Before you start, you need:**

- a WordLift account on a plan that includes Agent WordLift (see [Which plans include it](./index.md#which-plans-include-it));
- at least one knowledge graph. If you don't have one yet, see [Create a knowledge graph](/knowledge-graph/create-a-knowledge-graph/).

## Open the agent on a graph {#open-the-agent}

1. Sign in at [my.wordlift.io](https://my.wordlift.io).
2. Pick a knowledge graph in the graph selector at the top of the page.
3. Select **Agent** in the menu. You can also select **Open the SEO Agent** on Home.

The agent opens on the graph you picked. The pill at the top ("Scoped to ‹your site›") shows which graph it reads. To work on another graph, pick it in the graph selector.

<img src={require('./images/agent-wordlift-workspace.png').default} alt="The first screen of the agent: starter prompts under Try asking, and prompts to connect Search Console and Google Analytics" width="720" style={{border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px'}} />

<a id="2-connect-search-console-and-google-analytics"></a>

## Connect your data {#connect-data}

Connect Google Search Console and Google Analytics to get answers about your own clicks, queries, rankings and traffic. If one is missing, the agent says so on its first screen, for example "Search Console isn't connected, so the agent can't see clicks, queries and rankings."

1. Select **Connect Search Console** or **Connect Analytics** on the agent's first screen. Both open the graph's **Data Sources** page.
2. Select **Connect** on Google Search Console or Google Analytics, and allow access in Google's consent screen.
3. Pick the site (Search Console) or the property (Google Analytics) the graph should use.
4. Go back to **Agent** and start a new conversation. New starter prompts appear for the data you connected.

A data source counts as connected only once its site or property is picked. For details on each connector, see [Data Sources: OAuth2 Connections](/knowledge-graph/data-sources-oauth2/).

You can skip this step and come back later: without these sources, the agent can still read your knowledge graph, search the web, analyze search results and evaluate pages.

## Ask your first question {#ask-your-first-question}

1. Pick one of the prompts under **Try asking**, or type your own question in the box at the bottom. A starter prompt only fills the box: edit it if you like.
2. Press **Enter** to send. Use **Shift+Enter** for a new line.
3. Watch the steps appear as the agent works, for example "Querying Search Console". Select **Stop** (or press **Esc**) to stop it at any time.

Good first questions:

- "What data do you have access to for this site? Which sources are connected, and what is missing?"
- "What analyses and audits can you run for this site that I could present?"
- With Search Console connected: "Take my top 10 Search Console queries of the last 3 months: does an AI Overview or AI Mode cite my site for each?"

:::note
The messages you send count against your plan's monthly allowance of agent requests. See [Check your usage](./use-the-agent.md#check-your-usage).
:::

## Next steps {#next-steps}

- [Use the agent](./use-the-agent.md): manage and share conversations, and use the agent from other dashboard pages.
- [Workflows](./workflows.md): step-by-step recipes, such as a [rankings drop audit](./workflows/rankings-drop-audit.md).
- [Capabilities and limits](./capabilities-and-limits.md): what the agent can do, with example questions.

## Getting help {#getting-help}

Need assistance? Write to [support@wordlift.io](mailto:support@wordlift.io) or see the [FAQ](./faq.md).
