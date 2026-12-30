---
title: Restrict access
description: Put part of a website behind a sign-in, with OpenID Connect by default or HTTP basic authentication, using your domain users and groups as the audience.
sidebar:
  order: 7
---

You can close any part of a website so that only a person who signs in can
see it.

You don't build the sign-in: the web server authenticates the visitor
before your code runs. The people who can enter are your
[domain users](../domain-users/index.md), with the same passwords and
[app passwords](../domain-users/managing-domain-users.md) they already use
for mail. There's nothing to turn on in the panel first.

:::caution[This protects files, not mounted paths]
Access control applies to the files under the document root. An
`.htaccess` file in the directory you want to protect turns it on, for
everything below that directory, including static files that never reach
PHP.

It does **not** cover a path that a [mount](mounts.md) gives to an app
server, a container, or a port. Such a request never touches the document
root, so the server never reads an `.htaccess` there. Such an app needs a
sign-in of its own. If it supports OpenID Connect, your domain users can
sign in to it with their usual credentials: see
[Connect your app](../identity-provider/connecting-your-app.md).
:::

:::note[This is not your application's login]
It sits in front of your application, not inside it. A CMS such as
WordPress keeps its own login form and user accounts and knows nothing
about this. Restricting `/wp-admin` this way adds a second door in front
of the CMS door; it doesn't replace it, and it gives nobody a role inside
the CMS.
:::

## The two authentication methods

Access control is two decisions: *how* a visitor proves who they are
(`AuthType`), and *who* can then enter (`Require`).

| | OpenID Connect *(default)* | HTTP basic authentication |
| --- | --- | --- |
| **How to select it** | Nothing to write. | `AuthType Basic` |
| **What the visitor sees** | A redirect to your [sign-in portal](../domain-users/the-sign-in-portal.md), then a redirect back. | The browser's username and password box. |
| **Credentials** | A password, a passkey, and a second factor if the user's policy asks for one. The website never sees the password. | The full address as username, e.g. `alice@example.com`, and the mailbox password or an app password. |
| **Second factor** | Yes. | No. Basic authentication can't ask for one. |
| **Session** | Shared with the portal. Someone already signed in passes through without typing anything. | None. The browser sends the credentials on *every* request. |
| **Best for** | Anything a person opens in a browser. | A program (a script, a monitoring check, `curl`, a webhook sender, a mobile app), which can't follow the interactive redirect. |

The minimal rule for each method:

```apache
# OpenID Connect, the default
Require valid-user
```

```apache
# HTTP basic authentication
AuthType Basic
Require valid-user
```

:::tip[Give out an app password, not the mailbox password]
Basic authentication sends the password on every request. An
[app password](../domain-users/managing-domain-users.md) has a limited
scope, is visible in the panel, and can be revoked on its own.

If a user's authentication policy limits them to app passwords, the
mailbox password doesn't work here either. That's by design.
:::

## Choose who can enter

`Require` decides the audience, and **which forms work depends on the
authentication method**:

| Rule | Meaning | OpenID Connect | Basic |
| --- | --- | --- | --- |
| `Require valid-user` | Any of your domain users | Yes | Yes |
| `Require user alice@example.com` | Named users | **No** | Yes |
| `Require group marketing@example.com` | Members of a [group](../domain-users/groups.md) | **No** | Yes |
| `Require claim email:alice@example.com` | Named users | Yes | **No** |
| `Require claim elpan:groups:marketing@example.com` | Members of a [group](../domain-users/groups.md) | Yes | **No** |

The two halves of the table are opposites: `user` and `group` work only
under basic authentication, the `claim` forms only under OpenID Connect.
A rule from the wrong half matches nobody.

With basic authentication, match the address directly. You can list
several addresses on one line, and combine `Require` lines with
`<RequireAny>` or `<RequireAll>`:

```apache
AuthType Basic
Require user alice@example.com budi@example.com
```

Under OpenID Connect, the same rule matches the email *claim* from the
sign-in portal, not a username:

```apache
Require claim email:alice@example.com
```

:::danger[`Require user` refuses everyone under OpenID Connect]
The rule has no effect on that path, so the server refuses every request:
safe, but it looks like a broken rule. Add `AuthType Basic`, or rewrite
the rule as `Require claim email:…`.
:::

## Let in a whole team

Naming people one at a time means editing the `.htaccess` whenever
somebody joins or leaves. Point the rule at a
[group](../domain-users/groups.md) instead and the file never changes
again. The group is one of your group addresses, its members are domain
users on the group's domain, and adding somebody to the group in the panel
gives them access.

Use a group whenever the audience is a team rather than a fixed list.

The same group is usually also a working mail address: mail to
`marketing@example.com` reaches the people the rule lets in, so a team
that already has an address needs nothing new. If it has none, create one;
a group with no mail through it is still a good audience.

Each path uses a different form. Under basic authentication, name the
group address directly:

```apache
AuthType Basic
Require group marketing@example.com
```

Under OpenID Connect, the default, the group arrives as a *claim* from the
sign-in portal that lists the groups the visitor belongs to:

```apache
Require claim elpan:groups:marketing@example.com
```

Read that as one rule in three parts:

1. `claim`
2. the name of the claim, `elpan:groups`
3. the group address to look for inside the claim

:::note
The colons are not a typo. The claim is named `elpan:groups`, so there are
two colons before the address.
:::

You can list several groups on one line; a visitor in *any* of them can
enter:

```apache
Require claim elpan:groups:marketing@example.com elpan:groups:sales@example.com
```

To require membership of *every* named group, combine lines with
`<RequireAll>`. `<RequireAny>` and `<RequireAll>` work as they do elsewhere
in Apache.

### A membership change needs a new sign-in

Adding somebody to a group, or removing them, does **not** change a session
that's already open. The server reads the visitor's groups once, at
sign-in, and they travel with the session. So:

- a colleague you add to the group is still refused while their browser
  holds an older session, and
- a person you remove keeps their access until that session ends.

A session ends after five minutes without activity, and after an hour in
any case. The next request then goes through the portal again and picks
up the new membership, usually without a sign-in page, because the portal
still recognizes the visitor.

In practice, a change reaches an idle visitor in about five minutes, and
someone who keeps using the site within the hour.

:::tip[Applying a change at once]
**Sign Out All** on the user's sessions ends the website's session too: the
provider tells the website, and the user's next request asks them to sign in
again and picks up the new membership. Deleting the user tells the website the
same way, and they can't sign in again; see
[Taking a user's access away](../identity-provider/scopes-and-consent.md#taking-a-users-access-away).
:::

## A complete example

A staging site that nobody should see, except that an uptime check must
still reach one path.

In the document root, every visitor signs in through the portal:

```apache
Require valid-user
```

The monitoring script can't follow a redirect, so in `health/.htaccess`
give it basic authentication and one named user:

```apache
AuthType Basic
Require user monitor@example.com
```

`monitor@example.com` is an ordinary domain user holding an app password
you issued to the monitoring system. You can revoke that password from the
panel without touching the site.

## When the server refuses a request

A refused request lands in the website's error log, under
[Logs](../insights/logs.md), with the user and the reason:

| Reason in the log | Means |
| --- | --- |
| `Password Mismatch` | A wrong basic-authentication password. |
| An authorization failure | The credentials were correct, but no `Require` rule matched. |

That difference is the fastest way to tell a bad password from a rule that
matches nobody. A restricted page that returns **401** immediately, with no
redirect to the portal and no password box, usually means the visitor
authenticated but no `Require` rule matched them.

:::note[Names in the log under OpenID Connect]
The log names the visitor by the internal ID from their sign-in, not by
their email address, so an authorization failure shows a long identifier
rather than `alice@example.com`. To see *who* was refused, match the
identifier against the user in the panel.
:::

A change to a user's password or app passwords takes effect in about one
minute, because the web server caches its authentication decisions for a
short time. Group membership under OpenID Connect is the exception: it
follows the session, not that cache. See
[A membership change needs a new sign-in](#a-membership-change-needs-a-new-sign-in).
