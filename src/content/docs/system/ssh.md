---
title: SSH
description: "Reach your account from your own machine. Why the port is probably not 22, why a password doesn't work, where the panel manages your authorized keys, and how to verify the server."
sidebar:
  order: 2
---

SSH gives you the same shell as the [Terminal](terminal.md) page, from your
own machine: your login user, your home directory, your files, and your
[resource limits](../getting-started/quotas-and-limits.md).

`sftp`, `scp`, `rsync`, `git`, and a desktop database client all use SSH
too, so one setup serves many tools.

:::danger[Two things a connection attempt doesn't tell you]
- **The port is probably not 22.**
- **Your panel password doesn't work.**

The **SSH** page shows both, with a ready-made command for your account.
Take the details from there rather than assuming them.
:::

## The SSH page

The page is reference material:

- the hostname, port, and username
- the connection command
- how to generate a key and install it
- examples for file transfer and tunnels
- the fingerprints of the server's host keys

:::note[Keys are managed elsewhere]
A key is a way into your account, so it sits with your other credentials
on [Password & Security](../password-and-security/index.md#ssh-keys) → **SSH Keys**. The
**Manage SSH Keys** button at the top of the SSH page takes you there.
:::

### The port

For safety, your provider can move your server's SSH port away from 22.
That changes nothing about what you do, only what you type:

```bash
ssh -p PORT you@srv1.kerinci-data.test
sftp -P PORT you@srv1.kerinci-data.test
```

:::caution[Mind the capital letter]
`ssh` uses `-p`. `sftp` and `scp` use `-P`.
:::

Rather than remembering the port, record the server once in
`~/.ssh/config` on your own machine:

```
Host srv1.kerinci-data.test
    HostName srv1.kerinci-data.test
    User you
    Port PORT
    IdentityFile ~/.ssh/id_ecdsa
```

Every tool that calls `ssh` then takes the port from that file, including
`sftp`, `scp`, `rsync`, `git`, and most graphical clients.

Some tools, e.g. Navicat and DBeaver, ask for the port in their own
dialog. The [database](../development/databases.md) page prints ready-made
connection strings with the right port in them.

### Passwords

Where your provider made the server stricter, sshd accepts public keys
only; both password methods are off. There's no password prompt to answer:
the server refuses the connection instead. The SSH page says which of the
two applies to your server.

:::tip[The first key isn't a circular problem]
You never need SSH to install a key:

- The **SSH Keys** page installs it for you, with the file permissions
  sshd needs.
- The [Terminal](terminal.md) is a second way.

Both authenticate through your panel session, not SSH, so they still work
if you lose your key.
:::

## Manage the authorized keys

**Password & Security** → **SSH Keys** lists each key's type, SHA-256
fingerprint, and comment, and lets you add and remove keys. The keys are the
lines of `~/.ssh/authorized_keys` in your home directory, so anyone who can
use your panel session or your terminal can add one. Look at the list when
you suspect somebody else was in your account.

:::caution[Paste the public half]
That's the contents of `~/.ssh/id_ecdsa.pub`, the file *with* the `.pub`
suffix. The private half never leaves your machine; the panel has no use
for it.
:::

The panel accepts ECDSA on P-384 or P-521, RSA, Ed25519, and
`sk-ssh-ed25519` for a security key. ECDSA on P-384 is the right default
for a new key; if one of your tools doesn't take it, use RSA of 3072 bits
or more:

```bash
ssh-keygen -t ecdsa -b 384 -C "you@your-laptop"
```

Keep the `-b 384`: without it, `ssh-keygen` makes a key on P-256, which the
panel refuses.

A key line can carry the standard `authorized_keys` option prefix before
the key type, to limit what the key can do, e.g. `restrict`, `no-pty`,
`from="10.0.0.0/8"`, or `command="…"`. The panel handles a
quoted value with spaces exactly as sshd does, so a forced command survives
a list and a save unchanged.

### If you also edit the file by hand

The keys are your login user's `~/.ssh/authorized_keys`, and nothing stops
you from editing it over SSH. When you add or remove a key in the panel,
only that key's line changes: your comments, blank lines, and other keys
stay as you wrote them.

:::caution[A line the panel can't read stops it from working on the file]
Rather than show a wrong list, the **SSH Keys** page says it couldn't read
the file and stops you from adding a key, so a save can't replace the
contents.

Fix the line over SSH or in the [Terminal](terminal.md) and the page works
again. Nothing is lost meanwhile; the panel leaves the file exactly as you
wrote it.
:::

## Verify the server

The first time you connect, SSH asks you to confirm the server's identity
and prints a fingerprint. The SSH page lists the server's fingerprints, one
per host key type (ECDSA on P-384, Ed25519 and RSA). Compare the one of the
type that `ssh` names instead of answering yes without evidence.

The panel also publishes the fingerprints in DNS as SSHFP records. With a
resolver that validates DNSSEC, your client makes the check itself and
doesn't ask you:

```bash
ssh -o VerifyHostKeyDNS=yes -p PORT you@srv1.kerinci-data.test
```

## File transfer and tunnels

`sftp` and `scp` use the same key and port, so once `ssh` works, both
work. A desktop file-transfer client connects the same way.

`ssh -L` forwards a local port over the connection, which is how a desktop
tool reaches a [database](../development/databases.md). A database listens
on the server's private network, never on the Internet. Forward to the
database's hostname, `tambora_shop.db.internal`, not to an address: the
server resolves it when the tunnel connects, so the command keeps working
after the database is [upgraded](../development/upgrade-a-database.md) to a
server with another address. The forwarded connection opens as you, so it
gives you nothing your shell doesn't already have.

:::note[One thing that looks like SSH and isn't]
A [share](../files/shares.md) gives a folder to one of your domain users.
It uses a separate SFTP service on port 2222, with that user's own
password. Nothing on this page affects it: none of your keys are involved,
and its port doesn't move.
:::

## What SSH doesn't change

- A process still belongs to the session that started it, as in the
  terminal: see [long-running processes](terminal.md#long-running-processes).
- The `elup` and `eldown` transfer commands only work inside the browser
  terminal. They drive your browser, not the connection.
