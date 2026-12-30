---
title: Code Editor
description: "A full VS Code environment (code-server) in your browser, working directly on your account's files."
sidebar:
  order: 3
---

**Code Editor** opens a Visual Studio Code environment in your browser.
It's code-server, working directly on your home directory: real files,
your own permissions, and VS Code's search, extensions, Git support, and
integrated terminal.

Your account becomes a development environment. Edit an application, test
it, and it's already deployed; the files never left the server.

Opening the editor starts your account's editor instance in a new tab, or
connects you to it if it's already running. Its theme and language match
your panel settings, and its state (extensions, settings, and the open
workspace) stays in your home directory between sessions.

## Which tool to use

:::caution[The editor is a full IDE, and that has a cost]
It uses far more memory and CPU than the [file manager](file-manager.md),
all of it counted against your account's
[resource limits](../getting-started/quotas-and-limits.md). A long editing
session takes the same memory as your websites.
:::

| Task | Tool |
| --- | --- |
| Browse, upload, set permissions, edit one file | [File Manager](file-manager.md) |
| Real development | Code Editor |

The file manager also has the panel's own actions, which the editor
doesn't: web permissions, the trash, shares, and archives.
