---
title: The workspace
description: "Where a site is made. The chat and its plan card, the preview and its widths, Select and the problems it reports, sharing the preview, signing in inside the preview, the site's files, and what AI Site Builder remembers between runs."
sidebar:
  order: 2
---

A site opens full screen: the chat with AI Site Builder on the left, the site
on the right in three tabs, **Preview**, **Files** and **History**, and
**Publish** in the bar. What the workspace shows is the *staging* copy of
the site, never the live website.

## The chat

Each message you send is one *run* of AI Site Builder. A new site goes through
three stages before any page is written:

1. **Questions.** At most a few, and only what the plan needs: the
   language, what the contact form is for, whether you have a logo.
2. **The plan**, as a card: the pages and their sections, the style and
   fonts. **Edit the plan** to rename a page, change its sections or
   remove it before you approve the plan. This is the cheap place to catch a
   misunderstanding.
3. **Build it** builds the first version from the plan. A new plan, if
   you ask for one, replaces the card.

After that, ask for changes in plain words: "make the menu page two
columns", "the opening hours are 7:00 to 22:00, every day". Each run that
changes the site ends as a version in **History**.

The estimate under the message box says what the message will likely
cost before you send it, and whether it counts as a question. A run you
stop with **Stop** keeps what it did so far, and is charged for it
([Credits and allowance](credits.md)).

AI Site Builder works on one site, and only on its files: it has no access
to the rest of your account. While a run is going on, **Publish** and the
actions in **History** wait for it.

:::tip[Each run starts fresh]
AI Site Builder doesn't re-read the whole conversation for each message. What
it knows of the site comes from the site's files, including two notes it
keeps in them, `PRODUCT.md` (who the site is for, what you asked it to
keep) and `DESIGN.md` (colors, fonts, spacing). So a long chat costs no
more per message, and something that should hold for good is best said
as such: "from now on, prices in euros".
:::

## The preview

The preview is the staging copy served by your account's web server, as
the live site will be, so what works in the preview works live,
including the contact form. It reloads by itself after each run.

The three widths show the page 768 pixels wide for **Tablet** and 390 for
**Phone**, in your own browser. That's a narrower window, not a phone: for
touch and the phone's own browser, open the preview address on a phone.

### Select

**Select** lets you click an element of the page, a heading, a photo, a
button, to add it to your message. AI Site Builder then knows exactly which
one "make this bigger" means. Escape cancels.

### Problems

While the preview is shown in the workspace, the page reports what went
wrong in it: errors in the browser console, files that didn't load, and a
page wider than its window. A button above the preview counts them; it
sends them to AI Site Builder as a message to fix, which is a change like
any other.

## Sharing the preview

The button beside reload opens the preview in a tab of its own, at an
address of its own on the server's preview domain.

- **Anyone with the address sees the preview**, with no sign-in. That's
  how you show a draft to a client or a colleague. The address is long
  and random, so it isn't guessed, and search engines are told not to
  list it.
- **It shows staging, as it is now.** Someone looking at it sees each
  change as AI Site Builder makes it, not only what you published.
- **It needs no domain or DNS of your own.** You can build and share
  previews even if your account has no domain yet, or your domain's DNS
  is still at another provider.
- **It lasts as long as the site.** Removing the site ends it.
- **It's a site apart from the panel and other sites**, so a page in the
  preview can't reach your panel session or another site's cookies.

### Signing in inside the preview

Inside the workspace, the preview is a site framed by another, the panel.
Browsers that block cookies in such a frame, Safari by default, and
Chrome for a cookie the site doesn't mark `SameSite=None`, keep a sign-in,
a cart, or anything else that needs a cookie from working there. When the
workspace notices, it says so above the preview, with **Open in a new
tab**: in a tab of its own, the preview is an ordinary site and its
cookies work.

## Files

**Files** is the [File Manager](../../files/file-manager.md) on the site's
staging folder. Upload images there, fix a typo by hand, or remove a page.
The staging folder is an ordinary folder of your home directory, so SFTP,
SSH and the [Code Editor](../../files/code-editor.md) work on it too.

A change made outside AI Site Builder is kept: the next run starts from it,
and it's recorded as a version of its own in **History** before the next
run, publish or restore.

## History

**History** lists the versions of staging, one for each run and each
change made outside AI Site Builder, and, once the site is published, the
states of the live site. It's where you put a version back, roll the
live site back, and take in changes made on the live site:
[Publish a site](publish.md#versions-and-roll-back).
