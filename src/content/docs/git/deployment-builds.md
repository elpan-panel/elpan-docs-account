---
title: Builds, releases and rollback
description: "How a deployment from git builds a release: the build and after-switch scripts, the environment and variables they run with, shared paths such as .env, the time limit, the check after the switch and the automatic switch back, rolling back and what it doesn't undo, the files in your home folder, and what you hear when a run fails: the email, the webhook events, the API and the AI Assistant."
sidebar:
  order: 4
---

What happens between a push and a live release, for a
[deployment from git](deploy-from-git.md). A *run* goes through these steps,
and the run's page shows each one with its log as it runs:

1. **Fetch** the branch, and pick the commit: the branch's newest, or the
   one a push or a CI job names. A [repository on the server](push-to-the-server.md)
   is read where it is.
2. **Unpack** the commit into a new release folder. A release is the
   commit's files, without the `.git` folder; submodules and Git LFS files
   are not fetched.
3. **Link** the shared paths into it.
4. **Build**: the build script runs in the release.
5. **Switch** the website or the app server to the release.
6. **Check** that it answers; if it doesn't, switch back.
7. **After switch**: the after-switch script runs.
8. **Prune** the oldest releases beyond the number kept.

A run that fails before the switch removes its own release, and the live
release goes on serving as if nothing had happened.

![A run that succeeded: every step done, and its log from the fetch to the check.](../../../assets/screens/rendered/deploy-from-git-run.png)

One run of a deployment builds at a time, and one of your account. A
trigger that comes while a run is going waits behind it; a newer one
replaces a waiting one, so a burst of pushes makes one more run, of the
newest commit.

## The scripts

**Build script** and **After-switch script** are under the deployment's
**Settings**. Both are Bash, run as your account, in the release's folder,
with your login environment: the `PATH`, runtimes and package managers
your [terminal](../system/terminal.md) has, your files and your databases.
The build runs before the release goes live, so it is the place for
`composer install`, `npm ci && npm run build` or a database migration. The
after-switch script runs once the release is live, for a cache clear or a
queue restart.

When you set a deployment up, the panel reads the branch and suggests a
build script from what it finds: `composer install --no-dev
--optimize-autoloader` for a `composer.json`, `npm ci && npm run build` for
a `package-lock.json` with a `build` script, and `php artisan migrate
--force`, commented out, for Laravel's `artisan`. It is a suggestion, to
read before saving, and the panel never adds a step to a deployment
afterwards.

**Publish folder** is suggested with it when the branch tells it: `public`
for an application with a `public/index.php`, or the usual output folder of
a known site generator. A project that writes its site somewhere else needs
its own folder entered there; left empty, visitors get the repository's
files instead of the built site.

:::tip[Keep the steps in the repository]
To version the steps with the code, commit them as a script and make the
build script call it: `bash scripts/deploy.sh`. A change to the steps then
goes through your review like any other change.
:::

The scripts get these variables:

| Variable | Value |
| --- | --- |
| `ELPAN_DEPLOY_NAME` | The deployment's name. |
| `ELPAN_DEPLOY_COMMIT` | The full id of the commit being built. |
| `ELPAN_DEPLOY_BRANCH` | The branch. |
| `ELPAN_DEPLOY_RELEASE` | The release's folder, the scripts' working folder. |
| `ELPAN_DEPLOY_SHARED` | The deployment's `shared` folder. |
| `ELPAN_DEPLOY_PREVIEW` | `0` for a live release, the pull request's number for a [preview](pull-request-previews.md). |
| `ELPAN_DEPLOY_TRIGGER` | `push` for the forge's webhook, `local-push` for a push to a repository on the server, `pull-request` for a preview, `manual` for **Deploy now**, `redeploy` for a rebuild of the live commit, `api` for a CI key, the API, the MCP server, the AI Assistant or the server's administrator. |

### The time limit

A run has a time limit, from the fetch to the end of the build, set by your
provider: 15 minutes unless your provider changed it. A build still going
at the limit is stopped, with every process it started, and the run fails.
The after-switch script gets what is left of the limit, and at least one
minute.

## Shared paths

A release is new on every deploy, so what must outlive a deploy (the
`.env` file, uploads, a cache) is a *shared path*. List them under
**Shared paths**, one per line, relative to the repository's root. End a
folder with `/`:

```
.env
storage/
public/uploads/
```

Each is kept once, in `~/deploy/<name>/shared/`, and each release gets a
link to it before the build. On the first deploy, the path is moved there
from the commit if the commit has it, and made empty otherwise. From then
on the copy in `shared/` wins, and the commit's is replaced by the link.

Edit `shared/.env` in the [File Manager](../files/file-manager.md) or the
terminal; the next deploy uses it.

:::caution[A folder needs its `/`]
`storage` without the slash is a file. If the commit has a folder there,
the run fails at the link step.
:::

:::caution[A website can't write a shared folder until you let it]
A website reads the releases and the shared paths, and can't change them.
Give a folder it writes, such as Laravel's `storage/` or
`public/uploads/`, write permission once, from the terminal:

```bash
chwperm -q -R rw ~/deploy/shop/shared/storage
```

A command in a script that writes into such a folder, e.g. a cache clear in
the after-switch script, runs as you: start it with
[`wsudo`](../web-hosting/user-security-model.md#run-a-command-as-the-web-user), so the
website can still change the files it makes.
:::

An [app server](../web-hosting/app-servers.md) runs as your account and needs none of
this. Its `shared/.env` is readable by your websites like any new file:
give it **No Permission**, e.g. `chwperm n ~/deploy/shop/shared/.env`
([Web permissions](../files/file-manager.md#web-permissions-and-the-web-root)).

:::caution[What the website writes into a release is lost]
A release is removed when it is pruned. Uploads a site writes inside its
release folder go with it: make the uploads folder a shared path.
:::

## The check and the switch back

Right after the switch, the panel asks for the **Health check path** (`/`
by default): through the website for a website target, from the app
server itself for an app server. It must answer with a success or a
redirect (2xx or 3xx) within 30 seconds. If it doesn't, the panel switches
back to the release that was live, removes the new one, and the run ends
switched back. A path behind a sign-in that answers 401 or 403 fails the
check every time; pick one that answers without it.

A failed after-switch script doesn't undo anything: the release that
passed its build and its check stays live, and the run shows the step as
failed.

## Releases and rollback

**Releases kept** (3 unless you change it, at most 10, the live one
included) are on the **Releases** tab. The live release and the one before
it are never pruned. Each release counts against your account's storage
quota, and a full quota fails the build.

**Roll back** on a kept release switches to it and checks it, as a deploy
does: no fetch, no build, no after-switch script, so it takes seconds.

:::danger[Rollback doesn't roll back the database]
A migration a newer release ran stays in the database. An older release
must cope with that schema, or the migration must be undone by hand. Make
migrations backward-compatible (add a column before using it, drop it a
release later) and a rollback stays safe.
:::

**Redeploy the live commit** on the **Overview** tab builds the live
commit again into a new release, with the scripts as they are now.
**Pause** stops every trigger: pushes, CI and **Deploy now** are recorded
as skipped until you **Resume**, and the live release keeps serving.

## The files

Everything is in your home folder, as your account:

```
~/deploy/<name>/
  repo.git/                 the copy of the repository the panel fetches into,
                            or the repository on the server you push to
  releases/<time>-<commit>/ one folder per release
  shared/                   the shared paths
  current                   a link to the live release
  logs/<run>.log            the whole log of each run
~/.config/elpan/deploy/<name>/
                            the deploy key, the trusted host keys, the token,
                            the push hook's key
```

Only your account reads `repo.git`, `logs` and the credentials: your
websites can't. The run's page shows the newest 64 KiB of its log; the whole
log is in `logs/`.

Don't edit a release in place: the next deploy builds another one without
your change. Removing a deployment keeps its files, and the website or app
server goes on serving the live release until you point it elsewhere.

## When a run fails

The live release keeps serving: a failure before the switch never reached
it, and a failed check switched back to it. The run's log says what
failed, and the [System Mailbox](../email/system-mailbox.md) gets an email
for each failed run and each switch back. Successes and previews send no
email.

For a chat channel or your own systems, the [webhooks](../integrations/webhooks.md)
`deploy.run.started`, `deploy.run.succeeded`, `deploy.run.failed` and
`deploy.rolled_back` (a rollback you asked for) carry the deployment, the
commit, the step that failed and the release that is live. A run that
switched back is a `deploy.run.failed`, and an after-switch script that
failed is a `deploy.run.succeeded` naming that step. A preview that serves
is a `deploy.preview.ready`, with its address; one that failed is a
`deploy.run.failed`.

## API, MCP and the AI Assistant

Deployments, their runs and their keys are in the [REST API](../integrations/api.md)
under `/api/v1/deployments`, and the [MCP server](../ai/mcp-server.md) has
the `deployment_*`, `deploy-run_*` and `deploy-preview_*` tools. Reading needs
`deploy:readonly`, changing and deploying `deploy:readwrite`.

The [AI Assistant](../ai/ai-assistant.md) can set up a deployment, deploy,
roll back and read a failed run's log to find the cause. Each change waits
for your approval, as every panel change does. Read a script it proposes
before you approve it: it runs as your account. It takes no token or
secret: an HTTPS token, GitLab's signing token and a forge connection's
token are entered on their pages ([Forge connections](forge-connections.md#api-mcp-and-the-ai-assistant)).

Every run records who started it: you, an API key or a CI key by name, an
MCP client, the AI Assistant, the forge's webhook, a push to a repository
on the server, or the server's administrator.
