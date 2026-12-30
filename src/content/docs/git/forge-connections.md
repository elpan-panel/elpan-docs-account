---
title: Forge connections
description: "Connecting GitHub, GitLab, Codeberg, Forgejo or Gitea to your account so that a deployment from git takes one of its repositories by name: GitHub by a GitHub App made under your own GitHub account and installed on the repositories you choose, the others by an access token and what it needs on each forge, the webhook the panel makes, the commit status each deploy sets, the previews of pull requests, removing a connection, and why the AI Assistant takes no token."
sidebar:
  order: 3
---

A *forge connection* links your account to your account on a forge, so
that a [deployment from git](deploy-from-git.md) takes one of its
repositories by name instead of a git URL:

- **Nothing to set up on the forge for each deployment.** The panel
  fetches with the connection's credentials and makes the push webhook
  itself.
- **Each deploy shows on its commit**, as a commit status.
- **One credential for every deployment** from that forge, kept in your
  home folder and never shown again.

**Forge connections** is on the **Deployments** page. **Connect GitHub**
connects GitHub; **Connect a forge** connects GitLab, Codeberg, or a
Forgejo, Gitea or GitLab of your own.

## GitHub

**Connect GitHub** makes a *GitHub App* under your own GitHub account, for
this panel account alone, and GitHub then has you install it on the
repositories you choose. There's no token to make or paste: the panel
fetches with short-lived tokens of the app, and the pushes reach the panel
through the app's own webhook.

1. Sign in to GitHub in the same browser.
2. On **Connect GitHub**, leave **GitHub organization** empty for the
   repositories of your own GitHub account. For an organization's
   repositories, give the organization's name: you must be one of its
   owners. The app can be installed only where it was made, so a
   connection serves either your account or one organization; connect
   GitHub once for each.
3. **Continue on GitHub**, and create the app there. GitHub then asks
   where to install it: choose the repositories you want to deploy.
4. GitHub sends you back to **Forge connections**, where **Installed on**
   names the account the app is installed on.

The app can read the code of the repositories it is installed on, set
commit statuses and comment on pull requests. It can't push. **Choose
repositories** on the connection opens the installation on GitHub, to add
repositories or take them away; a deployment of a repository taken away
can no longer fetch it.

:::caution[GitHub hands the app over once, within an hour]
If the way back from GitHub to the panel fails, or comes more than an hour
after you created the app, the panel can no longer have it, and says so.
The app stays on GitHub without a connection: delete it there (below),
then connect GitHub again.
:::

On a server set up for GitHub Enterprise Server, **Connect GitHub** makes
the app there instead of on github.com; the connection's **Address** shows
which.

### Remove a GitHub connection

**Remove** is offered once no deployment uses the connection. It
uninstalls the app and deletes its key from your home folder, so the panel
can no longer reach your repositories. The app itself stays on GitHub,
where only you can delete it: in your GitHub account's (or the
organization's) **Settings**, **Developer settings**, **GitHub Apps**, the
app's **Advanced** tab, **Delete GitHub App**.

## GitLab, Codeberg, Forgejo and Gitea

**Connect a forge** takes the forge, its web address (`https://gitlab.com`,
`https://codeberg.org`, or your own forge's) and an access token, which
the panel checks with the forge before it keeps it. Make a token for the
panel alone, so that you can revoke it alone.

The token needs more than read access: the panel also makes the webhook
on each repository you deploy and sets the commit statuses.

| Forge | The token | The repositories it offers |
| --- | --- | --- |
| GitLab | A personal or group access token with the `api` scope. | The projects where the token's user is a Maintainer or an Owner. |
| Codeberg, Forgejo, Gitea | An access token with read and write on *repository*, and read on *user*. | The repositories where the token's user is an administrator. |

A forge of your own must be reachable at a public address: one on a
private network, or on this server, is refused.

When the token expires or is revoked, every deployment of the connection
fails at its fetch. Give the connection a new one under **Edit**, **New
access token**; the forge checks it before it replaces the old one.
**Check the token** asks the forge whether it still takes the one kept.

**Remove** is offered once no deployment uses the connection. It deletes
the token from your home folder; the token stays valid on the forge until
you revoke it there.

## A deployment of a connected repository

On **New deployment**, or **New deployment** on the connection, choose
**A repository of a connected forge** under **Repository access**, the
**Forge connection**, and the **Repository on the forge** (`owner/name`),
which is offered as you type. The rest of the deployment is as for any
other.

### The webhook

For GitLab, Codeberg, Forgejo and Gitea, the panel makes a webhook on the
repository, for pushes and pull requests, with a secret of its own. GitHub
needs none: the app's webhook brings the pushes and pull requests of every
repository it is installed on, and the panel deploys those to the
repository and branch of one of the connection's deployments. Pull
requests build [previews](pull-request-previews.md) while the deployment
has them on, and the panel comments on each with its preview's address.

If the forge refuses the webhook, most often because the token may not
manage webhooks, the deployment is made all the same, and its
**Overview** says the webhook is **Not made**. Fix the token, then **Make
it again**. Until then, **Deploy now** and [CI](deploy-from-git.md#deploy-from-ci)
still deploy.

Changing the deployment's repository or removing the deployment removes
its webhook from the forge. If the forge doesn't answer then, the webhook
stays there, and the panel refuses its deliveries: delete it on the forge.

### The commit status

Each deploy sets a status on its commit, named `elpan/<deployment>`
(`elpan/shop` for a deployment named `shop`): pending while the run goes
(*running* on GitLab), then success or failure, linking to the run's page
in the panel. Each deployment of a repository has its own, beside your
CI's.

- A switch back after a failed check is a failure.
- A [rollback](deployment-builds.md) sets none: it builds no commit, and
  the statuses of the commits it moves between stay as they were.
- A status the forge refuses is a line in the run's log, and the deploy
  goes on.
- A preview of a pull request sets its own, `elpan/<deployment>/preview`,
  on the pull request's head commit.

## API, MCP and the AI Assistant

The token connections are in the [REST API](../integrations/api.md)
under `/api/v1/forge-connections`, and the [MCP server](../ai/mcp-server.md)
has the `forge-connection_*` tools, with the deployments' scopes. GitHub
connects only on the page, in your browser.

The [AI Assistant](../ai/ai-assistant.md) reads your connections and can
propose a deployment of a connected repository, but it takes no token:
not to connect a forge, not for a deployment's HTTPS access, and not
GitLab's signing token. It links you to the page where you enter it
yourself.

:::danger[A token pasted into the chat has left the panel]
A message to the AI Assistant goes to the AI model. If you pasted a token
into one, revoke it on the forge and make another.
:::
