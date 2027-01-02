---
title: Email Trash
description: "Where the raw mailbox data of a deleted domain user waits for one week before it's removed permanently. How to download or delete it, and what it is not."
sidebar:
  order: 11
---

When you delete a domain user, its **raw mailbox data** (the whole
mailbox, not individual messages) moves to **Email Trash** for
**one week**. Then the panel removes it permanently.

During that week:

| Action | What it does |
| --- | --- |
| **Download** | Saves the data, to recover from a hasty deletion or to archive the mail of a domain user who left. |
| **Delete Permanently** | Removes the data now. |
| **Empty Trash** | Removes everything at once. |

:::danger
**Delete Permanently** and **Empty Trash** can't be undone.
:::

## What you download

A `.tar.gz` archive of the mailbox in *Maildir* format: folders with one file
per message. It's a complete copy to keep. A mail app such as Outlook doesn't
open it directly, though each message inside is an ordinary email file. If you
expect to search the old mail, forward what matters to another mailbox before
you delete the user.

:::caution[This doesn't restore a single message]
A message a user deletes inside their mailbox follows that mailbox's trash
rules, in webmail or in their client. It doesn't come here. To get it back,
[restore its mail folder](../files/backups.md#restore-mail-folders).
:::
