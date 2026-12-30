---
title: Web application firewall
description: "Every website has a web application firewall that refuses requests that look like attacks, such as SQL injection and cross-site scripting, before they reach your code. The three modes, detection only first, the levels, application profiles, exclusions for false positives, trusted addresses, and the firewall's events."
sidebar:
  order: 9
---

Every website has a web application firewall. It reads each request before
your website gets it and refuses (HTTP 403) the ones that look like attacks:
SQL injection, cross-site scripting, attempts to run code or to read files.
It uses the OWASP Core Rule Set, a set of a few hundred rules that each
recognize one kind of attack. It protects code you can't fix quickly, such
as an old plugin with a known hole, until you update it. It's no substitute
for updating it.

It's the **Firewall** and **Firewall events** tabs of a
[Website service](../domains-and-services/services.md). It covers the
website's other names too: its `www` name, its aliases, and every subdomain
when the website serves them all. A subdomain with a website of its own has
that website's firewall instead.

:::note[Your provider decides whether you can change it]
Your hosting plan decides whether you can change the firewall yourself.
When the panel says the firewall is managed by your provider, you can see
everything but change nothing. Ask your provider for a change.
:::

## Detection only first

The rules sometimes match a request that's harmless. An editor saving a
post with HTML in it, or a form field holding a code sample, can look like
an attack. That's a *false positive*, and with the firewall **On** it's a
legitimate request refused: a page that won't save, a form that won't send.

**Detection only** shows you the false positives before they cost you
anything. A website that existed before the firewall did starts in
detection only. Leave it there for a week of normal use, then look at the
**Would block** events in **Firewall events**. Exclude the false positives,
and turn the firewall **On** once nothing legitimate is left. If nothing would
have been refused on your website, your provider may turn it **On** for you.

## Level

**Standard** suits most websites. Go to **Compatibility** when a website
keeps tripping rules on standard and excluding them one by one gets out of
hand. **Strict** adds rules that also catch unusual but harmless requests.
Use it for a website that is attacked often, and expect to add
exclusions.

## Application profiles

A profile teaches the rules what one application sends as a matter of
course. WordPress, Drupal, Nextcloud, phpMyAdmin, DokuWiki, phpBB and
XenForo have one. When the panel finds one of them on the website, the
profile is on unless you turn it off. Turn on the profile of an
application the panel didn't find, e.g. one installed in a directory it
doesn't look in.

## Exclusions

An exclusion removes one rule from your website, where it refuses
something legitimate. The rule then stops looking at what the exclusion
covers, and that includes attacks on it. So keep it narrow.

Start from the request. Open its event in **Firewall events**: **Exclude…**
lists, for each rule that matched, the exclusions that would let that
request through, narrowest first. Take the first one that covers your case.
A path keeps the rule everywhere else on the website, and one part of the
request keeps it looking at the rest. The form can narrow it further to
the request's method and to your own address.

:::caution[Exclude only what you understand]
A rule that matched an attack is doing its job. Before you exclude a rule,
make sure the request was yours or your visitors' and not an attack. A
burst of **Would block** events from addresses you don't know, against
paths your website doesn't have, is the firewall working.
:::

Some rules are off on every website of the server, by your provider's
choice. They're listed on the **Firewall** tab, and they can't be turned
back on for one website.

## Long requests

The firewall inspects the first 128 KiB of what a request sends, or the
first 2 MiB of a form that can upload files. Your website still gets the
whole request, and nothing is refused for being long. An attack placed after
that point reaches your code uninspected, so don't count on the firewall for
a page that accepts long posts or large files.

In a JSON or XML request, the value that crosses the 128 KiB point isn't
inspected either.

## Trusted addresses

Requests from a trusted address are inspected and recorded, and never
refused. Use it for your office's fixed address, or for a monitoring or
security service you use. Any request from that address gets through,
including an attack from a machine there that was taken over. An exclusion
is usually the better choice.

## Events

The firewall records each request a rule matched, with where in the request
each rule matched and what it matched. Passwords and other secrets are
blanked out. A request from a trusted address that would have been refused
is recorded as **Would block**, even with the firewall **On**.

A visitor who is refused sees a page with a request ID. When someone tells
you a page of your website was refused, ask for that ID: it's the event
to open.

The panel shows about the last day of events, more on a quiet website.
The older ones are in the `log` directory of your account, kept as long as
your website's other logs.

## The AI Assistant and the API

The [AI Assistant](../ai/ai-assistant.md) can read the events and propose
an exclusion. It explains what matched and why that looks like an attack,
and adds nothing without your agreement. The same settings are `waf_*`
tools of the [MCP server](../ai/mcp-server.md), and endpoints of the
[account API](../integrations/api.md) under the website service.
