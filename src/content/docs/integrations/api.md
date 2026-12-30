---
title: REST API
description: Automate your account from a script or an integration with the REST API, using the scoped API keys that you create and revoke, within the account's allowance of requests.
sidebar:
  order: 1
---

The **Integrations** page is the way into your account for a program. It
offers two interfaces over one set of operations, and every action passes
the same validation as the panel interface.

| Interface | For | Authenticated with |
| --- | --- | --- |
| **REST API**, this page | Your scripts and integrations. | **API keys** that you create. |
| **[MCP server](../ai/mcp-server.md)** | AI tools. | OAuth, with no key at all. |

Both reach everything the panel manages: databases, app servers, websites
and mail domains, addresses (domain users, send-only addresses, forwarders,
groups, rejectors, relayers, and mailing lists), DNS records, containers,
files, shares, OIDC applications, and the mail logs.

:::tip
The live **API reference** (**Integrations → API Documentation**) comes
from the server itself, so it's always the authoritative list.
:::

## API keys

Create a key under **Integrations → API Keys**, with:

- a **name**, so you know which script it belongs to,
- a set of **scopes**, and
- an optional **expiry**.

:::danger[The full key is shown once]
It looks like `epat_…`. Put it in your integration right away; after that
the panel shows only its start.

- If you **lose** a key, create a new one.
- If a key **leaks**, press **Revoke**. That's immediate and permanent.
:::

:::tip
The list shows each key's last use. Revoke one that nobody has used for
months.
:::

A scope has the form `resource:access`, e.g. `database:readonly` or
`appserver:readwrite`, plus two umbrella scopes, `all:readonly` and
`all:readwrite`. Write access includes read access.

:::caution[Give each integration the smallest scope that works]
A monitoring script needs `all:readonly`, not `all:readwrite`. A key with
`all:readwrite` and no expiry has the same power as your account.
:::

A call carries the key as a bearer token:

```bash
curl -H "Authorization: Bearer epat_..." \
  https://control.srv1.kerinci-data.test/api/v1/databases
```

## What the API looks like

The REST API follows [JSON:API](https://jsonapi.org/), so every response
has the same predictable shape, whatever the endpoint:

- what you asked for is under `data`,
- its fields under `attributes`, and
- its links to other things under `relationships`.

```json
{
  "data": [
    {
      "type": "databases",
      "id": "019dd…",
      "attributes": { "databaseName": "myaccount_blog" },
      "links": { "self": "/api/v1/databases/019dd…" }
    }
  ],
  "links": { "self": "/api/v1/databases" }
}
```

Four things to know before writing code against it:

- **A write sends the same shape back.** To create a database, post
  `{"data": {"type": "databases", "attributes": {…}}}` with
  `Content-Type: application/vnd.api+json`.
- **A field the endpoint doesn't know is refused** with a `422` that names
  it, so a misspelled one never passes for a change. An edit can carry the
  read-only fields you got when you read the thing, and they change
  nothing; only the services, DNS records, the sign-in page's style and
  the account's mail policy refuse those too.
- **A long list comes in pages.** Follow `links.next` until it no longer
  appears. Don't build page numbers yourself: the cursors are opaque, and
  the link already carries the filter you applied.
- **Errors come as a list.** A failed request answers with an `errors`
  array, one entry per problem, each naming its field, so a form with two
  bad values reports both at once. Decide on the HTTP status code, not
  the message text.

:::tip[A name works where an id works]
Most paths accept a human-readable name as well as an id:
`/api/v1/addresses/alice@example.com` (and `/api/v1/domain-users/alice@example.com`
or `/api/v1/send-only-addresses/noreply@example.com`) works the same as the
UUID. So most scripts need no lookup first.
:::

## How many requests you can make

Your account has one allowance of requests, shared by all its API keys,
its MCP clients and anything else that uses a key or a token. Making more
keys doesn't give you more requests. Your own use of the panel in a
browser doesn't count.

The allowance holds 5,000 requests and refills by 500 every 15 minutes,
about 2,000 an hour over a long run. A short burst can use the whole
allowance at once. When it's empty, a request is answered with
`429 Too Many Requests` and a `Retry-After` header: wait that many seconds
and try again.

## Where the features' endpoints are described

Some pages of these docs describe the endpoints of their feature, e.g.
[Deploy from git](../git/deploy-from-git.md),
[Webhooks](webhooks.md) and
[Browser verification](../web-hosting/browser-verification.md#from-a-script-or-the-assistant).
The live API reference has them all.

## When to use MCP instead

When an AI tool calls your account, rather than code you wrote, connect
it to the [MCP server](../ai/mcp-server.md). It offers the same
operations, authenticates over OAuth with no key to store, and describes
each operation to the model so it can choose the right one.

:::note
API keys and MCP connections are separate credential systems. Revoke an
MCP client under **Integrations → OAuth → Connected apps**, not on the
API Keys page.
:::
