---
title: Processes
description: A live monitor of every process running under your account. Send a signal to a process, or stop one that misbehaves.
sidebar:
  order: 4
---

The **Process Monitor** lists every process running under your account:
website workers, [app servers](../web-hosting/app-servers.md),
[containers](../containers/index.mdx), cron jobs, and terminal
sessions. It refreshes every few seconds.

[Resource Usage](resource-usage.md) answers "how much?"; this page answers
"what is doing it?". When your memory or process count nears its limit,
this is where you find the cause.

Each row shows the process ID, its parent's ID, the user it runs as,
memory, start time, and the full command line. Select a column to sort by
it, or pause the refresh to read a list that changes quickly.

:::note[RSS vs. VSZ]
**RSS** is what counts against your
[memory limit](../getting-started/quotas-and-limits.md). VSZ is a
theoretical number.
:::

## Stop a process

Select one or more processes and send a signal:

| Signal | Use |
| --- | --- |
| **SIGTERM** | Send this first. It asks the program to exit and gives it time to finish. |
| **SIGKILL** | Only when the program ignored SIGTERM. It ends the process immediately, and the process can't refuse. |
| SIGHUP, SIGINT, SIGUSR1, SIGUSR2 | For a program that gives them a meaning, e.g. "reload the configuration". |

:::caution[Stopping a supervised process usually helps only briefly]
An app server starts again at the next request, and a container follows
its restart policy. To stop a container for good, use **Stop** on its page.
To take an app server offline, remove its
[mounts](../web-hosting/mounts.md), so no request reaches it, then end the
process here or with
[`appctl stop`](../web-hosting/app-servers.md#put-new-code-into-operation).
:::

:::note
A process can end before the signal reaches it; the panel then reports
that it didn't find the process. With a 3-second refresh on a busy
account, that's normal, not an error.
:::
