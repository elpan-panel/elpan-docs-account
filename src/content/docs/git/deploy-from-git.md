---
title: Deploy from git
description: "Build a branch of a git repository into a new release and switch a website or an app server to it, on a push or when you ask, with the releases before it kept to roll back to. Reaching the repository over SSH with a deploy key, over HTTPS with a token, as a public repository, from a connected forge, or as a repository on the server you push to; the webhook for GitHub, GitLab, Forgejo and Gitea, and its pull request events for previews; and deploying from CI with a key bound to one deployment."
sidebar:
  order: 1
---

A *deployment* takes one branch of a git repository to one website or app
server. Each time it runs, the panel fetches the branch, builds the commit
in a new folder of its own (a *release*), switches the website or the app
server to it, and checks that it answers. The releases before it stay on
disk, so going back to one is a switch, not a rebuild.

- **The switch happens only after a good build.** A build that fails
  leaves the live release serving, untouched.
- **The check can undo the switch.** If the new release doesn't answer
  after the switch, the panel switches back to the one before it by
  itself.
- **Everything runs as your account**, in your home folder, with your
  limits and your quota.

**Deployments** is in the panel's **Applications** menu, and a website's
page has **Deploy from git**, which starts one with that website as its
target. How a build runs, the releases and rollback are in
[Builds, releases and rollback](deployment-builds.md); a website's
deployment can also build each pull request into a
[preview](pull-request-previews.md).

:::note
Your provider sets how many deployments your account can have. With none,
the **Deployments** page says so; ask your provider if you need them.
:::

## What a deployment deploys to

- **A website**: the release serves as its document root, or at a folder
  of it (**Folder on the website**, such as `/blog`). The website's own
  document root stays on disk as it was; the website serves the release
  instead. The website's page then says which deployment and release serve
  it.
- **An app server**: the release holds your program, and the app server
  restarts in it. See [App servers](#deploy-an-app-server).

**Publish folder** names the folder of the repository the website serves:
`public` for Laravel, `dist` or `build` for most site generators, empty for
the repository's root.

:::caution[Changing the document root by hand detaches the deployment]
Editing the website's document root asks you to confirm that the
deployment stops serving it. Once detached, the deployment builds nothing
until you choose a target again under **Settings**. The live release keeps
serving until then.
:::

## Reach the repository

**Repository access** has three choices for a git URL. Use the clone URL
the forge shows. With a forge connected, a fourth, **A repository of a
connected forge**, takes the repository by name, and the panel makes the
webhook and shows each deploy on its commit: see
[Forge connections](forge-connections.md). And **A repository on this
server that you push to over SSH** needs no forge at all: you push the
branch to the server, and the push deploys it
([Push to a repository on the server](push-to-the-server.md)).

| Access | URL | What the forge needs |
| --- | --- | --- |
| **SSH with a deploy key the panel makes** | `git@github.com:tambora/shop.git`, `ssh://git@git.example.com:2222/tambora/shop.git` | The deployment's public key, added to the repository as a read-only deploy key. |
| **HTTPS with an access token** | `https://gitlab.com/tambora/shop.git` | A token that can read this repository. |
| **Public repository over HTTPS** | `https://codeberg.org/tambora/shop.git` | Nothing. |

### SSH and the deploy key

The panel makes a key pair for each deployment and shows the public key
under **Deploy key**. Add it to the repository, read-only:

- **GitHub, Forgejo, Gitea**: the repository's **Settings**, **Deploy
  keys**.
- **GitLab**: the project's **Settings**, **Repository**, **Deploy keys**.

The key reaches that one repository, and read-only access means a leaked
key can't change your code. If it did leak, press **Replace** on the
deployment's page, add the new key to the repository, and remove the old
one there.

The panel also has to trust the forge's *host key*, the key that proves
the server answering is the forge. The keys of github.com, gitlab.com,
codeberg.org and bitbucket.org come with the panel, so those need nothing.
For any other server, the panel scans its key and shows the fingerprints
to compare before you trust it.

![The setup of a deployment from git.tambora-supply.test over SSH: the deploy key to add to the repository, and the forge's host key waiting for confirmation, with its fingerprint.](../../../assets/screens/rendered/deploy-from-git-host-key.png)

:::danger[Compare the fingerprints before you trust them]
A key trusted without comparing lets another server pose as the forge and
hand the deployment code that runs as your account. Compare each
fingerprint with the ones the forge publishes: its documentation for a
hosted forge, its administrator for a self-hosted one (who reads them with
`ssh-keygen -lf` on the server's host key files).
:::

Once trusted, a host key that changes stops every deploy, and the
deployment's page says so. If the forge did change its key, press **Scan
again**, compare the new fingerprints the same way and trust them; if it
didn't, someone may be posing as the forge.

### HTTPS and a token

Give the deployment a token that reads this repository and nothing more:

- **GitHub**: a fine-grained personal access token for the one
  repository, with read-only **Contents**.
- **GitLab**: a project access token with `read_repository`.
- **Forgejo, Gitea**: an access token with read access to repositories.
- **Bitbucket**: a repository access token, with the token user name
  `x-token-auth`.

The token is kept in your home folder and never shown again; it is never
part of the URL and is masked in the run's log. To replace it, enter the
new one under **Settings**.

## Deploy on every push

A deployment of a [connected forge](forge-connections.md) needs nothing
here: the panel makes its webhook. Any other has its own **Webhook URL**
and **Secret**, on its **Overview** tab (**Show** reveals the secret). Add
a webhook to the repository with them:

![A deployment's Overview tab after its first deploy: the live release, the webhook URL and its secret, and a key for a CI job.](../../../assets/screens/rendered/deploy-from-git-overview.png)

| Forge | Where | Fields |
| --- | --- | --- |
| GitHub | **Settings**, **Webhooks**, **Add webhook** | **Payload URL**: the webhook URL. **Content type**: `application/json`. **Secret**: the secret. Only the push event. |
| GitLab | **Settings**, **Webhooks**, **Add new webhook** | **URL**: the webhook URL. **Secret token**: the secret. **Push events**, filtered to the deployment's branch. |
| Forgejo, Gitea | **Settings**, **Webhooks**, **Add webhook**, then **Forgejo** or **Gitea** | **Target URL**: the webhook URL. **POST content type**: `application/json`. **Secret**: the secret. Push events, with the deployment's branch as the branch filter. |

For [previews of pull requests](pull-request-previews.md#which-pull-requests-are-built),
add the pull request events to the webhook as well.

GitLab can also sign its deliveries with a signing token it generates and
shows once. To use that instead, paste it into the deployment with **Use
GitLab's token**. The deployment's previous secret stops working at once.

The panel checks each delivery's signature against the secret, and that it
comes from the deployment's repository and branch. The repository is
matched by its host and path, so the deployment's URL must name the same
repository the forge sends from. A push answers at once and the build runs
afterwards; several pushes in quick succession make one run of the newest.
A push deploys its commit only while that is still the branch's newest when
the run fetches it. Otherwise the run is recorded as skipped and the live
release stays.

The forge's delivery log shows what the panel answered:

| Answer | Cause |
| --- | --- |
| 202 | Taken: a run is queued, or recorded as skipped while the deployment is paused. A queued run can still end as skipped, if the push's commit is no longer the branch's newest. |
| 200 | A pull request that builds nothing, such as one from a fork or with previews off; the answer's `status` says why. |
| 403 | The signature doesn't match the secret, the delivery is unsigned, or **Deploy on push** is off. |
| 422 | The push is from another repository, or to another branch. |
| 409 | The same delivery was already taken within the last day: a redelivery, or, from GitHub, Forgejo or Gitea, the same signed content under another delivery ID. |
| 429 | Too many deliveries in a short time. |
| 400 | Neither a push nor a pull request event. |

:::caution[Who holds the secret can deploy]
The secret lets its holder deploy the branch's newest commit at any time.
It can't deploy an older one or change the code. Give it to the forge only.
If it leaks, set a new one on the forge and in the deployment.
:::

## Deploy from CI

To deploy only what passed your tests, let the CI job deploy after them,
and turn **Deploy on push** off under **Settings** so that a push alone
deploys nothing: the forge's webhook is then refused, and the CI job, the
panel and the API are the only ways a deploy starts.

The CI job needs a key of its own: **New key** under **Keys for CI** on
the deployment's **Overview** tab. The key can deploy this one deployment
and is refused on everything else, so it is safe to keep in a CI
service's secrets. The panel shows its token once, with the step to add
for GitHub Actions, GitLab CI and Forgejo Actions, already filled in with
the deployment's URL and branch. Save the token in the CI's secrets as
`ELPAN_DEPLOY_KEY`.

In GitHub Actions, a deploy job after a test job:

```yaml
# .github/workflows/deploy.yml
on:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: ./run-tests.sh
  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy
        run: |
          curl --fail-with-body -sS -X POST \
            -H "Authorization: Bearer ${{ secrets.ELPAN_DEPLOY_KEY }}" \
            -H "Content-Type: application/vnd.api+json" \
            -d '{"data":{"type":"deployment-deploy","attributes":{"commit":"${{ github.sha }}"}}}' \
            https://control.srv1.kerinci-data.test/api/v1/deployments/<deployment id>/actions
```

The step names the commit the tests ran on, which must be on the
deployment's branch; leave `commit` out to deploy the branch's newest. The
answer comes as soon as the run is queued, before the build. A refused
request fails the step, and so the job.

:::note[The job doesn't wait for the build]
A green job means the run was queued, not that it succeeded. For a job that
fails when the deployment fails, take the run's `id` from the answer and ask
`GET /api/v1/deploy-runs/<run id>` with the same key until its `state` is no
longer `queued` or `running`. Otherwise a failed run is reported by email to
your System Mailbox and by the
[webhooks](deployment-builds.md#when-a-run-fails).
:::

The run list names the key that started each run. Revoke a key nobody
uses; a key can also have an expiry.

## Deploy an app server

An app server target needs your program's start script inside the
deployment, under the link that always points to the live release:
`deploy/<name>/current/`. Commit an executable start script to the
repository, say `elpan-start`, and set the app server's **Application
Path** to `deploy/shop/current/elpan-start` for a deployment named `shop`.
A deploy then re-points `current` and restarts the app server, which starts
from the new release. Requests that arrive during the restart wait for it.

For a Node.js app, the script can be as short as this:

```bash
#!/bin/bash
# elpan-start, at the top of the repository, committed as executable
cd "$(dirname "$0")"
exec /usr/bin/node-22 server.js
```

Name the same version in the build script, e.g. `npm-22 ci`, so the code
runs on the version it was built with: a plain `npm` or `node` follows the
server's default ([Run a specific
version](../development/runtimes-and-tools.md#run-a-specific-version)).
You can set the **Application Path** before the first deploy: the app
server starts at the first request, once `current` exists.

The [App Servers](../web-hosting/app-servers.md) requirements hold: listen on `$IP:$PORT`,
in the foreground. The check after the switch asks the app server itself.
