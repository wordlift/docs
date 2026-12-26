---
title: Data privacy and security
sidebar_label: 🛡️ Data privacy and security
sidebar_position: 8
description: What the agent in the WordLift dashboard saves, who can see conversations and share links, what the Data Privacy switch does, and how WordLift protects your data.
---

# Data privacy and security

This page covers what the agent in the WordLift dashboard saves, who can see it, and how WordLift protects it.

## Saved conversations {#saved-conversations}

- **What is saved:** your messages, the agent's answers, the steps it took, its questions and your replies, your ratings, and the files, charts and images it created.
- **Who can see them:** conversations are saved under the WordLift account the graph belongs to, and listed only on the graph they were started on. People who can open that graph in the dashboard can see its conversations. People without access to the graph can read one only through a share link.
- **WordLift support:** WordLift administrators who support your account can see its conversations.
- **How long:** a conversation is kept until you delete it.
- **Deleting:** when you delete a conversation, WordLift stops any run still going, turns off its share link and deletes its messages and answers. Files the agent created are removed by a storage cleanup that runs later. You can't undo a deletion.
- **Files:** files and images are stored with links that expire. After a link expires, the file shows "This file is no longer available."
- **Older conversations:** conversations from agent.wordlift.io stay there. See [Manage conversations](./use-the-agent.md#manage-conversations).

## Share links {#share-links}

A share link gives read-only access to one conversation.

- **Who can open it:** anyone signed in to WordLift who has the link, also people outside your organization. People who aren't signed in can't open it.
- **What they see:** the conversation as it is when they open the link, including messages added after you shared it: your messages, the agent's answers and steps, its questions and your replies, and its files. They don't see your ratings or your usage, and they can't send messages.
- **Files:** people with the link can download the conversation's files until the files' own links expire.
- **Stop sharing:** select **Stop sharing**. The link stops working at once. A file someone already opened stays reachable until its own link expires.
- **Deleting:** deleting the conversation also turns off its link.
- **Tracking:** the dashboard removes the share link's ID from the page address before it loads its analytics, so the ID isn't sent to analytics tools.

Treat a share link like the conversation itself: share it only with people who may read it.

## Data Privacy switch {#data-privacy-switch}

The **Data Privacy** switch is at the top of the agent (in the side panel, under **⋯**), and it is on by default. When it is on, the agent tries to anonymize personal data, such as names, in your latest message before reading it.

- **Best effort:** anonymizing can miss personal data.
- **Only the message you are sending:** earlier messages in the conversation are not anonymized.
- **If anonymizing fails:** the message is sent as it is.
- **Your saved conversation:** the switch changes what the agent reads, not what is saved. Your message is saved in the conversation as you typed it.
- **Files and pages:** the switch doesn't apply to data the agent reads with its tools, such as web pages, Search Console or Google Analytics.

:::caution
Don't paste data you must not share, such as passwords or payment details, whether the switch is on or off.
:::

## Ratings {#ratings}

When you rate an answer with 👍 or 👎, WordLift saves the rating, the reasons and any comment with the answer. WordLift uses ratings to review and improve the agent.

## How WordLift protects your data {#security-measures}

- **Temporary workspaces:** each user has a dedicated, temporary workspace that stores files only during active use. These workspaces are automatically deleted after inactivity.
- **Encryption at rest:** all data sources connected to WordLift are encrypted using the industry-standard AES-256 algorithm, including any PII (personally identifiable information) that may be detected, such as names, addresses, or social security numbers. This ensures confidentiality even if storage systems are compromised.

## Model provider {#model-provider}

We partner with Microsoft, which adheres to the following data privacy principles for the [Azure OpenAI Service](https://azure.microsoft.com/en-us/products/ai-services/openai-service):

- **No data usage for model training:** Azure OpenAI does not use any data you submit (prompts, completions, embeddings, or training data) to train or improve its models. This ensures your data is used solely for the intended purpose within WordLift's functionalities.
- **Limited data retention:** Azure OpenAI stores your prompts and completions for up to 30 days solely for abuse monitoring and human review. This data is deleted unless legal requirements dictate otherwise. Customers can also apply to disable abuse monitoring, in which case their data is not stored.
- **Industry-standard security practices:** Azure OpenAI employs rigorous security measures, including:
  - **Double encryption at rest:** Your data is encrypted by default with Microsoft's AES-256 and can be optionally encrypted with your key.
  - **Limited human access:** Only authorized Microsoft personnel can access flagged data for abuse monitoring using secure methods with strict access controls.

## Policies and terms {#policies-and-terms}

- **Azure OpenAI Service data privacy:** For further details on Azure OpenAI's security measures and data usage policies, please refer to their documentation: [Azure OpenAI Data Privacy](https://learn.microsoft.com/en-us/legal/cognitive-services/openai/data-privacy)
- **WordLift's terms of service:** Our terms of service outline our commitment to data privacy and security in greater detail. You can access them here: [WordLift Terms of Service](https://wordlift.io/terms-of-service/)
- **WordLift's Privacy Policy:** You can access it here: [WordLift Privacy Policy](https://wordlift.io/privacy-policy/)

## Related pages {#related-pages}

- [Data Privacy switch](./use-the-agent.md#data-privacy-switch) and [Share a conversation](./use-the-agent.md#share-a-conversation) in Use the agent.
- [FAQ](./faq.md)
