---
title: Elpan for account owners
description: What the panel is, how these docs are organized, and where to start.
sidebar:
  order: 1
---

The control panel holds everything in your hosting account: domains and DNS,
websites and applications, email, databases, files, and everything else that
runs under your account.

The panel is meant to explain itself, and <kbd>Ctrl</kbd>+<kbd>K</kbd>
searches your account and the panel from anywhere. So these docs don't list
every button. Each page says where its feature is in the panel, and then
covers what the screen can't show you: the ideas behind it, the work the
server does in the background, and why the defaults are what they are.

## Two kinds of users

The panel has **two separate kinds of sign-in**.

| | Who | Signs in at |
| --- | --- | --- |
| **You** | The account holder. You own everything in the account. | This panel. |
| **Your domain users** | The people whose mailboxes you create. | Their own sign-in portal on your domain. |

Your domain users never see this panel. Their portal is where they manage
their password, passkeys, two-factor authentication, and mail apps.
They have [docs of their own](docset:user/) to send them to.

:::note
This split runs through the whole panel, especially the Email section.
[Domain users](domain-users/index.md) explains it in full.
:::

## Find what you need

| You want to | Read |
| --- | --- |
| Put a website online | [Put a website online](getting-started/put-a-website-online.md) |
| Publish from a git repository | [Deploy from git](git/deploy-from-git.md) |
| Get email on your domain | [Set up email on your domain](getting-started/set-up-email.md) |
| Bring a domain you already own | [Add a domain](domains-and-services/add-a-domain.md) |
| Fix a website that shows an error | [When your website is down](web-hosting/when-your-website-is-down.md) |
| Find out why your mail lands in spam | [When your mail goes to spam](email/when-your-mail-goes-to-spam.md) |
| Close the mailbox of somebody who left | [When somebody leaves](domain-users/when-somebody-leaves.md) |
| Get back a deleted file or an earlier copy | [Backups](files/backups.md) |
| See the panel's warnings about your account | [System Mailbox](email/system-mailbox.md) |
| Get back into the panel | [When you cannot sign in](password-and-security/when-you-cannot-sign-in.md) |
| Run a Node.js, Python or other app | [Hosting architectures](web-hosting/hosting-architectures.md) |
| Work in a shell | [SSH](system/ssh.md), [Terminal](system/terminal.md) |
| Read your websites' logs | [Logging](insights/logs.md) |
| Automate the account from a script | [REST API](integrations/api.md) |

## How the docs are organized

- **[Getting started](./getting-started/index.mdx)**: short guides from a new account to
  a working website, email, and a first domain user. Also the core ideas,
  such as [DNS is managed for you](getting-started/dns-is-managed-for-you.md)
  and [Quotas and limits](getting-started/quotas-and-limits.md). If something
  in the panel surprises you, the answer is probably here.
- **[AI features](ai/index.md)**: the panel is built to be operated by an
  AI as well as by a person. The [AI Assistant](ai/ai-assistant.md) works
  inside your account and acts after you approve. The
  [MCP server](ai/mcp-server.md) connects your own AI tools. Both use the
  same operations as the interface, with your permissions. [AI Site Builder](ai/site-builder/index.md) builds a website
  from a description, as files in your account, and publishes it to one of
  your websites.
- **Everything else**, by subject: Domains & services, Migrating account
  or domain, Web hosting, Containers, Git features, Development, Domain
  users, Email, Identity provider, Files, System, Insights, Password &
  security, and Integrations.

The sections follow the panel's menu loosely. A subject stays in one place
even when the panel spreads it across several menus, and each page says where
to find the feature. If you already know what you want, use the search box.

## Getting help

The **AI Assistant**, under **Assistant** in the panel's top bar, answers
questions about your setup and does tasks for you, in the language of your
panel. It works with your permissions and asks before it changes anything.
Your provider decides whether your panel has it. See
[AI Assistant](ai/ai-assistant.md).

For anything else, ask your hosting provider. **About**, in the panel's
**General** menu, shows their support contact when they set one. What to
send them when a website fails is in
[When your website is down](web-hosting/when-your-website-is-down.md#ask-for-help).
