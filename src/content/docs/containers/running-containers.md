---
title: Status, logs, console, and updates
description: "Look after the containers and stacks you run: their live status and logs, a console, the Podman section, and updating to a newer image."
sidebar:
  order: 3
---

Each container and stack shows its live status (active, failed, starting,
and so on) with **Start**, **Stop**, and **Restart** actions. **Logs**
streams the container's output live in a browser terminal.

The Containers workspace also has a **Podman** section: a live view of
what the container runtime really holds, running and stopped containers,
downloaded images, networks, volumes, pods, and listening ports. It's the
authority when the managed view and the real state seem to disagree, and
it offers a **console** into any running container for debugging.

## Update to a newer image

The panel doesn't update images automatically.

| Your tag | How to update |
| --- | --- |
| A pinned tag, e.g. `postgres:16.3` | Change the tag and save. The runtime pulls the new image at the next start. |
| A moving tag, e.g. `latest` or `17` | Select **Update Image** on the container, or **Update Images** on the stack. |

**Update Image** asks the registry for what the tag means now, and restarts
the container only if that differs from what it runs. If the download fails,
the container keeps running the image it has. A stopped container stays
stopped and uses the new image at its next start.

The replaced image stays on your account and counts toward your storage
until you remove it in Podman's **Images** section.

:::tip
A pinned tag plus a deliberate update gives a predictable result.
:::
