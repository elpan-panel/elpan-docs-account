---
title: Create a container
description: "Run a container image on your account, from a form or from a podman run or docker run command. Images, ports, volumes, environment variables and files, health checks, restart policies, and memory."
sidebar:
  order: 1
---

Two ways:

- **With a form.**
- **From a command line.** Paste a `podman run` or `docker run` command,
  e.g. from a project's README, and the panel translates it into the same
  fields. It ignores flags that mean nothing under supervision (`-d`,
  `--rm`, `-it`) and reports anything else it can't translate; nothing is
  dropped silently.

The **Image** is a full reference such as `docker.io/library/nginx:latest`.
A short name also works: `nginx` means the official image on Docker Hub.
The panel pulls the image when the container first starts.

:::note[Private images]
Sign in to the registry once, in the [terminal](../system/terminal.md) or
over [SSH](../system/ssh.md). With `--authfile`, the sign-in is saved in
your home directory:

```bash
mkdir -p ~/.config/containers
podman login --authfile ~/.config/containers/auth.json registry.example.com
```

The panel then pulls the registry's images by itself. Without the option,
Podman forgets the sign-in when nothing of your account runs anymore.

To keep images of your own on your domain, see
[Container registry](container-registry.md).
:::

## Ports

**Publish Ports** takes one `hostPort:containerPort` mapping per line,
optionally with `/udp`.

:::note[A published port is not open to the Internet]
It binds your account's **private IP address**, which your app servers,
scripts and other containers reach as
[`private.internal`](../web-hosting/user-security-model.md#your-private-address-has-a-name).
To serve a container on a website URL, publish a port and attach it to the site with a
**Mount Port** [mount](../web-hosting/mounts.md); the panel's proxy handles TLS and the
public side. As a shortcut, the port's page in the Podman section offers
to create the mount for you.
:::

## Networks

**Networks** takes one name per line. Containers on the same network reach
each other by container name, e.g. an app that connects to `redis:6379`, with
no published port in between. The panel creates a network that doesn't exist
yet. A container without one is on Podman's default network, where names
don't resolve.

If the containers belong together, a [stack](stacks.md) does this for you.

## Volumes

**Volumes** takes one `source:destination` entry per line. Add `:ro` for
read-only access.

| Form | Kind | Right for |
| --- | --- | --- |
| A plain name, e.g. `pgdata` | A **named volume**. The container runtime creates and keeps it. | A database, and other state you never edit directly. |
| A path, e.g. `~/mysite/uploads` or `data/cache` | A **bind mount** from your home directory. Paths are relative to your home, and `~` works. | Files you also touch with the [file manager](../files/file-manager.md) or SSH. |

:::caution[A quirk of rootless containers]
A file that a non-root container user creates inside a bind mount appears
in your home directory owned by a mapped helper user ID, not by you. For
data only the container touches, prefer a named volume.
:::

## Environment variables and secrets

Two fields, with one difference that matters:

| Field | Format | Stored where |
| --- | --- | --- |
| **Environment Variables** | One `KEY=value` per line. | In the panel's configuration. Right for an ordinary setting. |
| **Environment Files** | Paths to files in your home directory, relative to your home; `~` works. | The panel stores **only the path**. The container reads the contents straight from your home directory at start. They never enter the panel's database. |

:::tip[Put a password or an API key in an environment file]
If the file is missing, the container doesn't start. That's deliberate: a
typo can't silently start an app without its secrets.
:::

## Health checks

A **Health Check Command** runs inside the container at an interval. If the
container keeps failing it, the runtime stops the container and the restart
policy applies, so a container that runs but doesn't work becomes one that
restarts.

You control four values:

- **Interval**: how often the check runs
- **Timeout**: how long one check may take
- **Retries**: failures in a row before the container counts as unhealthy
- **Start Period**: a window after start in which a failure doesn't count

Type `none` as the command to turn off a health check built into the
image.

## Restart policy and resources

| Policy | Behavior |
| --- | --- |
| `always` *(default)* | Restarts after a failure and after a clean exit. What a service needs. |
| `on-failure` | Restarts only after a failure. |
| `no` | Never restarts. |
| `unless-stopped` | Accepted for compose compatibility; behaves as `always` here. |

Each container can have a **Memory Limit**, such as `512m` or `2g`, and a
**Shared Memory Size**. All your containers together also sit under your
account's memory, CPU, and process caps. See
[Quotas and limits](../getting-started/quotas-and-limits.md).
