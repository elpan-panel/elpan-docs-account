---
title: Publish a site
description: Putting an AI Site Builder site on one of your websites. What happens when the live site changed too, the files changed on both sides, the check after a publish, rolling back, putting a version back, updating from the live site, the disk the history uses, and where contact form messages go.
sidebar:
  order: 3
---

**Publish**, in the workspace's bar, copies staging to the live website.
Until you publish, nothing you or AI Site Builder do reaches the live site,
and publishing costs no credits.

The dialog shows what will change before anything does: the website and
its folder, the files to write or remove, and the files changed on the
live site that stay.

## The first publish to a website

Choose the website, unless you chose it when you made the site. Its
folder doesn't have to be empty:

- what is on the website now is recorded as a version first, so you can
  roll back to it;
- its files that the site doesn't have stay where they are, and staging
  gets them too after the publish: remove the ones you don't want in
  **Files**, then publish again;
- a file that both have, with different contents, is asked about, as
  [below](#a-file-changed-on-both-sides).

## When the live site changed too

AI Site Builder remembers what the live site looked like at the last
publish. If it changed since, by an upload over SFTP, an edit in the File
Manager, or a script on the site, publishing compares three states: the
live site then, the live site now, and staging.

- **A file changed only in staging** is written to the live site.
- **A file changed only on the live site** stays as it is. The dialog
  lists these files.
- **A file changed on both sides** is a choice, [below](#a-file-changed-on-both-sides).

After the publish, staging is the same files as the live site, the live
site's changes included, so the next publish doesn't undo them.

### A file changed on both sides

The dialog names each file and asks, for each, **Keep staging** or **Keep
the live file**. Nothing is written until every file has an answer. To
have both changes in a file, keep the live file: staging gets it with the
publish, and you ask AI Site Builder to make its change again on top of it.

## After a publish

The panel asks the server for the live site's front page right away and
says whether it answers. It asks this server directly, so the check
passes before your domain's DNS points here, and it says nothing about
whether visitors can reach the site; see
[DNS is managed for you](../../getting-started/dns-is-managed-for-you.md)
for that.

When the page doesn't answer as it should, look at it, and if it's broken,
**Roll back**.

## Versions and roll back

**History** in the workspace has two lists: the states of the live site
the panel recorded, and the versions of staging. Every action here is
free, and none of them deletes a version.

| You want | In **History** | What changes |
| --- | --- | --- |
| The live site as it was before the last publish | **Roll back the last publish** | The live site. |
| The live site as it was at an earlier state | **Roll back to this** | The live site. |
| An earlier version of the site to work on | **Put back** | Staging only. The live site waits for **Publish**. |

A roll back leaves staging as it is: the workspace then says **Changes not
published**, and publishing again puts your work back on the live site.
Changes made on the live site since the state you roll back to stay, as
for a publish, and a file changed on both sides is asked about.

**Put back** makes a new version with the old contents, so the versions
after it stay in the list and can be put back in turn.

### Update from the live site

**Update from the live site** takes the live site's changes into staging
without publishing anything. Publishing keeps those changes anyway; update
when you want to work on them: so the preview shows the photo uploaded
over SFTP, or so AI Site Builder can change the text you corrected in the
File Manager.

### The history uses your disk

Each site keeps its history in its folder, `sites/<name>/history.git`,
beside staging: every version of staging and every state of the live site
it recorded, including what was on the website before the first publish.
A version stores only the files that changed, but large images and a
large live site take room, and it all counts against your account's
[storage quota](../../getting-started/quotas-and-limits.md#account-level-resources).
Removing the site frees it; the live website stays as it is.

## Contact forms

A contact form AI Site Builder writes sends its messages through the server,
by email, to the website's **Form messages go to** setting. Set it on the
website's **General** tab under **Services** ([Website
settings](../../domains-and-services/services.md#form-messages-go-to)).

- **By default** it's the first of your mailboxes on the website's domain,
  or your [System Mailbox](../../email/system-mailbox.md) when the domain has
  none.
- **Before the first publish**, the form in the preview sends to your
  System Mailbox.
- **Replying** to a message answers the visitor, when they gave their
  email address in the form.

The form has a hidden field that catches most bots, and the server limits
how many messages one visitor, and one website, can send. [Contact
forms](../../web-hosting/contact-forms.md) has the limits, and how to put
the same form on a website you write yourself.
