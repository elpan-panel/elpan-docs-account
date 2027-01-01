---
title: Backups
description: "How assets and snapshots work, what's backed up and what isn't, how to get an older version of one file back, and the difference between restoring in place and downloading a snapshot."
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

:::note[Not every day]
By default the home directory and each mailbox are copied every three days,
and each database once a week. Work from after the last snapshot isn't in
it. **Next Earliest Backup** on the asset's page says when the next one is
due.
:::

:::tip[One file, not everything?]
If you deleted it, look in the [trash](file-manager.md#the-trash) of the file
manager first. If it was changed or overwritten, get
[an older version](#get-an-older-version-of-a-file-back) from the backups.
:::

:::note[The policy is fixed]
Each asset's page shows its schedule, retention rules (how many daily,
weekly, and monthly snapshots are kept), and exclusion list. None of them
can be edited.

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
was deleted and is no longer in the trash either, create an empty one with the
same name in the same folder, and ask for the history of that.

- **The newest version can be days old.** The history has what was there when a
  backup was made, not every change you saved. Before you edit something
  important, [back up now](#back-up-now).
- **A file with a new name starts a new history.** To see the older one, give
  the file its old name or put it back in its old folder for a moment.
- **A setting in a file can belong to data that has changed since.** An older
  configuration file of a website may name a database or a password that no
  longer exists. Compare before you replace it.

A database has no history of this kind, nor does a mailbox: restore those from
a snapshot.

## Restore

| | Restore in place | Download the snapshot |
| --- | --- | --- |
| **What it does** | Restores the whole asset (the home directory, the database, or the mailbox) from the snapshot. For the home directory, that is every website in your account, not one. | Gives you a compressed archive to take what you need from. |
| **Anything made after the snapshot** | For a database: removed, e.g. the orders taken since. For a home directory or mailbox: kept. Only if you tick **Remove files created after this snapshot (clean restore)** is it removed. | Unchanged. |
| **Right for** | Real damage: a failed upgrade, a compromise, a large deletion. | One site or folder you need back, and a copy of important state kept away from the server. |

:::danger[A restore is in place and overwrites current data]
The confirmation step asks you to accept that. Tick **Remove files created after this snapshot (clean restore)** when you recover from an attack: then the files an attacker added after the snapshot are deleted too. What the backups leave out isn't touched, and an attacker can hide files there: afterwards, empty the `cache` and `tmp` directories of your sites, and look for files that don't belong, such as `.php` files in a `logs` directory. For one site you need back, download the snapshot instead; for one file, [get an older version](#get-an-older-version-of-a-file-back).
:::

A restore runs in the background and streams its progress live. Leaving the page does not interrupt it; returning to the asset's page shows the running task or its outcome. While a database is restored, applications can't sign in to it.

The restore of a PostgreSQL database can finish with a warning that some statements failed. The rest is restored, so check the application that uses the database. If something is missing, download the snapshot and look for it there, or restore an older one.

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
