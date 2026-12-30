---
title: MyISAM tables
description: "Why a MariaDB database's MyISAM tables are worth converting to InnoDB, what Convert to InnoDB does and when it isn't possible, and why a table can stay MyISAM."
sidebar:
  order: 3
---

MyISAM is MariaDB's older storage engine. Tables made by older
applications, or imported from old dumps, often still use it. When a
MariaDB database has MyISAM tables, its page lists them under **MyISAM
Tables**, with **Convert to InnoDB**. A database without any shows
nothing.

## Why convert

- **A write locks the whole table.** While one slow query reads a MyISAM
  table, the next write to it waits, and every read after that waits behind
  the write. A single slow query, or one an attacker made slow on purpose,
  can stall your whole site, and the waiting requests take up your
  database's [connections](database-limits.md). InnoDB locks only the rows
  a statement touches.
- **No transactions.** A statement that is stopped halfway, by the
  [statement time limit](database-limits.md#statement-time), by a killed
  session or by a crash, leaves the rows it had already changed. A crash
  can also leave the table needing repair. InnoDB undoes what it didn't
  finish.

## Convert

**Convert to InnoDB** converts every MyISAM table of the database, one at
a time, in the background. Each table is rewritten: it can still be read,
but writes to it wait until it's done, which for a large table takes
minutes. Pick a quiet time. The conversion runs without your statement
time limit.

It isn't possible while the database is being
[upgraded](upgrade-a-database.md), while it's read-only because it's being
moved, or while a conversion of it is already queued or running. If the
database starts an upgrade or a move while the tables are converted, the
remaining ones are left as they are; convert again afterwards.

An InnoDB table usually takes more space than the same MyISAM table, and
your databases count toward your account's
[storage](../getting-started/quotas-and-limits.md).

## A table that stays MyISAM

A table the server refuses to convert stays MyISAM, with the server's
reason beside it, and the other tables are converted. The usual reasons:

- **`Incorrect table definition; there can be only one auto column and it
  must be defined as a key`**: the table numbers its rows with an
  `AUTO_INCREMENT` column that isn't the first column of its key, which
  MyISAM uses to count within a group and InnoDB doesn't allow. Your
  application relies on that numbering, so leave the table as it is unless
  you change the application.
- **`Row size too large`**: the table has more wide columns than an InnoDB
  row holds. Changing some of them to `TEXT` or `BLOB` lets it convert.

An application that names `ENGINE=MyISAM` when it creates a table keeps
doing so, and the new table shows up in the list.
