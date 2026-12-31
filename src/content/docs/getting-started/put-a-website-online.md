---
title: Put a website online
description: How to go from a domain to a live website with HTTPS. Add a Website service, upload your files, and let the panel get the certificate.
sidebar:
  order: 1
---

From a domain in your account to a website served over HTTPS.

:::tip[New to the terms?]
If *domain* and *service* are new to you, read
[Domains, zones, and services](../domains-and-services/introduction.md)
first. This guide builds on it.
:::

## 1. The website already exists

Every domain comes with a working set of services, including a **Website**
on the domain itself:

- `example.com` serves pages as soon as the domain is in your account.
- `www.example.com` serves the same site: the website's
  [Subdomains](../domains-and-services/services.md#subdomains) setting is
  **Also serve www**.

So for a site on your domain, skip ahead to uploading your files.

Each website has a *document root*, the folder it serves. By default it's
`public/<domain>` in your home directory, e.g. `public/example.com`. You can
point the website somewhere else, but the default keeps each site's files
in a predictable place.

| You want | Create |
| --- | --- |
| A site on your domain (`example.com`) | Nothing. It already exists. |
| `www.example.com` serving the same site | Nothing. It already does. |
| A site on a subdomain (`shop.example.com`) | A **Website** service on that domain. |
| The same site under another name | A **Website Alias** service. |

Create services under **Services**: pick the domain and add the service.
There's no separate step to create a subdomain; naming it here is enough.

## 2. Put your site in it

| You have | Do this |
| --- | --- |
| No site yet | Let [AI Site Builder](../ai/site-builder/index.md) make one from a description, in your own language. It publishes the site into the document root for you. |
| You want WordPress, or another application such as Joomla or Moodle | Let the panel [install it](../web-hosting/applications.md#install-an-application) under **Applications → Web Applications**. It makes the database and the administrator login too. |
| The files of a site, e.g. from your designer | Upload them into the document root, as below. |
| A site at another host | See [Move a site from another host](#move-a-site-from-another-host). |

To upload files, use whichever you like:

- **File Manager** in the panel
- **SFTP or SSH**, with a key added under **Password & Security** → **SSH
  Keys**; see [SSH](../system/ssh.md)
- the browser **Terminal** or **Code Editor**
- a git repository: [Deploy from git](../git/deploy-from-git.md)
  builds a branch and publishes it, on every push if you want
- the [REST API](../integrations/api.md), for scripts

An `index.html` in the document root is enough to see the site live.

:::tip[The browser says "Forbidden"?]
Either the folder has no `index.html` or `index.php`, or the web server
can't read the files. Some upload tools keep the private permissions the
files had on your computer. In the File Manager, set the site's folder to
**Read, Execute** with
[**Web Permission**](../files/file-manager.md#web-permissions-and-the-web-root),
for everything below it.
:::

## 3. HTTPS is automatic

You don't set up certificates. Each domain starts with a placeholder
certificate, and the panel replaces it with a trusted one once the domain
points to this server or uses this panel's name servers.

:::note[A certificate warning at first is normal]
Browsers warn about the placeholder until the real certificate arrives,
usually within minutes of the domain pointing to this server. The warning
goes away by itself.
[Certificates](../domains-and-services/certificates.md) covers the details,
and the rare cases where you bring your own.
:::

If your DNS is hosted here, which is usual, the records the website needs
are already there. If your DNS is elsewhere, point the domain and its `www`
name to this server at your DNS provider. See
[DNS is managed for you](dns-is-managed-for-you.md). To check your website
over HTTPS before pointing your domain's DNS here, open its
[Preview URL](../domains-and-services/services.md#preview-url) on the
website's **General** tab.

## Move a site from another host

A site that runs on PHP and a database, such as WordPress, moves in three
parts:

1. **The files.** At the old host, download the site's folder as a `.zip`
   file. Upload it into the document root in the
   [File Manager](../files/file-manager.md#upload-and-download), and select
   **Extract Here**.
2. **The database.** At the old host, export it as a `.sql` file, e.g. from
   phpMyAdmin. Here, create a database under **Applications → Databases**,
   and import the file with **Restore Database**
   ([Dumps and restores](../development/databases.md#dumps-and-restores)).
3. **The connection.** Change the site's settings to the new database's
   name, user, password and hostname, from its **Connection Parameters**.
   In WordPress, they're in `wp-config.php`.

To check the site before you point the domain here, see
[Preview URL](../domains-and-services/services.md#preview-url): WordPress
needs one more step for it. A whole cPanel account, mail included, can be
[imported](../migration/import-a-cpanel-account.md)
instead.

## Beyond static files

- **PHP software**, WordPress included, runs straight from the document
  root: upload it like any other files, or let the panel
  [install it](../web-hosting/applications.md).
- **Your own program** in Node, Python, or another language, and
  **containers**, run beside the website, and a *mount* attaches each to a
  URL path. [Hosting architectures](../web-hosting/hosting-architectures.md)
  helps you choose.
- **Code in git**, of any of these kinds, can be built and published by the
  panel. See [Deploy from git](../git/deploy-from-git.md).

If the site shows an error, start with
[When your website is down](../web-hosting/when-your-website-is-down.md).
