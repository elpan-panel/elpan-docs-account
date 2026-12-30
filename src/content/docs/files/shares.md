---
title: Shares
description: Give a domain user file access to a folder in your account over SFTP or FTPS. How a share login, its password, and its permissions work.
sidebar:
  order: 4
---

A share gives one of your [domain users](../domain-users/index.md) SFTP or
FTPS access to a folder in your account's home directory.

:::note[Not on every server]
Your provider can remove the file-transfer server from a small server.
Then there's no SFTP or FTPS access, the panel doesn't show the **Shares**
page, and the API and MCP server don't have the share operations.
:::

Two typical uses: a web designer maintaining one site's files without
your panel account, or a colleague needing a place for large files.

:::caution[A share is not a public web link]
Every access authenticates as a domain user you created. To make files
publicly reachable over the web, put them in a website's document root or
in a [directory mount](../web-hosting/mounts.md).
:::

## How a person uses a share

A share uses the domain user's identity. If you share a folder named
`website` with `alice@example.com`, Alice signs in to the file-transfer
server with:

| | |
| --- | --- |
| **Username** | `alice+website@example.com`: her address, with the share's name after a plus sign. |
| **Password** | Her normal email password, or an app password. |
| **Server** | Her mail server's domain. |
| **Protocol** | SFTP on port 2222, or FTPS with explicit TLS on port 21 or implicit TLS on port 990. |

The share's page shows the exact name and ready-to-use connection
examples.

Alice sees only the shared folder, not the rest of your home directory.
There's no separate share password, so she learns nothing new and you
distribute nothing; if her email password is reset, the share follows it.

:::note[A user who signs in with a passkey uses an app password]
SFTP and FTPS can't use a passkey. A user who has no password, or whose
[policy](../domain-users/authentication-policy.md) accepts only app
passwords, creates an app password in the
[sign-in portal](../domain-users/the-sign-in-portal.md) and types it here.
:::

## Create and manage a share

Create a share from the **Shares** page, or directly from the **Share**
action on a folder in the [file manager](file-manager.md).

A share has four parts:

- the **domain user** it belongs to
- a short **name**, in lowercase letters and digits, which becomes the
  `+name` part of the login
- the **folder**, as a path relative to your home directory
- whether it is **Read only**

:::caution[Without Read only, a share gives the same rights you have]
The user works on the files as you would: they can read, change, and delete
everything in the folder. Share the smallest folder that does the job, and
remember that someone who can edit a website's PHP files can run code on
that website.
:::

Choose **Read only** to hand out files, e.g. photos or documents. You can
change it later: it holds from the user's next sign-in, and a connection that
is open keeps the rights it started with.

A read-only share can still be read whole. Don't share a folder with
passwords in it, such as a website's configuration, to somebody who must not
know them.

Deleting the share stops the access immediately; the folder and its
contents stay.

## Give a web designer access to one site

1. [Create a domain user](../domain-users/index.md#create-a-domain-user) for
   them, e.g. `designer@example.com`.
2. Share the site's document root, e.g. `public/example.com`, with that
   user.
3. If the site is a WordPress or another CMS, add a user for them inside it.
   A share opens the files only: not the site's administration area, not its
   database, and not this panel.
4. When the work is done, delete the share and the user inside the CMS.
   Delete the domain user too if nothing else needs it.
