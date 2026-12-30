---
title: AI Site Builder
description: "Describe a website and have it built as files in your account. What AI Site Builder makes, how a site starts (from a description, from your live website, or from the AI Assistant), and what it will and won't do."
sidebar:
  order: 0
---


**AI Site Builder** makes a website from a description. You say what the site
is for, it proposes a plan of the pages, builds a first version in a
working copy of its own, and shows it in a preview. You change it by
asking, and **Publish** puts it on one of your websites. Until then the
live website doesn't change.

It's under **Applications** › **AI Site Builder**. **Build a site** on the
**Web Applications** install page and on a website that has no files yet
start a new site too.

## What it makes

A site of plain files: HTML pages, one stylesheet, a little JavaScript
where a page needs it, and the images, icons and fonts they use. Nothing
is generated when a visitor opens a page, and nothing needs a database.

- **The files are yours.** They're in your home directory like any other
  files, and the live site is the copy publishing made in the website's
  folder. Leave AI Site Builder at any time: the site keeps working without
  it, and without credits.
- **Nothing is loaded from other sites.** Fonts and icons are copied into
  the site, so a page makes no request to a font or script service. A
  plain link to another site, such as a map or a social profile, is fine.
- **A contact form, and no other form.** AI Site Builder adds a contact form
  when you ask for one; its messages are emailed to you
  ([Contact forms](publish.md#contact-forms)). It writes no form that
  collects other data.
- **No server code.** It writes no PHP and no `.htaccess`. It also leaves
  the PHP files of a site it [starts from](#from-your-live-website) alone,
  so it suits a static site, not a WordPress or other PHP application.
- **Your facts, not invented ones.** It uses the names, prices, hours and
  quotes you give it, and makes up no reviews, prices or customers. Where
  a page needs an example name you didn't give, it uses an obvious
  placeholder for you to replace.

## Start a site

Under **AI Site Builder**, **New site**. The **Name** is yours to choose (e.g.
"Kopi Tambora"), and the site's folder in your home directory is named
after it, e.g. `sites/kopi-tambora/`, with the working copy in `staging/`
beside the site's history.

### From a description

Describe the site in **Describe the site**, in your own language: what the
business does, who the site is for, the pages you want and what goes on
them, the look you like. The more facts you give (opening hours, prices,
the address in Lombok), the fewer questions come back. The description is
the first message of the site's chat when the workspace opens.

You can start building even without a domain or DNS pointed to this
server: previews run on the server's automatic preview domain, and you can
choose the **Website** the site will be published to now or at the first
publish.

To use your own logo or photos, upload them into the site in the
workspace's **Files** tab, e.g. into `assets/images/`, and tell AI Site
Builder in the chat which file is what.

### From your live website

Choose a **Website** and turn on **Start from the live website**. The new
site starts as a copy of that website's files, and you change it from
there with AI Site Builder, in the preview, before any of it goes live.

This is how you bring an existing static site, one it didn't make, under
AI Site Builder.

### From the AI Assistant

Ask the [AI Assistant](../ai-assistant.md) for a new site or a redesign
and it answers with a card instead of building it: **Open in AI Site
Builder** opens **New site** with your request as the description. The
two are kept apart on purpose: the Assistant fixes and configures your
account, and building is AI Site Builder's work, paid from its own
[credits](credits.md). Your provider may let the Assistant build sites
itself; then it does so as any other task, with your approval for each
write.

It works the other way too. Ask AI Site Builder about email, DNS, a database
or your account, and it answers with **Open in the AI Assistant**, which
opens the Assistant with your question in it.

:::note[What it refuses]
AI Site Builder and the AI Assistant both refuse a page that imitates another
organization's sign-in or payment page (a bank, a payment service, an
email provider, a government, a marketplace), or anything meant to collect
other people's passwords or card numbers.
:::

## When AI Site Builder isn't available

The **AI Site Builder** page says why, and in each case it's your
provider's to change:

- **Your account has neither an allowance nor credits.** AI Site Builder
  runs on them ([Credits and allowance](credits.md)); ask your provider.
- **The server can't show previews yet.** Previews are served on the
  server's own preview domain, so you don't need a domain or DNS pointed
  to this server, but the server has to be set up for them first; ask
  your provider.
- **The server's AI isn't available.** AI Site Builder and the AI Assistant
  share it; ask your provider.

Your sites stay where they are meanwhile, and so do the live websites
they were published to.

## Remove a site

**Remove** in the list of sites removes the site's folder: the working
copy, every version, and the preview address. The website it was
published to and its live files stay as they are. An account can have up
to 50 sites.

## In this section

- [The workspace](workspace.md): the chat, the plan, the preview and who
  can see it, the files.
- [Publish a site](publish.md): publishing, what happens when the live
  site changed too, rolling back, versions, contact forms.
- [Credits and allowance](credits.md): what AI Site Builder spends, what is
  free, and why a run is refused.
