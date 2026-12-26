---
title: 💬 Use the agent
sidebar_position: 2
description: Manage conversations with the agent in the WordLift dashboard, answer its questions, use it from other dashboard pages, download its charts and files, share conversations, and track your usage.
---

# Use the agent

This page covers the everyday tasks in the agent in the WordLift dashboard. To open the agent for the first time, see [Get started](./getting-started.md).

## Write a good question

- Say what you want and for which pages, queries or dates: "Which pages lost the most clicks in the last 28 days?" works better than "How is my site doing?".
- For a larger task, give the steps in order, as you would to a colleague.
- Ask a follow-up in the same conversation: the agent keeps the earlier turns in mind.

For tested prompts, see the [Prompt Library](./prompt-reference.md).

## Manage conversations

Your conversations are listed on the left of the agent, grouped by date. Each conversation belongs to the graph it was started on: switch graph and you see that graph's conversations.

- **Start a conversation:** select **New conversation**. A conversation is saved when you send its first message.
- **Find a conversation:** type in **Search conversations**.
- **Rename a conversation:** open the conversation's options menu, select **Rename**, type a name (1 to 200 characters) and press **Enter**. Press **Esc** to cancel.
- **Delete a conversation:** open the conversation's options menu, select **Delete** and confirm. Deleting also stops any run still going and turns off its share link. You can't undo it.

On a narrow screen the list is hidden: select **Conversations** to open it.

Conversations from the older agent at agent.wordlift.io are not in this list. Select **Older conversations** at the bottom of the list to open them there.

## Follow a run, stop it, or leave it running

While the agent works, its steps show in a collapsible list above the answer, for example "Querying Search Console". Afterwards the list closes to a summary such as "Worked for 12 s · 4 steps". Select it to see each step, its inputs and its result.

- **Stop a run:** select **Stop** or press **Esc**. The answer shows "Stopped by you".
- **Leave it running:** you can leave the page, open another conversation or close the side panel. The run goes on for up to 10 minutes. A dot next to a conversation in the list marks a run still going. Come back to the conversation to follow it again.
- **Ask again:** when a run was stopped or failed, select **Ask again** to put the same question back in the box.

## Answer the agent's questions

Sometimes the agent needs more information, for example which Search Console property to use. The run pauses on a card titled "The agent needs your input".

- Select one of the options, or type your reply in the box (the button reads **Reply**) and press **Enter**.
- The run goes on in the same answer.
- A question can wait. A question mark next to a conversation in the list marks a question still waiting for you.

## Edit a question as a new conversation

To try a question again with different wording, point at the question and select **Edit as new**. Edit the text and select **Send to a new conversation** (or press **Enter**).

The agent starts a new conversation with the turns before that question and your edited question. The original conversation stays as it was. The new one shows "Started from ‹original title›" at the top.

## Use the agent from other dashboard pages

On the other pages of a graph, select **Agent** in the header to open the agent in a side panel. It shows the same conversation as the full-page agent.

![The agent's side panel on the Data Sources page, with the Graph and Page context chips above the box](images/agent-wordlift-side-panel.png)

- **Context chips:** above the box, chips show what the agent receives with your message, such as the graph, the page you are on and, where there is one, the entity or URL in view. Select **×** on a chip to leave it out.
- **Settings:** select **⋯** (More actions) for the Data Privacy switch, your usage and, once the conversation has messages, **New conversation** and **Share**.
- **Open full page:** opens the same conversation in the full-page agent.
- **Close:** select **×** or press **Esc**. A run goes on after you close the panel.

On a phone the panel opens as a sheet from the bottom of the screen. Drag its handle to resize it.

### "Ask the agent" shortcuts

Some pages have an **Ask the agent** button that opens the side panel with a question already written and the matching context chip:

- **Explorer:** on an entity's profile.
- **Monitor:** in a URL's details and on the status cards.
- **Data Sources:** on the Search Console card, once it is connected to a site.

The question is never sent on its own: edit it if you like, then press **Enter**.

## Charts, diagrams and files

- **Charts:** hover a chart for values, or open **Chart data** for the numbers as a table.
- **Diagrams and images:** select **Expand** to view them full screen and zoom. Select **Download SVG** or **Download PNG** to save a diagram.
- **Files:** a file the agent creates, such as a report, shows as a card with its type and size. Select it to download.
- **Copy an answer:** select **Copy** under the answer.

Links to files expire after a while. In an older conversation a file can show "No longer available": ask the agent to create it again.

## Share a conversation

Sharing creates a read-only link to a conversation.

1. Open the conversation and select **Share** (in the side panel, under **⋯**).
2. Select **Create and copy link**. The link is copied to your clipboard.
3. Send the link to the people who need it.

Anyone signed in to WordLift who has the link can read the conversation, also people outside your organization. They see the conversation as it is when they open the link, including messages you add later. They can't send messages or rate answers.

To stop sharing, open **Share** again and select **Stop sharing**. The link stops working at once. Deleting the conversation also stops sharing it.

For what a shared link shows and who can open it, see [Data privacy and security](./data-privacy-and-security.md#share-links).

## Rate an answer

Select 👍 or 👎 under an answer. You can then pick reasons (such as "Accurate" or "Missed my question") and add a comment, then select **Send**. Select the same thumb again to remove your rating.

Ratings help WordLift improve the agent.

## Check your usage

Each plan comes with a monthly allowance of agent requests. Your usage shows at the top of the agent (in the side panel, under **⋯**), for example "50 of 75 requests · resets 1 Jan".

When you reach the limit, the agent shows "You've reached your agent request limit" with the date it resets and a link to the plans. You can still read your conversations until then. See [Capabilities and limits](./capabilities-and-limits.md#limits).

## Data Privacy switch

The **Data Privacy** switch at the top of the agent (in the side panel, under **⋯**) asks the agent to try to anonymize personal data in each message before reading it. For what it does and doesn't cover, see [Data privacy and security](./data-privacy-and-security.md#data-privacy-switch).
