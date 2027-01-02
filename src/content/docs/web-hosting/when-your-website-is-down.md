---
title: When your website is down
description: What to check when your website shows an error or doesn't open, in the order that finds the cause fastest, and what to send when you ask for help.
sidebar:
  order: 1.5
---

You don't need to be a developer for the first checks. Start with what the
browser shows.

## What does the browser say?

| You see | The usual cause | Check |
| --- | --- | --- |
| "This site can't be reached", "server not found" | The domain expired, or it doesn't point to this server. | Your registrar: is the domain paid for? Then the **Delegation** tab of the domain under **DNS Records**. If it says **Not delegated**, your registrar doesn't send visitors to this server: give the registrar the name servers listed on that tab, or ask your provider. [More about the tab](../domains-and-services/dns-records.md#delegation). |
| A privacy or certificate warning | The domain is new, or doesn't point to this server yet. | [Certificates](../domains-and-services/certificates.md). |
| **403 Forbidden** | The web server can't read the files, the folder has no front page, or the firewall refused the request. | [Web permissions](../files/file-manager.md#web-permissions-and-the-web-root), then **Firewall events** of the [web application firewall](web-application-firewall.md). |
| **404 Not Found** | The page or its files aren't where the website looks. | The website's folder in the [File Manager](../files/file-manager.md). |
| **500**, a blank page, or "critical error" | The application itself failed, often after an update or a change. | [What changed?](#what-changed), then the [error log](#read-the-error-log). |
| **502**, **503**, or **504** | The application behind the website didn't start or didn't answer in time. | **Test** on the page of the [app server](app-servers.md), or the status and **Logs** of the [container](../containers/running-containers.md). |
| **429** | Too many requests from one address in a short time. | Wait a few minutes. |

If the site opens on your phone's mobile data and not on your office network,
the website works and the problem is in that network.

## What changed?

A site that worked yesterday and fails today usually changed in between:

- **An update.** The **Activity** tab of the
  [application](applications.md) lists what the panel did and when. A
  WordPress plugin updated just before the error is the first suspect.
- **A deployment from git.** [Roll back](../git/deployment-builds.md) to the
  release before it.
- **Your storage is full.** [Resource Usage](../insights/resource-usage.md)
  shows it. A full account can't save anything, and many applications stop
  working. Free some space, and empty the
  [trash](../files/file-manager.md#the-trash).

## Read the error log

On the **Logging** page, open the website's **Error Log**, then reload the
broken page in another tab. The lines that appear are about your problem. A
line that names a plugin or a file usually points to the cause.

If the error page shows a request ID, copy it into **Find a Request** on the
**Logging** page instead: it finds the exact lines, also for an error a
visitor saw [days ago](../insights/logs.md#find-a-request-by-its-id).

## Put back an earlier copy

If nothing else helps, restore
[the folder of the site](../files/backups.md#restore-files-and-folders) from
the last snapshot before the problem. The other sites in your account stay as
they are.

:::danger[The site's database is a separate restore]
Orders, posts, and comments made after the snapshot are lost when you
[restore the database](../files/backups.md#restore-everything). Ask for help
first if you aren't sure.
:::

## Ask for help

The [AI Assistant](../ai/ai-assistant.md), if your provider turned it on, can
read the logs and suggest a fix. If you write to your hosting provider
or your developer, send:

- the address of the page that fails
- the time it failed, with your time zone
- a screenshot, with the request ID if there is one
- what changed before it, if you know
