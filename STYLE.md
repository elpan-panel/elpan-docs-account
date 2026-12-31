# Writing guidelines

These docs cover the **account app**, the control panel that an account
holder uses. The reader is the hosting customer. Address the reader as
"you". Call the reader's domain users "your domain users" (or "your users"
when the context is already domain users). Do not call them "your
customers", "end users", or "email users".

The panel's UI is self-explanatory by design. The docs explain what the UI
cannot: the concepts, the invisible behavior, and the reasons behind the
defaults. The docs are not a click-by-click walkthrough.

## Who the page is for

These docs are for the account holder, the admin docs for the server
operator, and neither holds what only Elpan's developers need: that goes in
the panel's dev docs, elpan-panel `docs/`. Before you add something, ask
whether it is about how the holder manages their account. If it isn't, it
probably belongs to the admin docs or the dev docs.

Kept out of these docs: package names and versions; how the server does
its part (daemons, privhelpers, internal files and paths the holder never
touches, internal formats); timings and algorithms that change nothing the
holder does; the reasons one design was chosen over another, unless the
reason tells the holder what to do; anything only the server operator can
act on (link to the admin docs instead, or tell the holder to ask their
provider).

### Nothing only the developers need

Information that only helps the people who build Elpan (the panel's
developers, us) never goes in these docs, however accurate it is: put it in
the dev docs, elpan-panel `docs/`. If you are documenting a feature you
just built, most of what you know about it is of this kind.

### Nothing that will soon be obsolete

Document the product as it is and will stay. Leave out what stops being
true or useful within a release or two:

- a deprecation or a migration in progress (an algorithm, a key type, a
  format or a registration method being phased out) and the steps for it;
- a one-time event at an upgrade ("everyone is signed out once at the
  upgrade that brings …");
- "since release X", "no longer", "used to" history;
- a workaround for a defect about to be fixed.

If such a change needs telling, it belongs in the release notes or the
news, not here. Once a transition is over, the docs describe its end state
only.

## Voice

Write like an engineer explaining the panel to a colleague: plain, direct,
and short. Say what a thing is, what it does, and what to watch out for,
then stop. The model is [rekalogika.dev](https://rekalogika.dev).

- **Lead with the point.** Open a page or a section with one sentence that
  says what the thing is or what the guide gets you. A fragment is fine:
  "From a domain in your account to a website served over HTTPS."
- **Cut the throat-clearing.** No "This page explains", "It is important
  to understand", "Learn this idea first", "The last point explains
  something". Start with the idea.
- **Say it once.** Don't restate a sentence in other words, and don't end a
  section by summarizing it. If a table or list already says it, the prose
  doesn't repeat it.
- **Natural sentences.** Join closely related facts in one sentence instead
  of a string of short ones. Vary the length. A sentence that runs past
  about 30 words usually holds two ideas; split it.
- **Use pronouns.** Write "it", "they", "that" when the referent is clear.
  Don't repeat the noun just to be safe.
- **Plain words.** "use", not "utilize"; "set", not "configure" when either
  works; "need", not "require". Contractions are fine ("don't", "it's",
  "you'll"), and so are "e.g." and "i.e.".
- **Active voice** when who acts matters: "the panel rejects the message".
  Passive is fine when the actor is obvious or irrelevant: "your zones are
  signed with DNSSEC by default".
- **Imperatives for instructions.** "Open **Services**", not "You should
  open **Services**".
- **Fragments in lists.** List items and table cells can be noun phrases or
  short fragments without a full sentence ("Transaction support.",
  "The addresses that point its domain to this server.").
- **Concrete over abstract.** Give an example (`example.com`,
  `/wp-login.php`) instead of describing the general case at length.
- **No idioms that don't translate.** The docs are machine-translated, so
  avoid wordplay and culture-bound idioms. Ordinary technical phrasing
  ("out of the box", "under the hood") is fine.
- **Inform, don't exclaim.** State the fact and let it carry its own
  weight. No "Learn this first", "This is important", "Read this again",
  "Remember that". No exclamation marks.
- **Don't belittle.** No "simply", "just", "easy", "obviously",
  "of course".
- **Describe only what the panel does.** Don't warn about a mistake the
  panel doesn't let you make. Check the facts against the existing page,
  not against what seems plausible.

### Formatting

- Break a list of things into a **list**; break a comparison (settings and
  their effects, this against that) into a **table**.
- Use *italics* only when you introduce a term. Use **bold** for UI labels.
- Bold a term followed by a colon to define a set of terms in a list:
  "**Zone**: the container your domains live in."
- Before an irreversible step, put the warning before the instruction.

## Tone

- Respect the reader.
- Do not describe the obvious in the UI. Do not write "click the Save
  button to save". Say where a thing is one time, then explain what
  matters.
- Do not translate the UI's own words. No "The page says | What it means"
  table, and no list of statuses, badges, messages, buttons or columns
  whose explanation only says again what the label says ("**Expired**: the
  certificate has expired", "**2 of 3 domains**: you can add one more").
  It tells the reader they can't read. Explain a label only for what it
  doesn't show: a cause, a timing, a consequence, what to do next. If only
  some labels need that, write those in prose and leave the rest out. If
  the label itself is unclear, the fix is the label in elpan-panel, not a
  gloss in the docs.
- Concept first. Open each page with the purpose of the feature and the one
  or two facts that are not obvious. Give the details after that.
- State each default and its result plainly. "DMARC defaults to reject:
  mail that fails authentication is rejected, not quarantined."

**Asides hold the traps.** A caveat in the middle of a paragraph is a
caveat that nobody reads. Move it out, into one of Starlight's four kinds:

| Type | Use for |
| --- | --- |
| `:::danger` | Loss of data, loss of access, or a security hole. Irreversible. |
| `:::caution` | The common mistake. The thing that fails without a message. |
| `:::tip` | The shortcut, the recommended posture, where to look first. |
| `:::note` | A limit or an exception that you state one time, or the reason behind a design decision. |

Give each aside a title in brackets, such as
`:::caution[Reserved names]`, when the point fits into a phrase. Two or
three asides on a page is usually correct. A page where everything is
an aside emphasizes nothing.

## Terminology

Use UI labels word for word. The English source strings are in the code
(`packages/app-account/src/Menu/AccountMenu.php`, the controllers, and the
templates). They are not in the XLIFF files.

These are the core terms. Use them consistently:

| Term | Meaning |
| --- | --- |
| account | The hosting account. It is the thing that you sign in to the panel with. Bare "account" always means the hosting account, never a domain user or a domain address. |
| address | Any address on a mail-enabled domain (`DomainAddress`): a domain user, send-only address, group, forwarder, rejector, relayer, or mailing list. Use "domain address" when "address" alone could be mistaken for an IP address. |
| domain user | The owner of a mailbox (`DomainUser`). A domain user has a sign-in and OpenID Connect identity separate from your account. Short form "user" in a scoped context; never "email user", "domain account", or "host user". |
| sign-in portal | The auth app. Your domain users sign in there and manage their credentials. |
| domain | A DNS zone that you manage, for example `example.com`. |
| hostname | A single name such as `www.example.com`. It becomes useful when you attach a service to it. |
| service | A capability that is attached to a hostname: a website, mail, a DNS zone, or an identity provider. |
| app server | A program of yours that answers HTTP requests. The panel starts it on demand, stops it when idle, and is a reverse proxy in front of it. |
| mount | A rule that maps a URL path on your website to an app server, a port, or a directory. |
| send-only address | An address (`SendOnlyAddress`) that can send mail with an app password. It never receives mail and it cannot sign in. Never "send-only account". |
| app password | A credential for one application. A domain user creates it for a mail client, or you create it on a send-only address. |

## Titles and casing

Page titles, headings, and `_category_.json` labels are in **sentence
case**. Capitalize the first word. Capitalize nothing else except what
running prose capitalizes: proper nouns, product names, and acronyms. For
example: "Put a website online", "Spam filter", "DNS is managed for you".

A title that names a panel screen is the exception. It takes the UI label
word for word, with its Title Case. The terminology rule outranks the
casing rule, because a reader who matches a docs page to a menu entry is
better served by "File Manager" than by consistent casing. So: "File
Manager", "Task Scheduler", "Addresses", "Domain User Auth Log",
"Runtimes & Tools".

Word for word means word for word. The exemption applies only when the
title **is** the label. "MCP server" is not the label "Model Context
Protocol (MCP) Server", and "Mail clients & webmail" names no screen, so
both are sentence case. Check `packages/app-account/src/Menu/AccountMenu.php`
in elpan-panel. Do not assume that a title looks official enough to
qualify.

Sidebar categories are always sentence case. This includes the categories
that share a name with a menu section, such as "Domains & services". A
category is the docs' own organization. It is not a screen.

A title that describes a task is imperative, not an `-ing` form: "Delete
old mail", not "Deleting old mail".
A title that names a thing is a noun phrase: "Spam filter". The UI-label
exemption above outranks this rule.

## Structure

- One page for each feature or concept. Keep a page under approximately
  1,500 words.
- A page is `src/content/docs/<section>/<page>.md`. Its front matter holds
  `title` (shown as the page's heading: the body has no `#` heading of its
  own), `description` (search and SEO use it), and `sidebar: {order: N}`
  (its place in its section).
- A section is a directory with a `_category_.json` (`label`, and
  `position` among its siblings) and an index page: either an `index.md`
  of its own, or an `index.mdx` with the section's description and a card
  for each page in it (`<CategoryIndex />`).
- **Default hostnames.** `control.<server hostname>`,
  `accounts.<domain>` and `mail.<domain>` are
  defaults, not fixed names. Say "by default" where a page gives one as the
  address of something; an example ("such as", "e.g.") and a command need
  no such words. Say that a name can be changed only where the product has
  a way to change it.
- **Links.** Link another page of these docs by its file, relative to the
  page (`[text](../email/addresses.md#forwarder)`); the build turns it into the page's
  URL and fails on a missing page or heading. Link the other documentation
  sets with `docset:` and the path of the page there, never a URL
  (`[text](docset:admin/accounts/limits/)`): a white-labeled copy points them
  at its own sites (README.md, "White-labeling").
- **The product's name.** Name Elpan where the reader sees the name (the
  main page, the licence notice, a header such as `Elpan-Log-User`, a move
  to another Elpan server); otherwise say "the panel" or "the server", so a
  white-labeled copy has less to change.
- Link to a concept from a guide. Do not explain the concept again.

**The docs do not follow the panel's menu hierarchy.** The two answer
different questions, and each one is optimized for a different thing. The
menu is optimized to get you to a screen quickly. The docs are optimized to
explain a subject. Organize the pages by what a reader wants to understand,
at the highest level that still holds together. Do not organize them by
where the feature is in the UI, and do not make one docs category for each
menu category.

Where the two agree, that agreement is a convenience, not a constraint.
Where they disagree, the docs win. The panel has one **Applications** menu.
The docs split it into **Web hosting** (direct sites, app servers, mounts,
and access control), **Containers**, **Git features** (deployments from git
and the git server), and **Development** (databases, runtimes and tools, and
PHP). One name that covers both a website and a database describes neither
of them.

Use the UI label word for word when you name a screen, and say where the
screen is. A reader can then get from a page to the panel. That wayfinding
is the only purpose the mapping ever had.

## Translation

Starlight's i18n translates the site. Two rules keep pages translatable:

- Never depend on position. Do not write "as shown above" or "the image
  below". Screenshots come later and they can move.
- Do not put a UI string in the middle of a sentence in a way that breaks
  when a translator changes the label. Quote the label: select
  **Addresses**.

## Screenshots

Write each page so that it works without images. A screenshot
of the panel is a saved page that the build draws in the brand's theme: take
it with the `panel-screenshot` skill in `elpan-dev`, on a leased panel named
`server.test` with account `tambora` and domain `tambora-supply.test`
(**Tambora Supply**). It goes into `panel/screens/<name>.html`; the page links
`src/assets/screens/rendered/<name>.png` by its relative path. The reader may
see it in another brand's colours, so never refer to a colour in it. A
terminal's screenshot stays an image, in `src/assets/screens/`.
