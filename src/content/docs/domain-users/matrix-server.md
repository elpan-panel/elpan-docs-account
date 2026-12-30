---
title: Matrix service
description: "Chat on your own domain for the members of your groups: Matrix IDs made from email addresses, making the server, who can use it, a website hosted elsewhere, a change of identity provider, what it uses of your account, and what deleting it deletes."
sidebar:
  order: 8
---

A *Matrix server* gives your domain users chat on your own domain:
messages, rooms and files, with each other and with people on other
[Matrix](https://matrix.org/) servers. They use a Matrix app, such as
[Element](https://element.io/download), and sign in with the address and
password of their mailbox.

A user's *Matrix ID* is their email address written another way:
`alice@example.com` is `@alice:example.com`.

:::note
Your provider sets how many Matrix servers your account can have. If the
panel says you can't create one, ask your provider.
:::

## Create one

A Matrix server belongs to a domain with a **Mail** service, because its
users are that domain's users. One domain has one Matrix server.

1. On **Addresses**, make a [group](groups.md) for the people who may use
   it. A group that you already have works as well.
2. On **Services**, select **Create Service**, then **Matrix Server**, and
   choose the domain.
3. Choose your groups under **Who can use it**.

It answers at `matrix.` in front of the domain, so that name must have no
website. The domain can't be changed later: it's part of every Matrix ID.

Tell your users their Matrix app asks for a server, and to give it your
domain, `example.com`. The user docs have [the steps](docset:user/apps/matrix/).

## Who can use it

A member of a group under **Who can use it** can sign in, if their address is
in the Matrix server's domain. Members with an address in another of your
domains can't: `alice@example.org` would have to become
`@alice:example.com`, which is somebody else's name.

- **Your panel sign-in doesn't work there.** The Matrix server knows your
  domain users, not your hosting account. To use it yourself, put your own
  mailbox in a group.
- **Leaving the group locks a user out at once**, on every device. Their
  conversations are kept, and their devices work again when you put them
  back.
- **Groups in groups don't count.** A user must be a member of the chosen
  group itself.
- **A Matrix ID is never given to a second person.** If you delete a domain
  user and make one again with the same address, the new user can't use the
  Matrix server: people elsewhere would take them for the old one.

:::note[Messages, not calls]
The Matrix server carries messages and files. Don't count on the voice and
video calls that Matrix apps offer: group calls don't work, and calls between
two people depend on their networks.
:::

## If your website is hosted elsewhere

Apps and other Matrix servers look for yours through two small files on your
domain, under `/.well-known/matrix/`. When the domain's website is on this
server, the panel answers them and there's nothing to do. A domain with no
website needs one for this; an empty one is enough.

When the website is on another host, put the two files there yourself. The
Matrix server's page has both, under **If the Website Is Elsewhere**.
Until they're there, your users can only sign in by giving the app the full
address, `https://matrix.example.com`, and people on other servers can't
reach them.

If the domain's DNS is elsewhere too, also add a record for `matrix` that
points to this server.

## When you change the identity provider

A Matrix server always uses the **Identity Provider** of its domain's mail
service. When you move the mail service to another one, the Matrix server
moves with it. Everybody keeps their Matrix ID and stays signed in.

## What it uses of your account

The Matrix server runs as your account, inside its memory and process
limits. Messages and files count against your storage, and so do the
conversations its users have in rooms of other servers: a large public room
can add many megabytes. It stops when no app is connected and starts on the
next request, which then takes a few seconds longer.

## Backup and removal

The conversations and files are in your home directory, in the **Data
directory** the Matrix server's page shows, and each backup of the home
directory holds them. Don't change the files there by hand.

Messages in encrypted rooms can only be read by the people in them. A backup
of your account doesn't help a user who lost all their devices and their
recovery key.

:::danger[Deleting the service deletes every conversation]
Deleting a Matrix server deletes all rooms, messages and files on it, for all
its users. A new one for the same domain starts empty, and may not be able
to join the rooms on other servers that the old one was in.
:::

You can't delete the domain's **Mail** service while its Matrix server is
there. Delete the Matrix server first.
