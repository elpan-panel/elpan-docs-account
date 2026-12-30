---
title: Database limits
description: The connection and statement time limits of each MariaDB and PostgreSQL database, what the errors max_user_connections, max_statement_time exceeded, too many connections for role and statement timeout mean, what to do about them, and the Running Statements tab.
sidebar:
  order: 2
---

Each MariaDB and PostgreSQL database has two limits, set by your provider,
so that one site's stuck queries can't take the database server from
everyone else on it, your own other sites included. The database's page
shows them under **Limits**:

- **Connections**: how many connections may be open to the database at
  once, from your applications, your tools and the panel together.
- **Statement Time**: how long one statement may run before the server
  stops it.

Each database counts on its own: two databases have a limit each. Only your
provider can change them, for one database or for the whole server; ask
when an application needs more. A Valkey store has neither.

## When you reach one

| Error | Engine | Limit |
| --- | --- | --- |
| `User 'tambora_shop' has exceeded the 'max_user_connections' resource (current value: 40)` | MariaDB | **Connections** |
| `too many connections for role "tambora_shop"` | PostgreSQL | **Connections** |
| `Query execution was interrupted (max_statement_time exceeded)` | MariaDB | **Statement Time** |
| `canceling statement due to statement timeout` | PostgreSQL | **Statement Time** |

:::note[Not your limit]
`Too many connections` (MariaDB) or `remaining connection slots are
reserved` (PostgreSQL), without your database's name, means the whole
database server is full, not your database. Ask your provider.
:::

### Too many connections

Every connection your database allows is open. It's rarely more visitors
than usual. More often requests are waiting behind one slow query or a
lock, each keeping its connection, while visitors retry and open more.
Look at [**Running Statements**](#running-statements) first: one old
statement with many others waiting behind it is the cause, and ending it
frees the rest.

Then keep your applications' connections down:

- **Close a connection when the work is done**, and reuse one within a
  request instead of opening one per query.
- **Persistent connections** (PDO's `ATTR_PERSISTENT`, mysqli's `p:` host
  prefix) keep one connection open for each PHP worker, busy or not. With
  more workers than the limit, the others fail. Turn them off, or keep the
  workers below the limit.
- **A connection pool** (an app server, a queue worker) should have a
  maximum below the limit, leaving room for your other applications.

**Restore Database** connects as your database's user too, and fails with
the same error while your applications hold every connection. **Download
Dump** and the backups don't. If your traffic does need more connections,
ask your provider.

### Statement time

The server stopped a statement that ran longer than the limit. In a website
that's nearly always a query that needs an index, or one waiting for a lock
another query holds; `EXPLAIN` shows how the server runs it.

Work you start yourself and that takes long on purpose, an import, a
migration or a report from the **Shell** or a cron job, can lift the limit
for its own session, until the session ends:

```sql
SET SESSION max_statement_time = 0;   -- MariaDB
SET statement_timeout = 0;            -- PostgreSQL
```

A web application's installer or upgrade runs with the limit. If its
migration is stopped, ask your provider to raise the **Statement Time** of
that database while you upgrade.

:::caution[A stopped statement on MyISAM stays half done]
On an InnoDB or PostgreSQL table a stopped statement is undone. On a
MyISAM table, the rows it had already changed stay changed.
[Convert the table](myisam-tables.md) to InnoDB.
:::

## Running Statements

The database's **Running Statements** tab lists its sessions that are
running a statement now, and those idle inside an open transaction: they
still hold the transaction's locks, so other statements may be waiting for
them. A session that is idle outside a transaction isn't listed.

The panel doesn't kill a session for you, but you can end one of your own
from the **Shell**, phpMyAdmin or Adminer, by its **Session**:

```sql
KILL 4711;                         -- MariaDB
SELECT pg_terminate_backend(4711); -- PostgreSQL
```

That needs a free connection. When every connection is taken, ask your
provider, who can end it from their side.

:::danger[SLEEP() you didn't write]
A statement with `SLEEP(…)` or `pg_sleep(…)` that your application never
sends is an attacker testing your site for SQL injection, often through a
search or a form field. End it, then fix the query that let it in: pass
values as parameters (prepared statements), never pasted into the SQL.
:::

The [AI assistant](../ai/ai-assistant.md) and the [API](../integrations/api.md)
can read the same list (`database_statement_list`, with
`database:readonly`).
