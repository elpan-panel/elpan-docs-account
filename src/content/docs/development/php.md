---
title: PHP
description: How to choose a PHP version per directory, where the command line gets its version from, and how to change PHP settings without a php.ini editor.
sidebar:
  order: 7
---

Several PHP versions are installed side by side. **You choose which one
runs per directory, not per account.**

There's no "PHP version" list for the account and no php.ini editor. The
version and the settings both come from files in your own home directory,
so they stay with your project and survive a move and a restore.

Two ideas explain almost everything here:

- **The web server takes the version from the directory** that holds the
  script, reading `.htaccess` to find it.
- **The `php` command tries to match the web server**, looking for the
  same markers in the directory you're in.

So a site and its command-line tools agree by default; you don't set the
version twice.

## Choose the version for a site

Put a handler line in the directory's `.htaccess`. For PHP 8.3:

```apache
AddHandler php83 .php
```

The line applies to that directory and everything below it. The handler
name for each installed version is on the PHP pages under
[Runtimes & Tools](runtimes-and-tools.md).

:::caution[Name the version on a site that must not break]
Without a handler line anywhere, the server's default version applies, and
that default moves forward over time.
:::

Only the **last** extension of a file name counts: with `.php` mapped,
`photo.php.jpg` is served as an image, never run. A file named only `.php`,
or ending in `.php.`, isn't PHP either.

If the version you name isn't installed on the server, `.php` files don't run:
visitors get an error page that says the PHP version isn't available. Name a
version the server has. Versions PHP itself no longer
supports, such as 7.4, are there only if the server's administrator has added
them.

:::note[In an `.htaccess` the website can write]
There the line may only name `.php`: any other extension on it is left out,
and the site's error log says so
([why](../web-hosting/direct.md#htaccess-in-a-folder-the-website-can-write)).
To run PHP for another extension, put the line in an `.htaccess` that is
yours, in a folder the website can't write.
:::

## Which version the `php` command runs

`php` in the [terminal](../system/terminal.md), a
[cron job](../system/task-scheduler.md), or a deploy script doesn't
necessarily run the default version. It searches the current directory,
then each parent up to your home directory, and uses the **first** marker
it finds:

| Order | Marker | Contains |
| --- | --- | --- |
| 1 | `.htaccess` | An `AddHandler php83 .php` line, the same one the web server reads. |
| 2 | `.php-version` | Only a version number, e.g. `8.3`. |
| 3 | `composer.json` | A `config.platform.php` setting. |
| 4 | None | The server default applies. |

The order is deliberate: `.htaccess` wins so the command line matches what
the website really runs, as a CMS upgrade or a migration script needs.

`.php-version` suits a directory with no website: a library, a worker, a
small test project. `composer.json` needs nothing more if your project
already pins its platform.

:::note
`.htaccess` only counts when the handler is for the `.php` extension.
`AddHandler php74 .phtml` sets up the web server for those files, but the
`php` command ignores it and keeps searching.
:::

:::tip[To pin a version regardless of directory]
Call PHP by name: `php83 script.php`. That's the reliable form in a cron
job, and anywhere else the working directory isn't certain.
:::

## Settings

There's no php.ini editor. PHP reads extra `.ini` files from two
directories in your home directory:

| Directory | Applies to |
| --- | --- |
| `~/.config/php/` | Every PHP version. |
| `~/.config/php83/` | That one version, here 8.3. |

Create any `.ini` file there, e.g. `custom.ini`, with the directives you
need:

```ini
memory_limit = 512M
upload_max_filesize = 64M
post_max_size = 64M
max_execution_time = 120
```

PHP reads the per-version directory **after** the shared one, so it wins
where both set the same directive. Keep settings that belong to one version
there, so a future upgrade doesn't inherit a setting that no longer
applies.

The web server and the `php` command both read these files, so a setting
applies to your site and your scripts alike.

:::note[`.user.ini` files are disabled]
Per-directory `.user.ini` files in a website's document root are disabled
globally (`user_ini.filename` is empty), because PHP-FPM reads them without
checking who owns the file. Put custom PHP directives in `~/.config/php/` or
`~/.config/php83/` instead. Code-execution INI hooks (`auto_append_file`,
`output_handler`, `zlib.output_handler`, `mail.force_extra_parameters`,
`unserialize_callback_func`, and `assert.callback`) are also locked off; to
run a custom prepend or `register_shutdown_function()` hook, put it in
`~/.config/php/prepend.php`.
:::

:::note
Some values are already set for you: temporary files and uploads point at
directories in your home directory, and `session.save_path` defaults to
`~/.local/state/sessions`.
:::

## Extensions and phpinfo

Each PHP version's detail page under
[Runtimes & Tools](runtimes-and-tools.md) lists its **loaded extensions**
and has a **Show phpinfo()** button.

That output is the definitive answer to "is this extension on?" and "what's
the effective value of this setting?", more reliable than working out which
`.ini` file must have won.

The page runs PHP the way your sites run it: as your web user, with your
`.ini` files from `~/.config/php/` and `~/.config/php83/`, so it shows the
exact settings your sites get.

:::tip[If a setting you wrote doesn't appear]
The usual causes:

- the file name doesn't end in `.ini`
- the file is in a per-version directory for a version the site doesn't
  run
:::

## Packages, and commands as the web user

Install a PHP library per project with Composer:

```bash
composer require <vendor>/<package>
```

:::caution[A command that writes files the website also writes]
Run it, e.g. a CMS upgrade or a cache rebuild, as the web user with
`wsudo`. Otherwise you own the new files and the site can no longer
overwrite them. [Direct sites](../web-hosting/direct.md) gives the
reasoning.
:::

WP-CLI is already installed, for WordPress.

PHP errors and warnings go to the website's error log, under
[Logs](../insights/logs.md).
