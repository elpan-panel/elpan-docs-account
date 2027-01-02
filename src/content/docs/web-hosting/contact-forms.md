---
title: Contact forms
description: "A contact form on any of your websites, without a mail script: post the form to an address the server answers on every website, and the messages arrive in your mailbox."
sidebar:
  order: 5
---

A contact form on any of your websites, without a mail script. The server
answers `/.well-known/elpan/form` on every website you have: point a form
there, and what visitors send arrives in your mailbox.

It works for a plain HTML site, the output of a static site generator, and
an [app server](app-servers.md) alike. A form with a handler of its own,
such as a WordPress form plugin's, doesn't use it and keeps its own
settings. The form [AI Site Builder](../ai/site-builder/publish.md#contact-forms)
adds to a site posts here too.

## Add the form

```html
<form action="/.well-known/elpan/form" method="post">
  <label>Name <input name="name" autocomplete="name" required></label>
  <label>Email <input name="email" type="email" autocomplete="email" required></label>
  <label>Message <textarea name="message" rows="6" required></textarea></label>

  <!-- For bots: a visitor never sees or fills this field. -->
  <div style="display: none">
    <label>Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label>
  </div>

  <input type="hidden" name="_subject" value="A question from the website">
  <input type="hidden" name="_next" value="/thank-you.html">
  <button>Send</button>
</form>
```

Name the fields as you like: each one is in the message, under its name.
These names have a meaning of their own, and all of them are optional:

| Field | What it does |
| --- | --- |
| `email` | When it holds an email address, replying to the message answers the visitor. |
| `_subject` | The subject of the message. |
| `_next` | The page the visitor sees after sending, on the same website. Without it, the server shows a short thank-you page. |
| `website` | A trap for bots. A message that fills it is dropped, and the sender is told it was sent. |

:::caution[Don't ask for a website in a field named website]
A visitor who fills it in gets the thank-you page, and you get nothing. Use
another name, such as `homepage`.
:::

## Where the messages go

To the website's **Form messages go to** setting, one of your own mailboxes.
By default it's the first of your mailboxes on the website's domain, or your
[System Mailbox](../email/system-mailbox.md) when the domain has none.
Change it on the website's **General** tab under **Services** ([Website
settings](../domains-and-services/services.md#form-messages-go-to)). The
page can't choose the recipient, so nobody can use your form to send mail to
others.

A form sent from the website's [preview
URL](../domains-and-services/services.md#preview-url) goes to the same
mailbox, marked as a preview in the subject.

## Limits

- **Same website only.** The page with the form has to be on the hostname it
  posts to. A form on another site is refused, and so is one on a page that
  sends `Referrer-Policy: no-referrer`.
- **Text only.** No file uploads, and no field that sends several values
  under one name with `[]`.
- **Size.** 20 fields, 5,000 characters in each, and 32 KB in all.
- **Rate.** 5 messages in 10 minutes from one visitor, 50 a day from one
  website, and 200 a day from your account.

## Send it from JavaScript

With `Accept: application/json`, the answer is JSON instead of a page:
`{"ok": true}`, or `{"ok": false, "error": "…"}` with an HTTP error status.

```js
const response = await fetch('/.well-known/elpan/form', {
  method: 'POST',
  headers: { Accept: 'application/json' },
  body: new FormData(form),
});
const { ok, error } = await response.json();
```

| `error` | Why |
| --- | --- |
| `invalid` | No field is filled in, or there are too many fields or too long a value. |
| `too-large` | More than 32 KB. |
| `too-many` | Over one of the rate limits. |
| `origin` | The page is on another hostname, or hides where it is. |
| `not-found` | No active website of yours has this hostname. |
| `unavailable` | The server couldn't send the message. Try again later. |
