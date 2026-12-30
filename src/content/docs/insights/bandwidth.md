---
title: Bandwidth
description: How much data your account transferred, in and out, by service, day and hour. What counts, what doesn't, what happens when your bandwidth limit is used up, and why the figure can differ from the ones your own tools give.
sidebar:
  order: 3.5
---

**Bandwidth** shows the data your account exchanged with the internet: this
month, by service and by day, the last 7 days by hour, and every month
before. *In* is what the server received for you, *out* is what it sent.

Both are always counted. The switch at the top shows them together or one
at a time; it starts on the one your provider uses, which is usually also
the one on their invoice.

## Months are UTC

A month runs from the first to the last day of the calendar month in UTC,
whatever your time zone is. A visit early in the morning of the 1st in
Singapore can still belong to the month before.

## What isn't in the total

- **Refused web requests**: a flood of requests that the server turns away
  doesn't use up your bandwidth.
- **Private network**: traffic to private addresses, such as another server
  on your provider's internal network.

Both have their own line under **By service**. Traffic that never leaves the
server isn't counted at all: your website talking to its database, webmail
reading a mailbox, email between two addresses on this server.

## When your bandwidth is used up

If your provider set a limit, **Limit** shows what you used of it and when
there is more. You get an email at 80%, 95% and 100%.

At 100% your websites may stop: visitors see a page that says the bandwidth
is used up. Email, webmail, files, databases and this control panel keep
working, and nothing is deleted. Some providers only notify you; the
**Limit** section says which it is.

The websites come back by themselves when there is bandwidth again, at the
time the page shows. That can be before the month ends: some limits are for
any month rather than a calendar month, or grow a little each day. For more
bandwidth before then, ask your hosting provider.

To use less, see [what uses it](#finding-what-uses-it).

## When a transfer shows up

The figures are a few minutes behind. A download, an FTP session or an email
app's connection is counted when it ends, in the hour it ends. A phone that
stays connected to its mailbox all day shows up as one bar.

:::note[Your own tools give another figure]
Website analytics count page views in a browser, not bytes, and miss search
engines, bots and downloads. SSH, website scripts, app servers and
containers are measured on the network, so their figures include the
protocol's own overhead and anything sent twice over a poor connection.
:::

## Finding what uses it

**By service** says where to look:

- **Websites**: the [access log](logs.md) has the size of every response.
  Large images, videos and downloads are the usual cause; bots are the next.
- **Website scripts**: a plugin that fetches feeds, updates or remote
  backups.
- **SSH, SFTP and scheduled tasks**: `rsync`, backups to another server, or
  a scheduled task that downloads something every time it runs.
- **App servers and containers**: [Processes](processes.md) shows which ones
  run.
