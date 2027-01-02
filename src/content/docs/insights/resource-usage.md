---
title: Resource Usage
description: What your account uses right now in storage, memory, CPU, and processes, against its limits, and how storage is split between your files, your databases, and your mailing list archives.
sidebar:
  order: 3
---

**Resource Usage** shows what your account uses *right now*, against the
limits your provider set.
[Quotas and limits](../getting-started/quotas-and-limits.md) explains what
each limit means and what happens when you reach one; this page has the
numbers.

**Overall Usage** has one bar per resource:

| Resource | Shows |
| --- | --- |
| **Storage** | Your space against your allocation, split between files, databases, and mailing list archives. The "last updated" time is there because storage is measured at intervals, not live. |
| **Processes** | Running processes against the process limit. |
| **Memory** | What all your processes hold, against the memory limit. |
| **CPU Usage** | Current CPU use against your quota, measured when you load the page. |
| **IO Weight** | Your account's relative priority for disk I/O. A weight, not a cap. |

:::caution[The page keeps no history]
Every number is from this moment. If an app stopped an hour ago because
memory was full, that peak isn't here; you only see whether you're near
the limit *now*. [Processes](processes.md) shows what uses the memory.
:::

## How the panel divides your storage

:::note[Your databases and your files share one storage allocation]
This surprises people. **Storage Breakdown** shows the arithmetic: the
panel subtracts your database use from your total allocation, and what's
left is the quota for your files, your mail, and your websites' logs. A
database that grows by a gigabyte takes a gigabyte from them.
:::

Your [mailing list archives](../email/mailing-lists.md#the-archive) count
the same way: kept apart from your files, subtracted from your
allocation like the databases, and shown on their own line in
**Storage Breakdown**.

Mail, logs and `/tmp` aren't in your home directory. They're
[beside it](../web-hosting/user-security-model.md#directory-layout), and
they count against the same quota as your files. So when the
[file manager](../files/file-manager.md) can't account for all of your
storage, look at your mailboxes, and at the figure for
[`/tmp`](../web-hosting/user-security-model.md#what-your-programs-see-of-the-server)
here. You can delete your own files in `/tmp` from the
[terminal](../system/terminal.md); what's left goes after 10 days without
use.

## Usage by service

**Usage by Service** splits processes, memory, and CPU between the things
that use them: your websites, your mail, and your
[app servers](../web-hosting/app-servers.md).

:::tip
Use it to tell "my site is busy" from "my background app's memory keeps
growing", then find the process on the [Processes](processes.md) page.
:::
