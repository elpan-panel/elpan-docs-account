---
title: Push to a repository on the server
description: "A deployment from git whose repository is on the server itself: add the remote the deployment's page shows and push the branch over your SSH, and the push deploys it. What the push prints, pushes to other branches, installing the hook again when its key is lost, the SSH access a push needs, and what becomes of the repository when the deployment takes its code from elsewhere."
sidebar:
  order: 2
---

A [deployment from git](deploy-from-git.md) can take its code from a
repository on the server, in your home folder, instead of a forge: you
push the branch to it over SSH, and the push deploys it. No forge, no
webhook, no deploy key.

Choose **A repository on this server that you push to over SSH** under
**Repository access** when you create the deployment; it needs no URL. The
deployment's page then shows **Push to deploy**, with the remote to add to
your own repository and the commands:

```bash
git remote add elpan tambora@srv1.kerinci-data.test:deploy/shop/repo.git
git push elpan main
```

On a server whose SSH port isn't 22, the remote names it:
`ssh://tambora@srv1.kerinci-data.test:2222/~tambora/deploy/shop/repo.git`.
Copy it from the page rather than writing it.

## SSH access

A push signs in over SSH as your account, with the same user, port and key
as any [SSH](../system/ssh.md) connection, so set SSH up first. When your
account can't push (its SSH sign-in is off, the server takes keys only and
you have added none, or the account is suspended or being moved), **Push
to deploy** says so and what to do.

## What a push does

A push to the deployment's branch stores the commits, then asks the panel
to deploy the commit pushed. The push ends as soon as the run is queued,
and prints the run's page, on the lines git shows from the server:

```
remote: elpan: Deploying 3f9c2e1 of main to shop.
remote: elpan: https://control.srv1.kerinci-data.test/deployments/<deployment id>/runs/<run id>
```

The build goes on after the push has ended: follow it on that page. The run
is the same as from a forge, from the fetch on
([Builds, releases and rollback](deployment-builds.md)), with
`ELPAN_DEPLOY_TRIGGER` set to `local-push`.

A push to any other branch only stores it, and deleting a branch
deploys nothing. **Deploy now** and a [CI key](deploy-from-git.md#deploy-from-ci)
without a commit deploy the newest commit of the deployment's branch in the
repository on the server.

A push never fails because of the deploy: the commits are stored first.
When nothing was deployed, the push says so and why. With **Deploy on push**
off, a push only stores the commits, and **Deploy now** deploys them; while
the deployment is paused, the push is recorded as skipped.

:::caution[Push the deployment's branch first]
Until the branch has been pushed once, the repository on the server is
empty, and **Deploy now** fails at its first step.
:::

## When the hook's key is lost

The push reaches the panel through a hook the panel writes in the
repository, `hooks/post-receive`, with a key that can deploy this one
deployment and nothing else. The key is kept in
`~/.config/elpan/deploy/<name>/` and never shown. If it is lost or
refused, say after that folder was deleted or restored from an older
backup, a push prints:

```
remote: elpan: main was pushed, but not deployed: the panel refused the deployment's push key.
remote: elpan: Install the push hook again on the deployment's page in the panel.
```

**Install the hook again** on **Push to deploy** writes the hook again with
a new key and revokes the old one. Then **Deploy now** deploys what the push
stored: pushing the same commits again changes nothing in git, so it
starts no run.

:::caution[The hook is the panel's]
Installing the hook again, or changing the deployment's branch, writes
`hooks/post-receive` again: a change you make to it is lost.
:::

## The repository

The repository is `~/deploy/<name>/repo.git`, in your home folder, and
counts against your storage quota. Your websites can't read it.

- **Changing to a repository on the server** from another source keeps the
  copy the panel had fetched: your pushes go on top of it.
- **Changing to another source** renames the repository to
  `~/deploy/<name>/repo.pushed-<time>.git` beside it, so nothing pushed is
  lost, and removes the hook and its key. The page says where it went. It
  counts against your quota until you remove it, in the
  [File Manager](../files/file-manager.md) or the terminal.
- **Removing the deployment** removes the hook and its key and keeps the
  repository, with the rest of `~/deploy/<name>/`.

A repository on the server has no pull requests, so it has no
[previews](pull-request-previews.md).

## API, MCP and the AI Assistant

In the [REST API](../integrations/api.md), a deployment of a
repository on the server has `pushRemote`, the remote to push to, and
`pushSshProblem`, why the account can't push now; the action
`deployment-install-push-hook` installs the hook again. The
[MCP server](../ai/mcp-server.md) and the [AI Assistant](../ai/ai-assistant.md)
have `deployment_install_push_hook`. None of them ever returns the hook's
key.
