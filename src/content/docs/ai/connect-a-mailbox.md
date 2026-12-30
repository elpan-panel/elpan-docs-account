---
title: Connect a mailbox to an AI app
description: Your domain users connect their mailbox, with its calendars and contacts, to Claude, ChatGPT, or any MCP client, at the address of your mail server. The three levels a user chooses, what an app can never do, its limits, disconnecting, and your settings on the Mail Server.
sidebar:
  order: 3.5
---

Your domain users can connect their own mailbox to Claude, ChatGPT, or any
other AI app that speaks the Model Context Protocol (MCP): search their
mail, summarize a thread, draft a reply, and, if you allow it, send it;
look up their appointments and contacts, find a free hour, and add an
event or a contact.
Each user connects their own mailbox, signs in as themselves, and chooses
what the app may do. There's nothing to set up: it's on for every mailbox
until you turn it off.

This is not the account's [MCP server](mcp-server.md). That one manages
your hosting and never reads a message; this one reads one mailbox, with
its calendars and contacts, and nothing else.

## Connecting

The mailbox's MCP server is on the mail server, where webmail is, by default
`https://mail.<domain>/mcp`, e.g. `https://mail.tambora-supply.test/mcp`.

The easy way is in webmail: **Settings** → **AI apps** has the address and
a way in for each common app, a button where the app has one and a command
or the steps where it doesn't.

Any other MCP client takes the address alone. There's no key or password
to paste: the first time the app connects, it opens the user's
[sign-in portal](../domain-users/the-sign-in-portal.md) in the browser. A
user who is still signed in to webmail sees only the consent screen, where
they choose a level and allow it.

:::tip[Claude Team and Enterprise]
In a Claude organization only an Owner can add a connector. The webmail
page has a link the user passes on to their Owner. The Owner adds the
address once for the mail server, and every member then connects and
signs in with their own mailbox.
:::

## The three levels

The consent screen offers three levels; each includes the one before it.

| Level | What the app can do |
| --- | --- |
| **Read** | Search the mailbox, read messages and whole conversations, list the folders, read attachments, and see the out-of-office auto-reply. Reading a message doesn't mark it read. Read the calendars and address books, and see when the user is busy. |
| **Read and organize** | Also write, change, and discard drafts, move messages between folders, mark them read, unread, or flagged, and move them to Trash or Spam. A draft is saved in the Drafts folder, where the user reviews and sends it from webmail or their mail app. Add and change events and contacts. |
| **Read, organize and send** | Also send new messages, replies, forwards, and drafts, from the mailbox's own addresses only, each with a copy in Sent. It can also turn the auto-reply on or off: an auto-reply answers whoever writes, so it counts as sending. |

**Read** is chosen at first. **Read, organize and send** is offered only
while you let AI apps send mail from that mail server, and is never chosen
for the user.

To change an app's level, the user disconnects it and connects it again.

### Attachments

An app sees every attachment's name, type, and size. It reads the content
of text files, attached messages, and PDFs (their text), up to 10 MB each.
Images, office documents, and archives aren't read.

### Calendars and contacts

They're the mailbox's own, the ones its users sync with their phone and
see in webmail, so an event the app adds shows up there too. An app
changes an event or a contact only if nobody changed it meanwhile; if
someone did, it reads it again first.

An app can add people to an event, but nobody is sent an invitation or an
update: the event only lists them. The user invites them from their
calendar app.

When a user's access to calendars and contacts is off
([Manage domain users](../domain-users/managing-domain-users.md#access-control-after-sign-in)), the app
can't reach them either, and mail still works.

### What an app can never do

Whatever level the user chose:

- **Delete mail for good.** Trash is as far as it goes; it can't empty
  Trash. (A draft it rewrites or sends replaces the old one, as in webmail.)
- **Delete an event or a contact.**
- **Send an invitation** to the people on an event.
- **Set up filters, redirects, or forwarding rules.** A rule would go on
  copying mail after the conversation ends.
- **Send to more than 10 recipients** in one message, To, Cc, and Bcc
  together.
- **Send from an address that isn't the mailbox's.**
- **Change the password, app passwords, or two-factor authentication.**
- **Load remote content.** HTML mail is read as text; images and links are
  never fetched.

Mail it sends goes out like mail from webmail, under the same sending
limits, and under the limits below.

:::caution[Mail is written by strangers]
Everything the app reads was written by whoever sent it, and a message
can contain instructions aimed at the AI. The app is told to treat mail as
data, and Claude and ChatGPT ask before they change or send anything
unless the user turned that off, but nothing else stands between a hostile
message and the mailbox. That's why sending is off until you allow
it. Users who only need answers about their mail should choose **Read**.
:::

## Limits

An AI app works fast, and a message it reads can try to set it to work for
someone else. So each mailbox has limits of its own, shared by every app
connected to it:

- **Tool calls.** Each search, read, or change is a call. A mailbox's apps
  can make 60 a minute unless the server's operator set another number,
  twice as many at once after a quiet spell, and at most 4 at the same
  time.
- **Recipients.** Mail sent by AI apps reaches at most 20 recipients an
  hour unless the operator set another number, all apps together. Every
  recipient of a message counts: a message to three people spends three.
  You can set a lower number for a Mail Server's mailboxes ([your
  switches](#your-switches)).

An app over a limit is told when it can try again, and most apps wait and
retry by themselves. A message refused for the hour isn't sent, and the app
says so; the user can send it from webmail.

The app's row in the [Email Access Log](../email/email-traffic-log.md#the-access-log)
is marked **Rate limited**, with when it last was: an app that keeps
reaching the limits is worth a look.

## Disconnecting

The user revokes an app under **Connected Apps** in their sign-in portal;
webmail's **AI apps** page links there. It takes effect at the app's next
request. Removing the connector in the AI app alone leaves the access
granted.

You can revoke it too, under **Connected Apps** on the user's panel page,
which also lists an app you connected while signed in as the user
([Manage domain users](../domain-users/managing-domain-users.md#what-you-can-see-and-revoke)).
A credential reset ends every connection of the user, as it ends their
other sign-ins.

## Your switches

Each **Mail Server** has three settings for its mailboxes, on its
**General** tab under **Services**:

| Setting | Default | |
| --- | --- | --- |
| **AI apps can read mailboxes** | On | Off: every AI app is refused on this mail server's mailboxes, their calendars and contacts included, and webmail's **AI apps** page goes away within a minute. |
| **AI apps can send mail** | Off | On: users can choose **Read, organize and send** when they connect. |
| **Recipients AI apps may send to an hour** | The server's limit, 20 unless the operator set another | Per mailbox, all apps together. A lower number than the server's, or 0, which is the same as turning sending off. You can't set a higher one. |

They take effect at the app's next request, and none disconnects
anyone:

- Turning reading off refuses the apps until you turn it on again.
- Turning sending off takes sending away from every connection now, and
  leaves it the lower levels.
- Turning sending on changes no connection already made: a user who wants
  their app to send connects it again and chooses the third level.
- A lower number of recipients counts the hour's sends already made.

:::note[The server's switch]
Your provider can turn AI apps off for the whole server. Then no mailbox
can be connected whatever you set here, and webmail has no **AI apps**
page.
:::

To keep AI apps away from some mailboxes only, turn off **MCP (AI Apps)**
in the [Email Access Policy](../email/email-policies.md#email-access-policy),
for one user, one domain, or the whole account. Your provider can also turn
it off, or enforce it, for your account.
