---
title: Stacks
description: "Run several containers as one unit from a compose file. What the import supports and skips, how the members reach each other, and how to change a stack."
sidebar:
  order: 2
---

A **stack** runs several containers as one unit. Paste your `compose.yml`
and the panel builds one container per service.

The common compose vocabulary is supported: services, images, ports,
volumes, environment variables and files, health checks, restart policies,
`depends_on`, networks, and labels.

:::caution[Read the import warnings]
Not everything in the compose format is supported. Whatever isn't produces
a **warning at import** that lists exactly what was skipped, so the result
can differ from `docker compose up`.
:::

A variable in the file gets its default: `${TAG:-1.4}` is `1.4`. The panel
reads no `.env` file next to the compose file, so a variable without a
default has no value, and the import names it. Write its value in the
compose text; put a password in a file that the service's `env_file` names.

How a stack behaves:

- The members share a network namespace. They reach each other on
  `localhost`, and the service names from the compose file also resolve.
- Published ports from all members bind your account's private IP address,
  as usual: `private.internal` in your own programs. Expose them with [mounts](../web-hosting/mounts.md).
- `depends_on` sets the start order. With `condition: service_healthy`, a
  member waits until its dependency's health check passes.
- A named volume gets the stack name as a prefix, e.g. `mystack_pgdata`,
  following compose conventions.
- You can't edit or remove one member alone. Edit the stack's compose text
  and save; the panel regenerates the members and restarts the ones that
  changed.

:::tip
**Restart** on the stack restarts the whole unit in the right order. Use
it rather than restarting members one at a time.
:::
