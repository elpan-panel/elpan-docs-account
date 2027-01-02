---
title: Backups
description: "How assets and snapshots work, what's backed up and what isn't, how to get one file, a mail folder or a second copy of a database back, and the difference between restoring in place and downloading a snapshot."
sidebar:
  order: 5
---

Backups are organized around **assets**, things worth protecting on their
own. Your account has:

- one asset for the **home directory**, with your website files and
  application data
- one asset per **database**
- one asset per **domain user**

Each asset is snapshotted automatically on its own schedule. A
**snapshot** is a complete copy from one point in time, which you can
restore or download. Backups are incremental and deduplicated: each one uploads
only what changed, and you can still restore any of them by itself.

:::note[Databases and mailboxes: not every day]
Usually the home directory is copied every day, each mailbox every three days,
and each database once a week; your hosting provider may have set another
schedule. Work from after the last snapshot isn't in it, and a website's
database is often older than its files. **Next Earliest Backup** on the
asset's page says when the next one is due.
:::

:::tip[One file or folder, not everything?]
If you deleted it, look in the [trash](file-manager.md#the-trash) of the file
manager first. If one file was changed or overwritten, get
[an older version](#get-an-older-version-of-a-file-back) from the backups. For
more than one, [restore files and folders](#restore-files-and-folders). For
deleted mail, [restore mail folders](#restore-mail-folders); for a few rows or
tables, [restore the database into a new one](#restore-a-database-into-a-new-one).
:::

:::note[The policy is fixed]
Each asset's page shows its schedule, retention rules (how many daily,
weekly, and monthly snapshots are kept), and exclusion list. None of them
can be edited.

The rules count snapshots, not days: 7 daily snapshots of a home directory
copied every day are the last week, and 7 of a mailbox copied every three days
the last three weeks. The weekly and monthly ones go further back, with one
snapshot for each week or month.

The system's job is to make backups happen without anyone having to
remember them. Yours is only the recovery.
:::

## Back up now

Before a risky change, such as an upgrade or a migration, select **Back up
now** on the asset's page. A website usually needs two: the home directory
for its files, and its database.

The backup waits for its turn on the server, so wait until the page says it
succeeded before you start. An asset has one backup or restore waiting or
running at a time, and your account can start 10 backups a day. Scheduled
backups don't count.

To do it from a script or a deployment, use `POST
/api/v1/backup-assets/{id}/backups` in the
[API](../integrations/api.md), or the MCP tool
`backup-asset_backup`, with the `backup:readwrite` scope.

## What the system leaves out

A snapshot of the home directory deliberately skips what's temporary:
caches, temporary files, logs, and the trash. It goes by the name: a
directory called `cache`, `tmp` or `logs` is left out wherever it is, so
don't keep anything in one that you can't lose. A snapshot of a mailbox
leaves out its Spam and Trash folders. **Excludes** on the asset's page has
the full list.

A restore, a clean one too, leaves all of these as they are.

:::caution[A database in a container]
Its files are copied while it runs, so the copy may not be usable. Export
such a database with its own tool, e.g. `pg_dump`, into your home directory
from a [scheduled job](../system/task-scheduler.md), or use one of the
panel's [databases](../development/databases.md), which are exported
properly.
:::

## Get an older version of a file back

In the file manager, right-click the file and select **History from Backup**.
You get the versions that the backups hold, to look at, compare with the file
as it is now, download, or restore.

If you aren't sure which version you want, restore a copy beside the file. If
you replace the file, the present one goes to the
[trash](file-manager.md#the-trash), so you can change your mind. When the file
was deleted and is no longer in the trash either, look for it
[in a snapshot of its folder](#restore-files-and-folders).

- **The newest version can be days old.** The history has what was there when a
  backup was made, not every change you saved. Before you edit something
  important, [back up now](#back-up-now).
- **A file with a new name starts a new history.** To see the older one, give
  the file its old name or put it back in its old folder for a moment.
- **A setting in a file can belong to data that has changed since.** An older
  configuration file of a website may name a database or a password that no
  longer exists. Compare before you replace it.

A database has no history of this kind, nor does a mailbox:
[restore its folders](#restore-mail-folders), or
[the database into a new one](#restore-a-database-into-a-new-one).

## Restore files and folders

In the file manager, right-click a folder and select **Restore from Backup**, or
right-click the empty space for the folder you are in. You see that folder as
the newest snapshot has it, and choose what to restore. The snapshots on the
asset's page lead to the same view, for an older day.

What the folder no longer has is marked, so for files that went missing, show
only those. A folder that is gone itself is in the folder above it.

Restore into a new folder unless you are sure. You then have the old files and
the present ones side by side, compare them, and move over what you need. The
new folder takes space in your account until you delete it.

- **Back where it was, a file is replaced, not put in the trash.** You see
  first what is there now, and have to agree. What a folder has gained since the
  snapshot stays in it, so this doesn't clean a site that was broken into: use a
  clean restore for that.
- **The files of a website are half of it.** Its database stays as it is today.
  An older copy of an application may not work with a newer database, so restore
  both from about the same day, or only the files you know, e.g. uploads.
- **The data of a git server, a Matrix server and containers doesn't go back in
  place.** These programs keep several files in step with each other. Restore it
  into a new folder, and take what you need from there.
- **Not everything may come back.** The result lists each file and folder you
  chose, and says what is missing and why. Where it says so, restore that part
  again before you rely on it.

## Restore mail folders

Open the mailbox under **Backups** and select **Browse** beside a snapshot. You
see its mail folders with how many messages each had, and choose the ones to
restore.

- **No message is lost, wherever you restore to.** Into the folder it was in,
  only the messages that are missing are put back. What is there stays as it is,
  and new mail can arrive meanwhile. Into a new folder, you get all that the
  snapshot has, next to the present mailbox.
- **A message that was moved comes back a second time.** If the user has sorted
  the mail since the snapshot, restore into a new folder and move over what is
  missing.
- **The Trash and Spam folders are not in a snapshot.** A message that was
  deleted is in the snapshots of the time when it was still in its folder.
- **Labels are not restored.** Read, answered and flagged are.
- **The space counts for the mailbox and your account.** Delete the new folder
  when you have what you need.

The user sees a new folder in webmail and in most mail programs within moments.
Some show it only after their list of folders is read again.

## Restore a database into a new one

On the page of a database under **Backups**, select **Restore into New Database**
beside a snapshot. The present database is not touched and your website goes on,
so this is the way to look at older data, or to take a few rows or a table from
it.

The new database has a user and a password of its own. Open it in
[phpMyAdmin or Adminer](../development/databases.md), copy what you need, and
delete it afterwards: it takes space, and is backed up like the others.

To move a website to it, change the database's name, user and password in the
website's configuration. Check these first, because they don't follow by
themselves:

- **A stored procedure, function or trigger that names the old database** in its
  text still does, and fails when it runs.
- **MariaDB's scheduled events run in both databases** once the restore is
  done. Drop them in the one that shouldn't do the work, e.g. send mail.
- **PostgreSQL's row-level policies that name the old user** don't apply to the
  new one.
- **Settings you made with `ALTER DATABASE`** are not in a backup. Make them
  again.

A restore that fails leaves no database behind. When only some statements failed,
the new database is there, and the result lists the first of the errors: read
them before you rely on it.

To go back to an older day with the same name and password, restore
[everything](#restore-everything) instead.

## Restore everything

| | Restore in place | Download the snapshot |
| --- | --- | --- |
| **What it does** | Restores the whole asset (the home directory, the database, or the mailbox) from the snapshot. For the home directory, that is every website in your account, not one. | Gives you a compressed archive to take what you need from. |
| **Anything made after the snapshot** | For a database: removed, e.g. the orders taken since. For a home directory or mailbox: kept. Only if you tick **Remove files created after this snapshot (clean restore)** is it removed. | Unchanged. |
| **Right for** | Real damage: a failed upgrade, a compromise, a large deletion. | A copy of important state kept away from the server, or looking through it on your own computer. |

:::danger[A restore is in place and overwrites current data]
The confirmation step asks you to accept that. Tick **Remove files created after this snapshot (clean restore)** when you recover from an attack: then the files an attacker added after the snapshot are deleted too. What the backups leave out isn't touched, and an attacker can hide files there: afterwards, empty the `cache` and `tmp` directories of your sites, and look for files that don't belong, such as `.php` files in a `logs` directory. For one site or folder, [restore only that](#restore-files-and-folders); for one file, [get an older version](#get-an-older-version-of-a-file-back).
:::

A restore runs in the background and streams its progress live. Leaving the page does not interrupt it; returning to the asset's page shows the running task or its outcome. While a database is restored, applications can't sign in to it.

The restore of a PostgreSQL database can finish with a warning that some statements failed. The rest is restored, so check the application that uses the database. If something is missing, download the snapshot and look for it there, or restore an older one.

## From the API, an AI tool or the Assistant

The [API](../integrations/api.md) and the [MCP server](../ai/mcp-server.md) look
into snapshots and restore files, mail folders and databases too: first a
preview, then the restore of that preview. They don't restore a whole asset.

The scopes are `snapshot:readonly`, which shows names and makes previews, and
`snapshot:readwrite`, which restores. `all:readwrite` has neither: a key or a
connection needs them by name.

The AI Assistant can find a file in your backups and propose its restore.
Nothing is restored until you approve. The card says what would be replaced, and
you are asked each time, also in a chat where you let it apply changes without
asking.

## Read an asset's page

Each asset shows its backup interval, retention policy, **Last Run**, and
**Next Earliest Backup**, plus the list of snapshots with their sizes,
durations and expiry. A snapshot marked as expired can still be restored,
but it can disappear at any time.

Two habits are worth having:

- **Check Last Run from time to time** on anything important, so you find
  a failing backup *before* you need it.
- **Download what you want to keep before deleting something.** When you
  delete a database or a domain user, it's no longer backed up, and its
  existing snapshots stay only until they expire.
