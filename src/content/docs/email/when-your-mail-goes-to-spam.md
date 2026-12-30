---
title: When your mail goes to spam
description: What to check when mail you send lands in the recipient's spam folder or doesn't arrive, in the order that finds the cause fastest.
sidebar:
  order: 8.5
---

The receiving server decides where your message goes. You can't overrule
it, but you can find out why it decided, and most causes can be fixed.

:::note
For mail that *you* receive, see [Spam filter](spam-filter.md).
:::

## 1. Did the message leave?

Look for it in the [Email Traffic Log](email-traffic-log.md) by date and
recipient. The **delivery attempts** in its record say what the receiving
server answered.

| You find | What it means |
| --- | --- |
| The receiving server accepted the message | It arrived. If the recipient can't see it, it's in their spam folder or a filter moved it. Continue with step 2. |
| The receiving server refused it | The answer usually says why. If it names your server's address or a block list, send it to your hosting provider: only they can fix that. |
| Nothing, and a website or a script sent it | See [Sendmail Failures](sendmail-failures.md). |
| Nothing, and the address shows **Quarantined** | See [Outgoing Quarantine](outgoing-quarantine.md). |

## 2. Does your domain prove the message is yours?

The panel signs your mail and publishes the records that prove it's yours.
Two things can break that:

- **Your DNS is at another provider.** Then you copied the records by hand.
  Compare every mail record on **DNS Records** with what that provider has.
- **Another service sends as your domain**, e.g. a newsletter tool or an
  accounting program. Authorize it: see
  [Let another service send as your domain](sender-verification.md#let-another-service-send-as-your-domain).

To see what the recipient's server decided, ask them for the full headers of
the message ([where to find them](tracing-a-message.md#read-the-headers-in-a-mail-client)).
Look for `spf=pass`, `dkim=pass`, and `dmarc=pass`.

## 3. Everything passes, and it still goes to spam

Then the receiver doesn't trust the sender or the message yet:

- **A new domain has no reputation.** Receivers are careful with a domain
  that has never sent mail. Ask the people you write to first to mark the
  message as not spam, and to answer it. Send small amounts at the start.
- **Many people didn't ask for your mail.** Every "report spam" click counts
  against your domain. Write only to people who agreed, and make it easy for them
  to stop your mail. A [mailing list](mailing-lists.md) handles unsubscribing.
- **The message looks like spam.** One large picture with no text, shortened
  links, and attachments such as `.zip` files all count against it.
- **A stolen password sent spam as you.** Look for mail you don't recognize
  in the traffic log. If you find some,
  [lock the user down](../domain-users/managing-domain-users.md#lockdown).
