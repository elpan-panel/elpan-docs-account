---
title: Scripts the website wrote
description: "Why a script the website wrote doesn't run, and what to do when you find one that isn't yours."
sidebar:
  order: 2
---

Anything the website writes stays a file: a script it wrote doesn't run
([which scripts the web server runs](../web-hosting/user-security-model.md#which-scripts-the-web-server-runs)).
That stops an attacker who got in through an upload. Setting a web
permission doesn't change it: a script the website wrote stays the
website's, and the file manager then lists them.

## Files the website may have planted

A script the website wrote is refused, but one you own in a folder the
website can write, or one the website can change, still runs, and the
website could have planted or changed it.

If you find a file you didn't put there, the website was used to write it:

1. Move it to a folder in your home directory with **No Permission** as its
   [web permission](file-manager.md#web-permissions-and-the-web-root)
   rather than deleting it: it's evidence of how the site was attacked.
2. Look in your website's [access log](../insights/logs.md) around the
   file's modification time, for the request that wrote it.
3. Update the application, its plugins and its themes, and remove the ones
   you don't use.
4. Change the passwords of the application's administrators.
