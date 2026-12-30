---
title: Dynamic hosts
description: "A name in your domain that follows a device's changing address. Where the device sends its updates, setting up curl, ddclient, OpenWRT, MikroTik and pfSense, IPv4 and IPv6, carrier-grade NAT, how soon a change shows, how often to update, and a new password."
sidebar:
  order: 2.5
---

A name in one of your domains, e.g. `home.example.com`, that follows the
address of a device on a line whose address changes: a router at home, a
server at the office, a camera recorder. The device tells the panel its
address over the DynDNS2 protocol, the one most routers and dynamic DNS
clients already speak, and the panel publishes it as the name's A and AAAA
records.

Create one on **Services**: select the zone, then **Create Service** and
**Dynamic Host**. Type the device's password in **Password**, or leave it
empty and the panel makes one and shows it once, in the dialog that
follows. The panel doesn't show a password again, neither one you chose
nor one it made; the service page keeps everything else the device needs.

- The name has no address until the device's first update. Its records
  have a TTL of 60 seconds and are
  [generated](dns-records.md#generated-records): you change them from the
  device, not on **DNS Records**.
- The name is the device's: a website or any other service that publishes
  the name's own address can't share it, and neither can a CNAME. A
  **Mail** service can. `you@home.example.com` then works as on any
  domain, and its mail comes to this server whatever the device's address.
- `mta-sts.<domain>` can't be one while the domain has a Mail service:
  sending servers fetch the domain's
  [MTA-STS policy](../email/sender-verification.md#mta-sts) there, from
  this server.
- `autoconfig.<domain>` and `autodiscover.<domain>` can be one, but mail
  apps and Outlook look there for the domain's
  [settings](../domain-users/mail-clients-and-webmail.md#automatic-configuration),
  and they no longer find them there once the name is the device's.
- The domain's DNS must be published by the panel: here, at Cloudflare or
  on another PowerDNS server. A dynamic host can't follow its address on a
  domain whose records you copy by hand to another DNS host, nor at deSEC,
  which keeps a record for at least an hour where a dynamic host's last a
  minute; the panel refuses one there.

## What the device needs

The device takes an **Update URL** as its server or URL, the hostname as
its username, and the password; where it asks for a protocol, DynDNS2, or
a "custom" provider with a URL.

A password you choose has at least 8 characters: letters, digits and
punctuation, with no spaces. Where it goes into a URL, as in the OpenWRT
`update_url` or `https://<username>:<password>@…`, write `@`, `:`, `/`,
`?`, `#`, `%` and other punctuation in it percent-encoded, e.g. `%40` for
`@`. Letters, digits and `-` `.` `_` `~` need no encoding.

The update URL is `/nic/update` on your account's identity provider (by
default `accounts.<domain>`) or on its mail server (by default
`mail.<domain>`), on any of your domains; the service page lists the ones
you have. Both answer over HTTPS and over plain HTTP, without a redirect.
Use HTTPS when the device can. Over HTTP the password crosses the network
readable, though it lets whoever reads it move this one name and nothing
else.

A request may say two things:

- `hostname=home.example.com`: the name. Without it, the username is.
- `myip=`: the address, or an IPv4 and an IPv6 joined by a comma. Without
  it, or with `myip=auto`, the panel takes the address the request comes
  from, which sets only the record of that family.

:::tip[Moving from another provider]
If your devices update `http://mail.<domain>/nic/update` with the hostname
as the username, your provider can import each name with the password the
device already has. Once the domain is on this server, the devices keep
working with no change, and the **Password** row says the password is your
previous provider's.
:::

## Set up a client

The examples use `home.example.com`, `accounts.example.com` and
`<password>`; take yours from the service page.

### curl

```sh
curl -u 'home.example.com:<password>' \
  'https://accounts.example.com/nic/update?hostname=home.example.com'
```

It answers `good 203.0.113.7` when the address changed and
`nochg 203.0.113.7` when it didn't. From cron, every five minutes:

```
*/5 * * * * curl -sS -u 'home.example.com:<password>' 'https://accounts.example.com/nic/update' >/dev/null
```

### ddclient

ddclient 3.11 or later, in `ddclient.conf`:

```
daemon=300
ssl=yes
protocol=dyndns2
usev4=webv4
usev6=webv6
server=accounts.example.com
login=home.example.com
password=<password>
home.example.com
```

`usev4=webv4` and `usev6=webv6` ask a web service for the line's public
addresses, and ddclient sends both in one request. Leave out `usev6` on a
line with no IPv6. ddclient sends an update only when an address changes.

### OpenWRT

With ddns-scripts, in `/etc/config/ddns`:

```
config service 'home_ipv4'
	option enabled '1'
	option update_url 'https://[USERNAME]:[PASSWORD]@accounts.example.com/nic/update?hostname=[DOMAIN]&myip=[IP]'
	option domain 'home.example.com'
	option lookup_host 'home.example.com'
	option username 'home.example.com'
	option password '<password>'
	option interface 'wan'
	option ip_source 'network'
	option ip_network 'wan'
```

For IPv6, add a second section with `option use_ipv6 '1'` and `wan6` for
`interface` and `ip_network`. Then run `/etc/init.d/ddns restart`. An
`https://` URL needs a wget or curl with HTTPS support on the router; where
there's none, use `http://`.

### MikroTik RouterOS

A script, named e.g. `ddns-home` (`/system script`; in WinBox, System →
Scripts), that sends the WAN interface's address:

```
:local ip [/ip address get [find interface="ether1"] address]
:set ip [:pick $ip 0 [:find $ip "/"]]
/tool fetch url=("https://accounts.example.com/nic/update?myip=" . $ip) user="home.example.com" password="<password>" output=none
```

Replace `ether1` with the WAN interface, e.g. `pppoe-out1`. Then run it
every five minutes:

```
/system scheduler add name=ddns-home interval=5m on-event=ddns-home
```

### pfSense

In Services → Dynamic DNS, add an entry:

| Field | Value |
| --- | --- |
| Service Type | Custom |
| Interface to monitor | WAN |
| Username | `home.example.com` |
| Password | `<password>` |
| Update URL | `https://accounts.example.com/nic/update?hostname=home.example.com&myip=%IP%` |
| Result Match | `good %IP%\|nochg %IP%` |

For IPv6, add a second entry with the Service Type Custom (v6) and the
same values.

## IPv4 and IPv6

A device on a dual-stack line sends both addresses, either in one request
(`myip=203.0.113.7,2001:db8::7`) or in one request per family (curl `-4`
and `-6`, two OpenWRT sections, two pfSense entries). Either works within
the limits below.

:::note[An address stays until replaced]
A request that sends one family leaves the other family's address as it
was. A line that loses its IPv6 keeps its old AAAA record published; to
clear it, delete the dynamic host and create it again.
:::

## Carrier-grade NAT

Many home and mobile lines give the router a shared address in
`100.64.0.0/10` (`100.64.0.0` to `100.127.255.255`). Connections from the
internet can't reach a device behind it, so a dynamic host can't either.
What you see depends on which address the client sends:

- **The router's own address**: the update is refused, and the service
  page shows it under **Last Refused Update**. The client gets `dnserr`,
  which ddclient logs as a DNS error. OpenWRT doesn't send such an address
  at all, and logs "No or private or invalid IP".
- **The address the request comes from**, or one a web service reports
  (ddclient's `webv4`): the update is accepted with the carrier's shared
  public address. The name resolves, but nothing connects.

If the router's WAN address is in that range, ask the ISP for a public
IPv4 address, or use IPv6 if the line has it, which carrier-grade NAT
doesn't affect. Otherwise run what you want to reach, and its client, on a
line whose address is public.

## When a change shows

The panel publishes a change within seconds. A resolver that cached the
old address keeps it for up to a minute, the records' TTL.

A new name takes longer for a resolver that asked for it before the first
update: it cached the answer "no such name" and keeps it for up to five
minutes. The same goes for a first IPv6 address, which a resolver that
asked for the AAAA record before can miss for up to five minutes.

## How often to update

Every five minutes is enough. Most clients send only when the address
changes; one that sends at every check, as the curl and MikroTik examples
do, gets `nochg`, which changes nothing.

The panel limits each dynamic host to one request every 30 seconds and one
change of address a minute, with two in a row allowed so that a device can
send IPv4 and IPv6 apart. A request over either limit gets `abuse` and
changes nothing; the next one after the interval is answered as usual.
Five wrong passwords for a name within a minute make that name answer
`abuse` to the same address, the right password included, until the
minute is over.

While your account is suspended or otherwise not active, every update with
the right password gets `abuse` too, and the name keeps the address it
had. Updates work again once the account is active; ask your hosting
provider why it isn't.

| Reply | What to do |
| --- | --- |
| `badauth` | Check the password, and that the username is the hostname. |
| `nohost` | Use a URL from the service page: another account's update URL doesn't know your names. Check the hostname too. |
| `dnserr` | See **Last Refused Update** on the service page. |
| `911` | The panel couldn't save the address. Retry later. |

## A new password

On the service page, **Change Password** sets a password you choose, and
**Generate Password** has the panel make one and show it once. Use either
when the password is lost, when it may have leaked, or to replace a
password imported from your previous provider. The old one stops working
at once; give the new one to every device that updates the name.

## Watch the changes

Each change of address is a [webhook](../integrations/webhooks.md)
event, `dns.dynamic_host.updated`, with the addresses before and after.

## From a script or an AI tool

The [REST API](../integrations/api.md) does the same with an API
key: `dns:readwrite` to create, change and delete, `dns:readonly` to read.

| Method and path | What |
| --- | --- |
| `GET /api/v1/dynamic-hosts`, `GET /api/v1/dynamic-hosts/{id}` | The dynamic hosts. `{id}` may be the name. |
| `POST /api/v1/dynamic-hosts` | Create one: `{"data": {"type": "dynamic-hosts", "attributes": {"hostname": "home.example.com"}}}`, with `"password"` among the attributes to set one you chose. Answers `201` with `username`; without a `password`, also the one the panel made and `fullUpdateUrls`, once. |
| `PATCH /api/v1/dynamic-hosts/{id}` | Change the password: `"password"` for one you chose, or `"regeneratePassword": true` for one the panel makes, which the answer holds, once. Not both. `"note"` changes the note. |
| `DELETE /api/v1/dynamic-hosts/{id}` | Delete it. |

The [MCP server](../ai/mcp-server.md) has the same as `dynamic-host_list`,
`dynamic-host_view`, `dynamic-host_create`, `dynamic-host_edit` and
`dynamic-host_delete`.
