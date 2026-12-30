---
title: Databases
description: Create MariaDB, PostgreSQL, and Valkey databases, connect to them by their hostname, open them in phpMyAdmin or Adminer without a password, dump and restore them, manage PostgreSQL extensions, upgrade them to a newer version, and use the temporary key-value store for caches, sessions, and queues.
sidebar:
  order: 1
---

**Databases** manages the MariaDB and PostgreSQL databases and the Valkey
key-value stores for your applications.

Creating one provisions three things at once, on the server you choose:

- the store itself
- a user with the same name
- full read and write access between the two

There's no separate "database users" page to fill in afterwards.

:::note[Valkey is a different kind of store]
Most of this page is about MariaDB and PostgreSQL, where you keep permanent
data. Valkey is an in-memory cache whose data is temporary by design, so it
has its own section, [Key-value store (Valkey)](#key-value-store-valkey),
without the parts that only apply to a SQL database: dumps, restores,
extensions, and scheduled backups.
:::

:::note[SQLite isn't managed here]
A SQLite database is one file with no server and no credentials, so there's
nothing to provision. You open one from the file manager, which still gives
you a browser tool for it. See [SQLite databases](sqlite.md).
:::

Two properties shape everything else here:

- **A database isn't reachable from the Internet.** Your applications reach
  it over the server's internal network; you reach it through the built-in
  browser tools or an SSH tunnel.
- **The panel keeps the credentials.** The database's page shows the
  password whenever you need it, and the browser tools sign you in
  automatically. You never type it.

## Create a database

The form asks for a **Database Server** and a **Database Name**.
**Password** and **Note** are optional.

:::note[Your provider decides which servers you see]
The panel supports MariaDB, PostgreSQL, and Valkey; your provider decides
which engines and versions the server runs, and the same form creates all
of them. The **Database Server** list offers the newest version of each
engine, and your provider may offer an older one beside it, e.g. MariaDB 12
next to 13 or PostgreSQL 18 next to 19, marked **Older version**. Pick the
newest unless your application needs the other: a database made on an older
version would only have to be [upgraded](upgrade-a-database.md) later. If the engine or version
you need isn't offered, ask your provider; it's not a limit of the panel.
:::

**Naming rules:**

- Lowercase letters, digits, and underscores.
- At most 20 characters.
- The panel prefixes your account username. If your account is `tambora` and
  you name the database `shop`, the real database name is `tambora_shop`, and
  so is the username.

:::caution[A database name can be publicly visible]
Names show up in error messages, connection strings, and process lists.
Choose one that doesn't tell a reader what the database belongs to.
:::

**Password rules:**

- Leave the field empty and the panel generates a strong password.
- If you set your own, use only letters and numbers. That way it never
  needs quoting in a shell command, a connection URL, or a configuration
  file.
- You can change it later from the database's **Edit** page, with
  immediate effect.

The character encoding of a SQL database is fixed to a modern default,
`utf8mb4` on MariaDB and `UTF8` on PostgreSQL, and isn't a choice in the
form. Valkey stores raw bytes and has no encoding setting.

## Connect from your application

The database's page shows the full **Connection Parameters**: hostname,
port, database name, username, and password, each one copyable, and
configuration to paste into the common environments: a command-line
client, PHP with PDO, Laravel, Symfony, Drupal, WordPress, Python, Node.js,
Java, Go, and Ruby.

The hostname looks like `tambora_shop.db.internal` and resolves only inside
the server, by design. Your [app servers](../web-hosting/app-servers.md),
[containers](../containers/index.mdx), websites, and
[cron jobs](../system/task-scheduler.md) can use it; nobody outside can.

:::caution[Always connect to the hostname]
The database's server has an address and a name of its own, e.g.
`10.91.3.102` or `postgres-18.db.internal`. Don't put either in a
configuration. The hostname is the database's: it follows the database
when it's [upgraded](upgrade-a-database.md) to a newer version, which runs
on another address. An application configured with the server's address
keeps connecting to the old one, and loses its database.
:::

:::note[Each database has limits]
Your provider sets how many connections may be open to a database at once
and how long one statement may run, and its page shows both under
**Limits**. See [Database limits](database-limits.md) for the errors you
get at either and what to do about them.
:::

## Connect from your own machine

Since the database isn't public, a desktop tool such as DBeaver, TablePlus,
or DataGrip connects through an **SSH tunnel**. The database's page lists
the exact SSH parameters and a ready-made command:

```bash
ssh -p PORT -L 3306:tambora_shop.db.internal:3306 tambora@srv1.kerinci-data.test
```

:::caution[Copy the command from the page rather than retyping it]
The SSH port isn't necessarily 22, and the command on the page already has
the right one. The same goes for the connection strings, for a tool that
asks for a port in its own dialog.
:::

While the tunnel is open, your tool connects to `127.0.0.1` with the usual
credentials. The tunnel forwards to the database's hostname, which the
server resolves when the tunnel connects, so the same command keeps
working after an upgrade. See [SSH](../system/ssh.md) for SSH access in
general.

:::tip[For quick work, skip the tunnel]
- **Shell** opens a browser terminal with the right client, `mariadb` or
  `psql`, already running and signed in to this database.
- **phpMyAdmin** (MariaDB) and **Adminer** (MariaDB, PostgreSQL, and
  Valkey) open in a new tab, already signed in through a short-lived,
  single-use ticket the panel creates for your session, so the password
  never appears in the URL or your browser.
:::

## Dumps and restores

Dumps, restores, and scheduled backups apply only to MariaDB and
PostgreSQL. Valkey holds temporary data and isn't backed up. See
[Key-value store (Valkey)](#key-value-store-valkey).

**Download Dump** exports the database as a SQL file. You choose:

- what to include: **Schema and Data**, **Schema Only**, or **Data Only**
- a compression format: none, Gzip, Bzip2, XZ, or Zstd

The dump streams straight to your browser, so a large database needs no
temporary space on the server. It includes the database's views, triggers,
procedures and functions, and MariaDB's events. After a restore they belong
to your database's user, whoever made them before.

**Restore Database** uploads and imports a `.sql` dump, plain or
compressed, up to 2 GB. Once the file is uploaded, the restore runs in the
background: you can close the page and come back to it from the database's
page. A database has one restore at a time.

:::caution[A restore doesn't empty the database first]
It imports into the database as it is. Restoring over live data is safest
when the dump carries its own `DROP TABLE` and `CREATE TABLE` statements,
as a MariaDB dump from **Download Dump** does. A PostgreSQL dump has no
`DROP TABLE`: restore it into an empty database.

A restore that fails can leave a part of the dump in the database. Fix the
cause and restore again.
:::

A statement in the dump can fail, e.g. because it creates a table that
already exists or an extension your database's user may not create. MariaDB
stops there, and the restore fails. PostgreSQL goes on with the rest, and
the restore ends as **Restored with errors**, with the number of errors and
the first of them. Read those before you use the database: an error about
something that already existed may be harmless, but one about a table that
wasn't created means its data is missing too.

Manual dumps aren't the only protection: scheduled
[backups](../files/backups.md) cover every database. The database's page
shows its backup schedule and last run.

## MyISAM tables

A MariaDB database with tables on the older MyISAM engine lists them on its
page, with **Convert to InnoDB**. See [MyISAM tables](myisam-tables.md).

## PostgreSQL extensions

A PostgreSQL database's page lists its installed extensions. You can add
more from the set your provider approved for self-service; a few are
mandatory and can't be removed.

:::note
If the extension you need isn't offered, ask your provider to approve it.
The list is a per-server policy, not a technical limit.

MariaDB has no equivalent, so this section only appears on a PostgreSQL
database.
:::

## Key-value store (Valkey)

**Valkey** is an in-memory key-value store, compatible with Redis at the
protocol level. There are no tables and no SQL; you set and get keys
(strings, hashes, lists, sets, sorted sets, and streams) with the protocol
every Redis client speaks.

Use it for what a relational database does badly: session storage, page
and object caches, job queues, rate-limit counters, publish and subscribe,
and locks.

### Temporary by design

:::danger[Your data isn't permanent, by design]
- The store **deletes a key that nothing reads or writes for 24 hours**.
- When it's full, it **removes the keys that have gone unused the
  longest** to make space.
- There are **no dumps, no restores, and no scheduled backups**. They
  don't apply to a cache.
:::

So treat every value as something that can disappear at any moment:

- Your application must keep working when a key is missing.
- Anything you can't lose, e.g. a payment, an invoice, or the only copy
  of a job, belongs in MariaDB or PostgreSQL.
- Give every key an explicit TTL. Don't depend on a key staying forever.

### Connect to the store

The connection parameters look like a SQL database's, and the same two
rules apply: the store is **not reachable from the Internet**, and the
**panel keeps the credentials**.

| Parameter | Notes |
| --- | --- |
| **Hostname** | `tambora_shop.db.internal`. Resolves only inside the server: your [app servers](../web-hosting/app-servers.md), [containers](../containers/index.mdx), websites, and [cron jobs](../system/task-scheduler.md) can reach it; nobody outside can. |
| **Username and password** | The credentials are an **ACL user**, so authentication takes *both* a username and a password, unlike a bare Redis server that takes a password alone. Many clients expect the pair, and the database's page shows exact examples. |
| **URL** | A `redis://username:password@hostname:port` string you can copy, for a tool or framework that takes one DSN. |

The page has copy-and-paste configuration for the common cases:
`valkey-cli`, PHP with phpredis and with Predis, Symfony (cache, sessions,
Messenger, and Lock), Laravel, and the WordPress Redis Object Cache plugin,
each filled in with this store's real credentials.

From your own machine, use an **SSH tunnel**, exactly as with a SQL
database:

```bash
ssh -p PORT -L 6379:tambora_shop.db.internal:6379 tambora@srv1.kerinci-data.test
```

While the tunnel is open, point any Redis or Valkey client at
`127.0.0.1:6379` with the same username and password.

For a quick look, **Shell** opens a browser terminal with `valkey-cli`
already running and signed in to this store.

### Look at keys in Adminer

**Adminer** opens the store already signed in, as for a SQL database.
There's no phpMyAdmin for a key-value store.

Here Adminer is a key browser and a command console, not a full editor:

- Your keys appear in one table named `data`, with three columns: **key**,
  **type**, and **value**.
- Only a **string** key shows a value. A hash, list, set, sorted set, or
  stream shows its type and an empty value.
- To read or change those types, use the **SQL command** box. It runs any
  Redis or Valkey command, e.g. `HGETALL`, `LRANGE`, `SMEMBERS`.
- There's no expiry column. Read it with `TTL yourkey`.
- The **DB** switcher at the bottom of the page moves between the 16
  numbered databases. The panel signs you in to database `0`.

:::caution[The command box runs everything, including `FLUSHALL`]
It has the same power over your store as `valkey-cli`, with no confirmation
step and no backup to restore from afterwards.
:::

### Live status

The page shows a **Live Status** panel with:

- whether the store is **Running** or **Idle**
- its memory limit and current use
- the number of connections and keys
- the time of its last activity

:::note[Idle is normal]
The backend stops itself after a few minutes without connections and
starts again, silently, when your application connects. An idle store
hasn't lost your keys.

If the store shows as **Unreachable**, it may be restarting, or your
provider turned it off for a while. Your data and credentials don't change.
:::

### Work inside the limits

Because keys expire and can be removed, a few framework integrations need
care. The database's page has the details; in short:

- **Caching** works well. Use a plain Redis cache pool and set an expiry
  on each entry. Symfony's tag-aware cache adapter refuses to run on a
  store that removes keys, so use the ordinary `cache.adapter.redis`.
- **Queues and locks** are fine for work you can lose or run again, not
  for work that must not be lost or run twice. If the store removes a lock
  key, two processes can hold the "same" lock; if a queue sits idle, the
  store can delete it. Route a critical message to a permanent transport
  instead.

## Upgrade to a newer version

When your provider installs a newer version of the database's engine, the
database's page offers it, e.g. **MariaDB 12.3 — MariaDB 13.0 is available
on this server**. The upgrade copies the database to the newer version and
switches to it, with its hostname, name, username and password unchanged;
the database is read-only while it's copied. See
[Upgrade a database](upgrade-a-database.md).

## Delete a database

Deleting a database drops the database and its user on the server, and
an old copy that an upgrade left. It isn't possible while the database is
being upgraded.

:::danger[You can't undo this from the panel]
For a SQL database, the data is recoverable only from a
[backup](../files/backups.md) or a dump you downloaded earlier. A Valkey
store has neither, so its keys are gone.
:::

There's no limit on the number of databases. What matters is storage, and
the Databases list shows each database's.
