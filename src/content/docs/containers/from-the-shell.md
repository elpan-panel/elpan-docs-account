---
title: Containers you start from the shell
description: "Run podman yourself over SSH or in the terminal. Which address a published port binds, how to put it on a website, and how your containers reach each other."
sidebar:
  order: 4
---

You can also run `podman` yourself, over [SSH](../system/ssh.md) or in
the [terminal](../system/terminal.md). On a server with Podman 6, a port
you publish without an address, e.g. `podman run -p 8080:80`, binds your
account's **Private IP Address** (shown on the panel's home page), not
every address of the server. The same holds for pods, `podman-compose`,
`docker-compose` through the Podman socket, and `podman kube play`.

- **Reach the port at `private.internal`**, e.g.
  `curl http://private.internal:8080/`, from a shell or from another of your
  containers. [The name](../web-hosting/user-security-model.md#your-private-address-has-a-name)
  stands for your private address. `localhost:8080` doesn't answer.
- **Put it on a website** with a **Mount Port** [mount](../web-hosting/mounts.md), the
  same as a port of a container the panel runs.
- **An address in the command wins.** `-p 127.0.0.1:8080:80` binds
  `127.0.0.1`, and `-p 0.0.0.0:8080:80` binds every address.
- **A container you created before keeps its binding** until you remove
  and create it again; restarting it isn't enough. A quadlet of your own
  (a `.container` file) creates its container again on every start, so it
  picks up the new binding at its next restart.

`podman --version` tells you which Podman the server has. With Podman 5, a
port without an address binds every address; name your private address
yourself: `-p 10.64.12.34:8080:80`.

:::caution[A port on another address isn't private]
Other accounts on the server can connect to a port on `0.0.0.0` or
`127.0.0.1`. The Podman section's **Ports** marks such a port
**Not private**. Create the container again with the port on your private
address to make it private.
:::

:::caution[`host.containers.internal` doesn't reach a published port]
That name doesn't lead to your private address. To reach another container's
published port, connect to `private.internal`. Containers that
always talk to each other don't need a published port: put them in one network
(`podman network create`, then `--network` on each) or in one pod, and
connect by container name or on `localhost`. A compose file puts its
services in one network by default.
:::
