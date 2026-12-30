---
title: Email Traffic Log
description: The delivery record of every message, and the mailbox access log. The evidence for what mail moved and who signed in.
sidebar:
  order: 8
---

When somebody asks "what happened to my message?", the panel can usually
answer: it keeps a structured record of every delivery it handles.

Two pages hold the evidence:

| Page | Answers |
| --- | --- |
| **Email Traffic Log** | What mail moved. |
| **Email Access Log** | Who signed in to a mailbox. |

## Delivery records

Every message the mail service touches becomes a record, not only a line
in a log file. **Email Traffic Log** lists them for your whole account;
each address's page has a **Traffic Log** tab with its own.

Each record has a type, e.g. **Incoming email** or **Local forwarding**,
and the **Type** filter separates them.

One address's traffic is what that address sent and received; for
a mailing list, the posts that arrived, the copies sent to members, and
its administrative mail.

You can also filter by date range, sender, and IP address (one address or
a CIDR network), or look up a message directly by the identifier in its
headers. [Trace a single message](./tracing-a-message.md) explains how to
read the identifier out of a mailbox.

:::note[This log holds mail the server *sent*]
A program on your server can try to send mail with a direct call to
`sendmail`. If the server refuses it before anything goes out, there's no
delivery to record here; the attempt appears on
[Sendmail Failures](./sendmail-failures.md) instead.
:::

A record's detail view holds what a support conversation needs:

- the sender, recipients, subject, size, and times;
- the full headers;
- **every hop the message made**, in order;
- the **delivery attempts**: each try at each recipient, its result, and
  whether the connection to the receiving server was encrypted;
- the **authentication results**: SPF, DKIM, DMARC, and the relayed ARC
  results; and
- the spam score, for incoming mail.

:::tip
"You never got my message" from a sender and "authentication failed" from
a receiver are both answered by the record.
[Sender verification](sender-verification.md) explains how to read the
results.
:::

The encryption shown with a delivery attempt answers "was this message
protected on its way to the recipient's server?". Most mail is
**Encrypted (TLS)**. **Encrypted, certificate verified** means the
receiving server also proved its identity, which the server checks when
the recipient's domain asks senders to, as your own domains do with
[MTA-STS](sender-verification.md#mta-sts). **Not encrypted** means the
receiving server didn't accept an encrypted connection; that is its
setting, not yours. Nothing is shown for a message that stayed on this
server, for an attempt that reached no server, and for attempts from
before the server recorded encryption.

### Senders whose server tags their address

Some mail servers sign the sender address of each message they send with a
tag in front of it, such as `prvs=0123a4b5c6=dewi@karimata-freight.test`
(BATV). When a bounce comes back, the tag lets that server tell a bounce of
its own mail from one provoked by a forgery. The tag changes with every
message and every day.

The log records such mail under the address without the tag,
`dewi@karimata-freight.test`. A search for that address finds all of the
sender's mail, tagged or not, and a search for a tagged address finds the
same messages, whatever their tag. A message's detail view also shows the
tagged address exactly as it arrived, which is what the sender's server and
its logs know the message by.

## The access log

**Email Access Log** answers a different question: not what mail moved,
but *who connected to a mailbox*. It exists for the whole account and, on
the **Access Log** tab, for each domain user.

Connections are grouped so the log stays readable: one row per network,
protocol, and credential, with nearby addresses in one group. A row shows
the country, the first and last time, and a count of sign-ins.

An AI app [connected to the mailbox](../ai/connect-a-mailbox.md) appears
under its own name with the protocol **MCP**, for its mail, calendars and
contacts alike. Its row is marked **Rate limited** when the mailbox's
[limits](../ai/connect-a-mailbox.md#limits) refused it a call or a message,
with when it last happened.

:::tip[The credential column is the most useful part]
It names *which app password* or *which application* the person used.

Look for a row you don't recognize: an unexpected country, a protocol the
user never uses, an app password that should have been removed. That's a
reason to revoke the credential on the user's
[Authentication tab](../domain-users/managing-domain-users.md), and one of
the signs that a [lockdown](../domain-users/managing-domain-users.md) is
needed.
:::

:::note[Two limits]
- **Webmail doesn't appear here.** It connects from the server itself; a
  browser sign-in appears in the user's **Sessions** list instead.
- Entries are deleted after about six months.
:::
