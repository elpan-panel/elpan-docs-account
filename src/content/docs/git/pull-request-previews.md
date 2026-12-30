---
title: Previews of pull requests
description: "A deployment from git builds each pull request against its branch into a preview of its own, at an address under the server's preview domain, to look at before it is merged. Which pull requests are built and why never one from a fork, where the address appears, a new address on each push, when a preview is removed, the account's limit, ELPAN_DEPLOY_PREVIEW in the build, the danger of shared paths in previews, and what a preview can serve."
sidebar:
  order: 5
---

A [deployment from git](deploy-from-git.md) can build each pull request
against its branch into a *preview*: a site of its own, at an address under
the server's preview domain, serving that pull request's build. You look at
the change, and send the address to whoever reviews it, before it is
merged. The live website is never touched.

Previews are off until you turn on **Previews of pull requests** in the
**Previews** card of the deployment's **Settings**. A deployment's previews
are on its **Previews** tab.

:::note[Previews need the server's preview domain]
Previews are served under the server's preview domain, the one that gives a
website its [preview URL](../domains-and-services/services.md#preview-url).
On a server without one, previews are off, and the **Settings** and
**Previews** pages say why. Deploys of the branch go on all the same. Ask
your provider if you need previews.
:::

## Which pull requests are built

A pull request against the deployment's branch, from another branch of
the same repository, is built when it is opened or reopened and on every
push to it.

:::danger[A pull request from a fork is never built]
A fork's author isn't you, and a build runs as your account, with your
files, your databases and your credentials. Building a fork's pull request
would run a stranger's code there. The panel ignores such a pull request:
no preview, no comment, no status. To preview a contributor's change, read
it, push it to a branch of your repository, and open a pull request from
that branch.
:::

The pull requests reach the panel through the deployment's webhook. With a
[connected forge](forge-connections.md), the webhook the panel makes
already takes them. A deployment with its own webhook needs the pull
request events added to it on the forge, beside the push event:

| Forge | Events |
| --- | --- |
| GitHub | **Pull requests** |
| GitLab | **Merge request events** |
| Forgejo, Gitea | Pull request, and pull request synchronized |

**Deploy on push** doesn't govern previews: with it off, pull requests are
still built. A paused deployment records them as skipped, as it does every
trigger.

## Where the address appears

- **On the pull request**, for a deployment of a connected forge: one
  comment of the panel's, edited in place as the preview builds, serves,
  fails or is removed, and a commit status on the head commit named
  `elpan/<deployment>/preview` (`elpan/shop/preview`), beside the live
  deploys' `elpan/shop`.
- **On the Previews tab**, for every deployment.
- **In a webhook**: `deploy.preview.ready`, with the address, for your
  own [webhook endpoints](../integrations/webhooks.md).

:::caution[On a public repository, everyone sees the address]
Anyone with a preview's address can open it, as with a website's preview
URL. The comment shows the address to everyone who can read the pull
request.
:::

## A new address for each push

Each push to a pull request is built into a new preview at a new address.
The one before goes on serving while the new one builds, and stops once
it serves: its address answers 404 from then on. A build that fails leaves
the preview before it serving. Pushes that come while a preview builds make
one more run, of the newest; preview runs take turns with the deployment's
live runs.

A preview is removed:

- when the pull request is closed or merged;
- after 7 days without a push (**Removed after** on the **Previews** tab);
- with **Remove** on the **Previews** tab;
- when you turn previews off, or remove the deployment.

Its release goes with it. A new push to a pull request whose preview was
removed makes a new one; a reopened pull request gets a new comment.

## The account's limit

Your provider sets how many previews your account keeps at once, over all
its deployments. A preview counts from its first build to its removal,
whether it serves or failed.

A pull request pushed to while the account is at its limit gets no build:
it shows **Over the limit** on the **Previews** tab, and the comment on it
says so. Its next push tries again. To make room, close a pull request that
has a preview, or **Remove** one.

## How a preview is built

A preview runs the deployment's **Build script**, as your account, within
the run's time limit, with `ELPAN_DEPLOY_PREVIEW` set to the pull
request's number (`0` for a live release) and `ELPAN_DEPLOY_TRIGGER` set to
`pull-request`. The **After-switch script** never runs for a preview, and
nothing is switched. Steps that must happen only for the live site go
behind a test:

```bash
composer install --no-dev --optimize-autoloader
if [ "$ELPAN_DEPLOY_PREVIEW" = 0 ]; then
    php artisan migrate --force
fi
```

A failed preview sends no email to the System Mailbox: the comment and the
**Previews** tab say it failed, and link to its run.

### Shared paths

A preview gets none of the deployment's [shared paths](deployment-builds.md#shared-paths)
unless **Shared paths in previews** is on. Without them, a preview has only
what the commit has: a `.env` that isn't committed is missing, and the
build can write one for previews, pointing at a database of their own.

:::danger[Shared paths in previews link the live ones]
With **Shared paths in previews** on, every preview gets the live site's
shared paths, not copies: a linked `.env` points the preview at the live
database. A migration in a preview's build then changes the live database,
and whatever the preview writes, data or uploads, lands in the live site.
Any branch pushed to the repository runs that way. Keep it off unless the
shared paths hold nothing a preview may change.
:::

## What a preview serves

A preview serves the release's **Publish folder**, and runs its PHP as your
website does. Like the live site, each preview's release counts against your
storage until the preview is removed.

- **App servers** have no previews: a preview serves a folder, and nothing
  proxies to a program.
- **A website's mounts** aren't part of a preview: a path the website
  sends to an app server or a port isn't sent there from a preview.
- **A repository on the server** has no previews: it has no pull requests
  ([Push to a repository on the server](push-to-the-server.md)).

## API and MCP

A deployment's `previews` and `previewLinkSharedPaths` are among its
attributes in the [REST API](../integrations/api.md);
`/api/v1/deployments/{id}/previews` lists its previews, and a `DELETE` of
one removes it. The [MCP server](../ai/mcp-server.md) has
`deploy-preview_list` and `deploy-preview_delete`.
