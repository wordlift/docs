---
title: Use the agent
sidebar_label: 💬 Use the agent
sidebar_position: 2
description: Everyday tasks in the agent in the WordLift dashboard. Manage and share conversations, follow or stop the agent's work, answer its questions, use the side panel, download charts and files, and check your usage.
---

# Use the agent

This page covers the everyday tasks in the agent in the WordLift dashboard. Opening it for the first time? Start with [Get started](./getting-started.md).

## Write a good question {#write-a-good-question}

- **Be specific:** say what you want and for which pages, queries or dates. "Which pages lost the most clicks in the last 28 days?" works better than "How is my site doing?".
- **Give the steps:** for a larger task, list the steps in order, as you would to a colleague.
- **Follow up:** ask the next question in the same conversation. The agent keeps the earlier answers in mind.

Need ideas? The [Prompt Library](./prompt-reference.md) has tested prompts, and [Workflows](./workflows.md) show how to combine them.

## Conversations {#conversations}

### Manage conversations {#manage-conversations}

Conversations are listed on the left of the agent, grouped by date. Each conversation belongs to the graph it was started on: switch graph and you see that graph's conversations. Other people who can open the same graph see them too.

- **Start a conversation:** select **New conversation**. The conversation is saved when you send its first message.
- **Find a conversation:** type in **Search conversations**.
- **Rename a conversation:** open the conversation's options menu, select **Rename**, type a name (1 to 200 characters) and press **Enter**. Press **Esc** to cancel.
- **Delete a conversation:** open the conversation's options menu, select **Delete** and confirm.

:::caution
You can't undo a deletion. For what is deleted, see [Saved conversations](./data-privacy-and-security.md#saved-conversations).
:::

On a narrow screen the list is hidden: select **Conversations** to open it.

**Used agent.wordlift.io before?** Your conversations from there are not in this list: they stay on agent.wordlift.io. Select **Older conversations** at the bottom of the list to open them there.

### Edit a question as a new conversation {#edit-as-new}

To try a question again with different wording, point at the question and select **Edit as new**. Change the text and select **Send to a new conversation** (or press **Enter**).

The agent starts a new conversation with the turns before that question and your edited question. The original conversation stays as it was. The new one shows "Started from ‹original title›" at the top.

### Share a conversation {#share-a-conversation}

Sharing creates a read-only link to a conversation, so a colleague or client can read the agent's answer without asking it again.

1. Open the conversation and select **Share** (in the side panel, under **⋯**).
2. Select **Create and copy link**. The link is copied to your clipboard.
3. Send the link to the people who need it.

To stop sharing, open **Share** again and select **Stop sharing**.

Anyone signed in to WordLift who has the link can read the conversation. For what they see and when the link stops working, see [Share links](./data-privacy-and-security.md#share-links).

### Rate an answer {#rate-an-answer}

Select 👍 or 👎 under an answer. You can then pick reasons, such as "Accurate" or "Missed my question", add a comment, and select **Send**. Select the same thumb again to remove your rating.

Ratings tell WordLift which answers work and which don't.

## The agent at work {#the-agent-at-work}

Each time you send a question, the agent works through a series of steps, such as "Querying Search Console" or "Checking AI Overviews". We call this a *run*.

### Follow the agent's work, or stop it {#follow-or-stop}

- **Follow it:** the steps show in a list above the answer. When the agent is done, the list closes to a summary such as "Worked for 12 s · 4 steps". Select it to see each step, its inputs and its result.
- **Stop it:** select **Stop** or press **Esc**. The answer shows "Stopped by you".
- **Leave it working:** you can leave the page, open another conversation or close the side panel, and the agent keeps working. A dot next to a conversation in the list shows it is still working. Come back to the conversation to follow it again. See the [run time limit](./capabilities-and-limits.md#limits).
- **Ask again:** when a run was stopped or failed, select **Ask again** to put the same question back in the box, then send it.

### Answer the agent's questions {#answer-questions}

Sometimes the agent needs more information, for example which Search Console property to use. It pauses on a card titled "The agent needs your input".

- Select one of the options, or type your reply in the box (the button reads **Reply**) and press **Enter**.
- The agent goes on in the same answer.
- There is no rush: a question mark next to a conversation in the list shows a question waiting for you.

## The side panel and shortcuts {#side-panel}

### Use the agent from other dashboard pages {#use-from-other-pages}

On the other pages of a graph, select **Agent** in the header to open the agent in a side panel, next to the page you are on. It shows the same conversation as the full-page agent.

<img src={require('./images/agent-wordlift-side-panel.png').default} alt="The side panel of the agent, open next to the Data Sources page, with the Graph and Page context chips above the box" width="540" style={{border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px'}} />

- **Context chips:** above the box, chips show what the agent receives with your message, such as the graph, the page you are on and, where there is one, the entity or URL in view. Select **×** on a chip to leave it out.
- **More actions:** select **⋯** for the Data Privacy switch, your usage and, once the conversation has messages, **New conversation** and **Share**.
- **Open full page:** opens the same conversation in the full-page agent.
- **Close:** select **×** or press **Esc**. The agent keeps working after you close the panel.

On a phone the panel opens as a sheet from the bottom of the screen. Drag its handle to resize it.

### "Ask the agent" shortcuts {#ask-the-agent-shortcuts}

Some pages have an **Ask the agent** button. It opens the side panel with a question already written and the matching context chip:

- **Explorer:** on an entity's profile.
- **[Monitor](/monitor/):** in a URL's details and on the status cards.
- **[Data Sources](/knowledge-graph/data-sources-oauth2/):** on the Search Console card, once it is connected to a site.

The question is never sent on its own: edit it if you like, then press **Enter**.

## Answers, usage and privacy {#answers-usage-privacy}

### Charts, diagrams and files {#charts-and-files}

- **Charts:** hover a chart for values, or open **Chart data** for the numbers as a table.
- **Diagrams and images:** select **Expand** to view them full screen and zoom. Select **Download SVG** or **Download PNG** to save a diagram.
- **Files:** a file the agent creates, such as a report, shows as a card with its type and size. Select it to download.
- **Copy an answer:** select **Copy** under the answer. To paste it into Google Docs with its formatting, see the [FAQ](./faq.md#how-do-i-import-the-output-into-a-google-doc).

Links to files expire after a while. In an older conversation a file can show "This file is no longer available.": ask the agent to create it again.

### Check your usage {#check-your-usage}

Each plan comes with a monthly allowance of agent requests. Your usage shows as a meter at the top of the agent: select it to see the details, for example "50 of 75 requests · resets 1 Jan, 01:00". In the side panel, the details show under **⋯**.

When you reach the limit, the agent shows "You've reached your agent request limit" with the date it resets and a link to the plans. You can still read your conversations until then. See [Limits](./capabilities-and-limits.md#limits).

### Data Privacy switch {#data-privacy-switch}

The **Data Privacy** switch at the top of the agent (in the side panel, under **⋯**) is on by default. It asks the agent to try to anonymize personal data in each message before reading it. For what it does and doesn't cover, see [Data privacy and security](./data-privacy-and-security.md#data-privacy-switch).

## Next steps {#next-steps}

- [Workflows](./workflows.md): step-by-step recipes, such as a [rankings drop audit](./workflows/rankings-drop-audit.md) or an [AI visibility analysis](./workflows/ai-visibility-analysis.md).
- [Prompt Library](./prompt-reference.md): prompts to copy and adapt.
- [Capabilities and limits](./capabilities-and-limits.md): everything the agent can do, and the data it needs.
