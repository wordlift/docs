---
title: Tools
sidebar_label: 🧰 Tools
sidebar_position: 7
description: How Agent WordLift's 20+ specialized tools are organized into tool families, how they use your knowledge graph, and where each one is available.
toc_min_heading_level: 2
toc_max_heading_level: 3
---

# Tools

Agent WordLift gives SEO, content and technical teams **20+ specialized tools** for search analysis, analytics, knowledge graph research, content optimization, local SEO, content generation and automation. This page explains how those tools are organized.

**Related pages**

- [Capabilities and limits](./capabilities-and-limits.md): what the agent in the dashboard can do, the data each capability needs, and its limits.
- [Prompt Library](./prompt-reference.md): ready-to-use prompts.
- [Workflows](./workflows.md): step-by-step recipes that combine several tools.
- [Integrations](./integrations.md): MCP, CLI, API and automation setup.

## How the tools fit together {#how-tools-fit}

The agent has two parts:

- **Your knowledge graph** remembers facts about your site: entities, relationships, structured data, search signals and where each fact came from.
- **The AI** reads your question, picks the tools it needs, gathers the evidence and writes the answer.

One question can use several tools. For example, a [rankings drop audit](./workflows/rankings-drop-audit.md) can combine Search Console data, Google Analytics, query analysis, entity analysis, content evaluation and internal linking suggestions.

## Terms {#terms}

| Term | Meaning |
| --- | --- |
| Tool | One thing the agent can do, such as querying Search Console or checking an AI Overview. |
| Tool family | A group of related tools, such as Search performance or Local SEO. |
| Step | One tool call while the agent works, shown by name, for example "Querying Search Console". |
| Run | All the steps the agent takes to answer one message. |
| Data source | A source of evidence a tool reads, such as Google Search Console, Google Analytics or your knowledge graph. |
| Context chip | In the dashboard's side panel, an item sent with your message, such as the graph or the page you are on. |
| Agent request | The unit of your plan's monthly allowance. See [Check your usage](./use-the-agent.md#check-your-usage). |
| Workflow | A repeatable process that combines several tools for an SEO, content or marketing task. |
| Integration surface | Where you use the tools: the agent in the WordLift dashboard, MCP, the API, the CLI, Zapier, Power Automate or Google Sheets. |

## Tool families {#tool-families}

The families below give the big picture, not the full list of tools. Not every tool is available everywhere: some tools and data sources, such as Google Ads or Botify data, are available only through [Integrations](./integrations.md), not in the dashboard. For what the agent in the dashboard can use, see [Capabilities and limits](./capabilities-and-limits.md#data-sources).

### Search performance {#search-performance}

How pages and queries perform in organic search: Search Console analysis, query performance, CTR, ranking movement, Google Discover and new opportunities.

Try it: [Google Search Console workflow](./workflows/google-search-console.md).

### AI visibility {#ai-visibility}

How your content appears in AI search: whether a query triggers a Google AI Overview, which sources AI answers cite, what Google AI Mode answers, and which products and brands appear in AI shopping results.

Try it: [AI visibility analysis](./workflows/ai-visibility-analysis.md).

### Traffic and engagement {#traffic-and-engagement}

What happens after the click: Google Analytics analysis, landing page engagement, qualified traffic and traffic from AI assistants.

With both Search Console and Google Analytics connected, the agent can follow a change in search results through to visits and conversions in one answer, instead of you comparing two reports. To connect them, see [Connect your data](./getting-started.md#connect-data).

### Keywords and demand {#keywords-and-demand}

Discovering and mapping search demand: keyword suggestions, intent grouping, Google Trends, Google Ads insights and cannibalization.

Try it: [Keyword discovery](./workflows/keyword-discovery.md).

### Knowledge graph and entities {#knowledge-graph-and-entities}

Entities, relationships and topical coverage: entity extraction, entity gap analysis, entity lookup, company and person research, and knowledge graph search.

Try it: [Enhanced entity research](./workflows/enhanced-entity-research.md).

### Content evaluation {#content-evaluation}

Whether content is useful, complete and matches search intent: content quality, query match, SEO score, readability, internal linking opportunities and page differentiation.

Try it: [Content quality evaluation](./workflows/content-evaluation.md).

### Fact-checking {#fact-checking}

Reducing factual risk: finding claims, checking them, spotting missing citations and suggesting safer wording.

### Content generation {#content-generation}

Writing with search signals, entities and knowledge graph context: content expansion, new content, meta titles and descriptions, product descriptions, FAQs, social posts, content buckets and newsletters.

Try it: [Product descriptions](./workflows/create-product-description.md) or [social media posts](./workflows/create-social-media-posts.md).

### Local SEO {#local-seo}

Local search visibility: Google Business Profile analysis, Local Pack analysis, business ranking tracking, local competitor comparison and questions and answers.

Try it: [Local SEO analysis](./workflows/local-seo-analysis.md).

### Community research {#community-research}

Signals from outside your site: Reddit research, Instagram indexing, cross-platform content strategy and community-driven topics.

Try it: [Research using Reddit discussions](./workflows/research-content-ideas.md).

### Technical SEO and structured data {#technical-seo}

Markup and machine-readability: markup audits, schema types, structured data validation, authorship markup and technical SEO checks.

Try it: [Authorship markup](./workflows/adding-authorship-markup.md).

### Automation and integration {#automation}

Using the tools outside the dashboard: WordLift CLI, MCP, the Agent WordLift API, GraphQL queries on your knowledge graph, Zapier, Power Automate, Google Sheets, Looker Studio and batch processing.

Try it: [Integrations](./integrations.md).
