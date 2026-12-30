---
title: When your account is held
description: What a hold is, when the tool that moves your account sets one, what stops while it lasts and what keeps working, what you see in the panel and in your mail, how it ends by itself, and how to release it.
sidebar:
  order: 8
---

A *hold* keeps your account still for the last copy of a
[move](move-your-account.md): nothing runs as the account and nobody signs
in to it, so its files don't change while they're copied. The tool you
approved with **Give everything in this account** sets it at the switch,
or during an `export --still`. Only a tool you approved can hold your
account.

A hold isn't a suspension. Mail and websites follow the state of your
domains, not the hold, and a suspended account that is held stays
suspended when the hold ends.

## What stops

| What | While the account is held |
| --- | --- |
| Containers, stacks, app servers and your own services | Stopped. |
| Scheduled tasks | Your crontab is put aside; no job runs. |
| PHP and every other process of the account | Ended. |
| SSH and SFTP | Refused: "This account is held while it moves: only its transfer access signs in." |
| FTP and SFTP with a [share](../files/shares.md)'s login | Refused, as for an unknown user. |
| [Terminal](../system/terminal.md), [File Manager](../files/file-manager.md) | Refused. |
| The panel | Read-only: you see everything, and every change is refused. |
| The [REST API](../integrations/api.md) | Reads work; a change is refused with `403` and the code `account-held`. |

The tool's own access is the exception: its temporary SSH key still signs
in, and it copies what it needs. Signing in to the panel, the AI chat and
approving a tool keep working, but nothing the AI does changes the account.

Your mailboxes aren't stopped by the hold. During a switch, the domains
being moved are [unavailable](move-a-domain.md#during-the-switch)
anyway.

## What you see

Every page of the panel shows a notice that the account is held, by which
application, and until when, with **Release the hold**. Your
[System Mailbox](../email/system-mailbox.md) gets a message when the hold
begins and another when it ends, saying who ended it: you, the tool, the
end of its lease, or your provider.

## How it ends

**During a move**, a hold has a *lease*, which the tool renews while it
works. If the tool stops, the lease runs out within half an hour, and the
account is released by itself. The tool releases it at the end of an
`export --still`, and `account abort` releases it before a switch hands the
domains over.

**After a move**, the giving account stays held with no lease, until you
release it. Its domains are then inactive copies: the receiving account has
them. The notice says so: release the hold to use the account again, or ask
your provider to close it.

To release it, select **Release the hold** on the notice, or run
`elpan-migrate account release`. What was running starts again within a
minute, your crontab is back, and signing in works again. Your provider
can release it too.

:::caution[Releasing the old account after a move]
Released, the old account runs its scheduled tasks, containers and app
servers again, beside the same ones in the receiving account. Release it
only if you mean to use it, or to remove its files yourself; otherwise ask
your provider to close it.
:::

:::note[Release only when no move is running]
While a switch runs, releasing the account lets its files change during the
last copy. Release a hold under a lease only when the tool has stopped and
you don't want to wait for the lease to run out.
:::
