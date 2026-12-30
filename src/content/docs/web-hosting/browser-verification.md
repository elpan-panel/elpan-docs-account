---
title: Browser verification
description: "Make a visitor's browser run JavaScript and solve a short puzzle before a path of your website loads, so that clients that don't run a browser, such as scripts and simple bots sending requests in bulk, stop at the edge. Always and Adaptive, gated paths, who Adaptive lets through, the three settings, what not to gate, and what a visitor sees."
sidebar:
  order: 8
---

Browser verification makes a visitor's browser run JavaScript and solve a
puzzle before a page of your website loads. A person waits once, and not again until the pass
ends. A script that sends thousands of requests has to solve it over and
over, and most scripts and simple bots can't solve it at all, because
they don't run JavaScript. Their requests stop at the server's edge and never reach your
website, so they cost you no PHP processes and no database queries.

Each gated path has a mode:

- **Always**: every visitor solves the challenge.
- **Adaptive**: every visitor gets in without one, and only a visitor that
  sends requests faster than people do is asked to solve it. Search engine
  crawlers get through.

It's the **Browser verification** tab of a
[Website service](../domains-and-services/services.md): the paths it gates
and their modes, the settings for them, who Adaptive lets through, and a
reminder of what not to gate.

## When to use it

For a page that programs hit in bulk:

- a contact or comment form that gets spam
- a login page that gets password guesses, e.g. `/wp-login.php`
- a search page requested so often that the site slows down
- an old script you can't change, such as a guestbook

It verifies a browser, not a person: it doesn't tell people from programs.
A program that drives a real browser, such as a headless browser, solves
the puzzle the way a person's browser does; the challenge makes
high-volume abuse slow and costly, not impossible. The server's rate limits
still apply, before the challenge.

## Always or Adaptive

A new rule starts as **Adaptive**, and you can choose either when you add
it. **Make Adaptive** and **Make Always** in a rule's row switch it.

| | Always | Adaptive |
| --- | --- | --- |
| Who solves the challenge | Every visitor, once per pass | Only a visitor that sends requests faster than people do |
| Search engines | Can't pass | Get through |
| Stops | Every program without a browser, however slow | Scrapers, crawlers that ignore `robots.txt`, password guessing and floods from a few addresses |
| Doesn't stop | A program that drives a real browser | The same, and a botnet that sends one request a minute from each of thousands of addresses |
| Use for | A form, a login page, a page under attack | A whole website (`/`) or a section, against scraping and load |

Adaptive counts each visitor's requests: by a cookie the server gives every
browser, with no work and no page, or by address for a client that keeps no
cookies. A visitor that goes over the server's limits, e.g. many page
requests a minute, many form posts a minute, or many fresh cookies from one
address, is flagged for one pass lifetime and solves the challenge on the
Adaptive paths as on an Always path, with the same settings. The limits are
the server's, not yours, and sit well above what a person reading pages
does.

:::caution[Adaptive doesn't protect a form from a botnet]
A form-spam network that posts once a minute from each of thousands of
addresses never goes over a limit. Gate a contact form, a comment form or
a login page with **Always**. The two modes combine: `/` Adaptive with
`/contact.php` Always works as it reads, because the longer path decides.
:::

:::caution[Keep an app's API and `/wp-admin/` out of Adaptive]
An application's API, called by a mobile app, an integration or a webhook
sender rather than a browser, keeps no cookie and can't solve the
challenge. Once Adaptive flags such a client, every request it sends fails
until the flag ends. Two real cases: an attendance app whose API took 90 to
220 POSTs a minute from an office's addresses, and Jetpack's backups. The
same goes for `/wp-admin/`, where the editor and `admin-ajax.php` send POSTs
in bursts while someone works.

Leave such paths out of Adaptive: a rule covers everything below it, so on
a website with an API or `/wp-admin/`, gate the sections people browse,
e.g. `/blog/` or `/search/`, rather than `/`.
:::

:::note[If Adaptive's challenges are off]
The server's administrator can turn Adaptive's challenges off. The tab then
says so: Adaptive paths only record which visitors they would challenge,
and new rules start as **Always**. Use **Always** where you need protection
meanwhile. Your Adaptive paths challenge again as soon as Adaptive is back
on, with no change on your side.
:::

The cookie Adaptive sets on HTML pages can stop a CDN in front of your
website, such as Cloudflare, from caching those pages.

## How a rule matches

A rule is a path prefix. It gates every request whose path starts with it,
on every name of the website: its `www` or every subdomain when its
[Subdomains](../domains-and-services/services.md#subdomains) setting serves
them, and your aliases. A subdomain that is a website of its own isn't
covered by the parent website's rules: it follows its own, and with none it
isn't gated.

A rule's mode applies to every request it gates. Where two rules match a
request, the one with the longer path decides its mode.

| Rule | Gates | Doesn't gate |
| --- | --- | --- |
| `/contact.php` | `/contact.php`, `/Contact.PHP`, `/contact.php/send` | `/contact.html` |
| `/forms/` | `/forms/`, `/forms/a.php`, `/forms/b/c.html` | `/forms` (no trailing slash) |
| `/forms` | `/forms`, `/forms/`, `/forms.php`, `/formsx` | `/form` |
| `/` | the whole website | `/.well-known/` |

- Letter case doesn't matter.
- The server decodes a request's path before it compares, so
  `/contact%2ephp` is `/contact.php`. You can paste a path from the address
  bar: the panel decodes it too.
- Only the path is compared, not the part after `?`. You can't gate
  `/index.php?page=contact` and leave `/index.php?page=home` open; if your
  application gives each page a path of its own, gate that path.
- `/.well-known/` is never gated, even under a rule for `/`, because
  certificate renewal and other automatic checks use it. The panel refuses a
  rule that starts with it.
- A website can have up to 50 rules.

## What not to gate

A rule gates an address, not a script: the server doesn't know which PHP
file an address runs.

- **One `index.php` for every page**: WordPress, Laravel and many other
  applications send each page through `index.php`, so a rule for
  `/index.php` doesn't gate `/?s=spam`. Gate the address the abuse goes to,
  e.g. `/wp-login.php`, `/wp-comments-post.php` or `/search/`.
- **A directory's index**: a rule for `/forms/index.php` doesn't gate
  `/forms/`, which shows the same page. Gate `/forms/`, which covers both;
  the tab suggests it next to a rule that ends in `/index.php`.

:::caution[Gate the page that shows the form]
Some forms send their data in the background, to an address the visitor
never opens. A visitor without a pass can't send such a form and gets an
error. Gate the page with the form as well, or a prefix that covers both.
A pass is good for every gated path on that host name, so the visitor
solves the challenge once.
:::

:::caution[Programs that aren't browsers can't pass]
On an **Always** path, the server refuses every request they send. Don't
gate an address used by these with **Always**:

- payment notifications and other webhooks
- mobile apps that use your website as an API
- uptime monitors
- feed readers
- search engines, which then leave the gated pages out of their results

On an **Adaptive** path a program at a polite rate isn't challenged, the
search engines get through, and you can let your own monitors through by
address. The server's own addresses are exempt, so a WordPress cron request still
gets through, and so are any addresses your provider exempts.
:::

## Who Adaptive lets through

On Adaptive paths, some clients are never counted or challenged:

- **On every website of the server**: by default the search engines'
  crawlers (Googlebot, Bingbot, Applebot, DuckDuckBot and others), the
  special-case crawlers (Google's ad checks), the user-triggered fetchers
  (Google's, Meta's) and the services (Jetpack, Stripe's and GitHub's
  webhook senders), not the AI companies' crawlers and agents. Your
  provider can change it.
- **Added for this website**: what you add under **Who Adaptive lets
  through** on the tab. The choices are grouped: search engine crawlers,
  special-case crawlers, user-triggered fetchers, AI crawlers and agents,
  and services such as webhook senders. A line starting with **Every**
  covers the whole group or purpose, including lists added later: e.g.
  **Every AI agent fetching a page a person asked for** (ChatGPT-User,
  Claude-User, Google-Agent and the like) while the AI training crawlers
  stay counted. The other lines are single crawlers by the name they send,
  e.g. only **GPTBot**. You can also add up to 50 addresses or networks of
  your own, e.g. an uptime monitor or a partner's server (`192.0.2.10`,
  `198.51.100.0/24`, `2001:db8::/48`).

A website can only add to the server's list, not take from it. A crawler
is recognized by the addresses its operator publishes, never by the name
it sends, which any scraper can copy. A crawler whose operator publishes
no addresses, such as Baidu's Baiduspider, can't be recognized: it is
counted like any other client, and challenged once it goes over a limit.
Where one operator uses the same addresses for several crawlers (Anthropic's ClaudeBot, Claude-SearchBot and
Claude-User), the name the request sends only chooses among that
operator's own crawlers; a request that names none of them gets through
only if you let all of them through. On **Always** paths nobody is let
through but the server's own addresses and those your provider exempts.

## Settings

The **Settings** card applies to every gated path of the website. **Edit**
changes it.

| Setting | Values | Effect |
| --- | --- | --- |
| **Starting difficulty** | **Very low**, **Low**, **Medium** *(default)*, **High**, **Very high** | How much work a browser does for a visitor's first pass. It rises a little for a visitor who keeps using up passes or getting new ones. |
| **Pass lasts** | **1 hour**, **12 hours** *(default)*, **24 hours** | How long a visitor who solved the challenge gets through before the next one. |
| **Requests per pass** | **50 requests**, **200 requests** *(default)*, **1,000 requests**, **Unlimited** | How many requests one pass is good for. After the last one the visitor solves the challenge again, even if the pass's time hasn't run out. |

Raising the starting difficulty asks every visitor to solve the challenge
again; lowering it doesn't. A new **Pass lasts** applies to the passes issued
after the change, while a new **Requests per pass** applies to the passes
visitors already hold.

### Starting difficulty

The puzzle costs a person a wait and a bot computing time. The five
difficulties go from the least work to the most, and each step up is
several times the work of the one below it.

| Starting difficulty | Use for |
| --- | --- |
| **Very low** | Stopping scripts that don't run JavaScript, at almost no cost to anyone else |
| **Low** | Pages that people open often, e.g. a search page |
| **Medium** | Most pages |
| **High** | A form or a login page that keeps getting abuse at **Medium** |
| **Very high** | A page under attack. Visitors on phones and older computers can wait a long time. |

It's the difficulty a visitor starts at. A visitor's next challenge is one
step harder when they:

- use up a pass's requests before the pass ends, or
- get more new passes within one **Pass lasts** period than the server
  allows. An address that many people share, such as an office network or
  a mobile network's IPv4 address, gets much more room than a single
  connection on IPv6.

The rise is short, only a little above the starting difficulty, and the
server caps it. After one whole **Pass lasts** period without either, the
visitor starts again at the starting difficulty. A bot that sends requests
in bulk pays more for its passes, while a person who reads a few pages
stays at the starting difficulty.

The passes a visitor already holds stay valid; only their next challenge is
harder. That way a bot doesn't send everyone else behind the same address
back to the challenge.

With **Unlimited** requests per pass, nothing is used up, so only getting
many new passes makes the challenge harder.

The server sets how much work each difficulty is, and it can change with a
server update. To see the work of each step on your server and how long it
takes, open `/.well-known/elpan/excuses/pow-benchmark/` on your website,
e.g. `https://example.com/.well-known/elpan/excuses/pow-benchmark/`, in the
browser of the device you want to know about. A phone is usually several
times slower than a desktop computer.

### Requests per pass

A pass limited only by time would let a bot that solves the challenge once
send requests for hours. With a limit, it pays for a new solve every 50,
200 or 1,000 requests, and the solves get harder, while a person reading a
few pages never notices.

What counts:

- Only requests to gated paths. Pages outside your rules don't use up a
  pass.
- Not static files: images, style sheets, JavaScript files, fonts and other
  files the server recognizes by their extension, e.g. `.css`, `.png` or
  `.pdf`.
- Background requests do count when their address is gated: an editor's
  autosave, such as the WordPress editor's, and the AJAX requests a page
  sends while it's open.

For a busy admin area such as `/wp-admin/`, select **1,000 requests** or
**Unlimited**. With a smaller number, someone who works there for a while
sees the challenge again.

## What a visitor sees

A short page titled **Checking your browser**, with a progress bar. When
the puzzle is solved, the browser loads the page the visitor asked for,
without a click. Until the pass ends, every gated page on that host name
then opens directly. A pass ends when its time runs out or its requests are
used up.

- **A form sent without a pass**: the challenge page shows instead. When
  it's done, it doesn't reload by itself but asks the visitor to send the
  form again, with a **Send again** button. The browser may ask them to
  confirm.
- **A new network**: a pass only works from the address it was issued to
  (the IPv4 address, or the IPv6 /64). A phone that moves from Wi-Fi to
  mobile data solves the challenge again.
- **Another name of the website**: the browser keeps a pass per host name,
  so going from `example.com` to `www.example.com` means one more challenge.
- **Deleted cookies**: the browser keeps its pass in a cookie. A visitor
  who deletes it solves the challenge again on the next gated page, and
  each of those passes counts toward the server's allowance, so starting
  over this way makes the challenge harder, not easier.
- **No JavaScript**: the visitor can't open a gated page. The challenge
  page tells them the check needs JavaScript.

The edge sends the challenge page with status 403, so each challenge is a
403 in your [access log](../insights/logs.md).

:::note[Many visitors behind one address]
The server takes many 403 answers from one address in a short time as a
sign of an attack. People in one office who open a gated page at the same
moment all come from one address. If visitors from such a network report
trouble, ask your provider.
:::

## From a script or the assistant

The [REST API](../integrations/api.md) and the
[MCP server](../ai/mcp-server.md) manage the same rules, modes, settings
and exemptions, with the same checks as the tab, so the assistant can gate
paths for you too. A refused path says why.

### The endpoints

Browser verification is under the website service, which the path names by id or by hostname. Reading needs
`service:readonly`, changing `service:readwrite`.

| Method and path | What |
| --- | --- |
| `GET /api/v1/website-services/{website}/browser-verification` | The rules with their modes, the settings, the exemptions of the website and of the server, whether Adaptive is switched on, and the paths that can be exempted (`availablePaths`). |
| `POST /api/v1/website-services/{website}/browser-verification/rules` | Gate a path: `path`, and `mode` `adaptive` or `always`. Without a mode it's `adaptive`, or `always` if the server's administrator has turned Adaptive's challenges off (`adaptiveEnforced` is false). |
| `GET`, `PATCH`, `DELETE /api/v1/website-services/{website}/browser-verification/rules/{rule}` | Read a rule, change its `mode`, or remove it. |
| `PUT /api/v1/website-services/{website}/browser-verification/settings` | Change `difficulty` (a preset name such as `medium`), `passLifetime` (seconds), `requestsPerPass` (`0` for no limit) or `exemptions`. Send only what changes. |

`exemptions` holds `paths` and `networks`, and replaces the website's
additions whole. A path names published lists and exempts every list at or
under it: `search-crawler` every search engine's crawler, `ai-agent` every
AI crawler and agent, `ai-agent/user` the AI agents fetching a page a person
asked for, `ai-agent/training/openai` GPTBot alone. `availablePaths` lists
what can be named, each with its `path`, its `label` and `generic` (true for
a category or a purpose, which also covers lists a later update adds).
A path or an exemption the panel refuses answers 400 with the reason, the
same one the tab shows; an unknown website or rule answers 404, and a value
outside a field's choices, such as a `difficulty` that isn't a preset,
422. Advice that doesn't stop a rule, such as
a rule ending in `/index.php`, is in the rule's `warnings`.

