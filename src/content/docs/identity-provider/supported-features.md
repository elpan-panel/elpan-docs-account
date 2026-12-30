---
title: Supported features
description: "The OAuth 2.0 and OpenID Connect reference of the identity provider: endpoints, grants, request parameters, client authentication, signing and encryption algorithms, scopes and claims, authentication strength, logout, registration, and a chart of the specifications."
sidebar:
  order: 6
---

The compatibility reference for the identity provider: what an integrating
application can depend on.

:::tip
For a live provider, the discovery document at
`/.well-known/openid-configuration` gives the same facts in machine-readable
form.
:::

## Endpoints

Paths are relative to the provider's issuer, e.g.
`https://accounts.example.com`.

| Endpoint | Path | Name in the discovery document |
| --- | --- | --- |
| Discovery (OpenID Connect) | `/.well-known/openid-configuration` | |
| Discovery (OAuth 2.0 server metadata) | `/.well-known/oauth-authorization-server` | |
| Authorization | `/identity/authorize` | `authorization_endpoint` |
| Token | `/identity/token` | `token_endpoint` |
| UserInfo | `/identity/userinfo` | `userinfo_endpoint` |
| JWKS (signing keys) | `/identity/jwks.json` | `jwks_uri` |
| Device authorization | `/identity/device_authorization` | `device_authorization_endpoint` |
| Device verification (for people) | `/identity/device` | |
| End session (application-initiated logout) | `/identity/logout` | `end_session_endpoint` |
| Token revocation | `/identity/revoke` | `revocation_endpoint` |
| Token introspection | `/identity/introspect` | `introspection_endpoint` |
| Dynamic client registration | `/identity/register` | `registration_endpoint` |
| Registration management | `/identity/register/{client_id}` | |

The signing keys change from time to time. A new key is in the JWKS before
the old one leaves it, so choose the key by the token's `kid` and fetch the
JWKS again when you meet one you don't know.

## Grant types

| Grant | Value | Supported | Notes |
| --- | --- | --- | --- |
| Authorization code | `authorization_code` | Yes | The primary flow. |
| Refresh token | `refresh_token` | Yes | Needs the `offline_access` scope. |
| Device code | `urn:ietf:params:oauth:grant-type:device_code` | Yes | For clients with limited input. |
| Implicit | `implicit` | No | |
| Resource owner password | `password` | No | |
| Client credentials | `client_credentials` | No | The provider authenticates *users*. |
| Token exchange | `urn:ietf:params:oauth:grant-type:token-exchange` | No | |
| JWT bearer | `urn:ietf:params:oauth:grant-type:jwt-bearer` | No | JWTs authenticate a client, not a grant. |
| SAML 2.0 bearer | `urn:ietf:params:oauth:grant-type:saml2-bearer` | No | |
| CIBA | `urn:openid:params:grant-type:ciba` | No | |

## Authorization requests

**Response types:**

| Flow | Value | Supported |
| --- | --- | --- |
| Authorization code | `code` | Yes |
| Implicit | `token`, `id_token`, `id_token token` | No |
| Hybrid | `code token`, `code id_token`, `code id_token token` | No |

**Response modes:**

| Mode | Value | Supported |
| --- | --- | --- |
| Query string | `query` | Yes, the default |
| Form post | `form_post` | Yes |
| JARM | `jwt`, `query.jwt` | Yes |
| JARM, form post | `form_post.jwt` | Yes |
| Fragment | `fragment`, `fragment.jwt` | No |

JARM returns the response as a signed JWT, for an application that wants to
verify it. In every mode, the response carries the `iss` parameter ([RFC 9207](https://www.rfc-editor.org/rfc/rfc9207.html)), so a client can detect a mix-up attack.

**Request parameters** beyond the basic ones:

| Parameter | Supported | Notes |
| --- | --- | --- |
| `code_challenge`, `code_challenge_method` | Yes | PKCE with `S256`; `plain` is refused. Mandatory for a public client, optional for a confidential one. |
| `nonce` | Yes | Returned in the ID token. |
| `prompt` | Yes | `none`, `login`, `consent`, `select_account`. |
| `max_age` | Yes | Asks for the sign-in again when it's older. |
| `acr_values` | Yes | See [Authentication strength](#authentication-strength). |
| `resource` | Yes | Becomes the access token's audience ([RFC 8707](https://www.rfc-editor.org/rfc/rfc8707.html)). |
| `claims` | Partial | Only its `acr` member. |
| `request`, `request_uri` | No | No request objects (JAR) and no pushed requests (PAR). |
| `login_hint`, `ui_locales`, `display`, `id_token_hint` | No | Ignored. |

**Redirect URIs** match exactly. The one exception is the port of an
`http` URI on `127.0.0.1`, `[::1]` or `localhost`, which may differ, because
a program on the user's computer gets a free port each time ([RFC 8252](https://www.rfc-editor.org/rfc/rfc8252.html)).

## Client authentication

These methods work at the token, revocation, and introspection endpoints:

| Method | Client | Supported | Notes |
| --- | --- | --- | --- |
| `none` | Public | Yes | PKCE is then mandatory. |
| `client_secret_basic` | Confidential | Yes | HTTP Basic authentication. |
| `client_secret_post` | Confidential | Yes | Credentials in the body. |
| `client_secret_jwt` | Confidential | Yes | An assertion signed with the client secret. |
| `private_key_jwt` | Confidential | Yes | An assertion signed with the client's own key, from its registered `jwks` or `jwks_uri`. |
| `tls_client_auth`, `self_signed_tls_client_auth` | Confidential | No | |

An assertion, for either of the two JWT methods:

- has the client ID as both `iss` and `sub`
- has the issuer or the URL of one of these endpoints as `aud`
- expires (`exp`) within 5 minutes
- has a `jti` that is used once; a second use is refused

## Tokens

| Token | Lifetime | Format |
| --- | --- | --- |
| Authorization code, device code | 10 minutes | Opaque, used once. |
| ID token | 10 minutes | A signed JWT. |
| Access token | 1 hour | A signed JWT of type `at+jwt` ([RFC 9068](https://www.rfc-editor.org/rfc/rfc9068.html)), or an opaque token for a mail client, which is validated by introspection. |
| Refresh token | 1 month | Opaque. Each refresh returns a new one, and the old one stops working a minute later. |

**The ID token** carries these claims and those of the
[scopes](#scopes-and-claims) granted:

| Claim | Value |
| --- | --- |
| `iss` | The issuer. |
| `sub` | The user's stable identifier, the same for every application. |
| `aud` | The client ID. |
| `exp`, `iat` | When it expires, and when it was issued. |
| `sid` | The session, as logout names it. |
| `auth_time` | When the user signed in. |
| `nonce` | The request's, in the code flow. |
| `acr`, `amr` | How the user signed in: see [Authentication strength](#authentication-strength). |

**The access token** carries `iss`, `sub`, `aud`, `exp`, `iat`, `nbf`,
`jti`, `client_id`, `scope`, `sid`, and `email`. Its `aud` is the `resource`
the client asked for, or the client ID when it asked for none.

**Introspection** of an access token returns `active`, `token_type`,
`client_id`, `username`, `sub`, `iss`, `scope`, `aud`, `exp`, `iat`, `nbf`,
and `jti`. For a token that is unknown, expired or revoked, it's
`{"active": false}` and nothing else.

UserInfo and introspection answer in the format the application is set to:

| Response | Plain | Signed or encrypted |
| --- | --- | --- |
| UserInfo | `application/json` | `application/jwt` |
| Introspection | `application/json` | `application/token-introspection+jwt` ([RFC 9701](https://www.rfc-editor.org/rfc/rfc9701.html)) |

## Signing algorithms

| Algorithm | ID tokens | UserInfo, introspection, JARM | Client assertions |
| --- | --- | --- | --- |
| `RS256` | Yes, the default | Yes | `private_key_jwt` |
| `RS384`, `RS512` | No | No | `private_key_jwt` |
| `PS256` | Yes | Yes | `private_key_jwt` |
| `PS384`, `PS512` | No | No | `private_key_jwt` |
| `ES384` | Yes | Yes | `private_key_jwt` |
| `ES512` | No | No | `private_key_jwt` |
| `HS256`, `HS384`, `HS512` | No | No | `client_secret_jwt` |
| `EdDSA`, `Ed25519` | No | No | No |
| `none` | No | No | No |

You choose the algorithm per application. UserInfo and introspection are
plain JSON until you choose one; JARM is signed with `RS256` until then.
Access tokens and logout tokens are always `RS256`.

:::note[No keys on P-256]
A client key on the P-256 curve, which `ES256` needs, is refused when you
enter it or a client registers with it. Use a key on P-384 or P-521, or an
RSA key.
:::

## Encryption algorithms

UserInfo, introspection and JARM responses can be encrypted to a key in the
application's `jwks` or `jwks_uri`. ID tokens and access tokens can't.

| Key management (`alg`) | Key |
| --- | --- |
| `RSA-OAEP`, `RSA-OAEP-256` | RSA |
| `ECDH-ES`, `ECDH-ES+A128KW`, `ECDH-ES+A192KW`, `ECDH-ES+A256KW` | Elliptic curve |
| `A128KW`, `A192KW`, `A256KW` | Symmetric |

For the content (`enc`): `A128CBC-HS256`, `A192CBC-HS384`, `A256CBC-HS512`,
`A128GCM`, `A192GCM`, and `A256GCM`.

A response that is both signed and encrypted is signed first.

## Scopes and claims

A scope's claims are in the ID token and at the UserInfo endpoint. A claim
the user has no value for is left out.

| Scope | Claim | Value |
| --- | --- | --- |
| `openid` | `sub` | The user's stable identifier. |
| `profile` | `name` | The full name. |
| | `nickname` | The nickname. |
| | `preferred_username` | The user's email address. |
| | `picture` | The URL of the profile picture. |
| | `website` | The user's website. |
| | `gender` | The gender. |
| | `birthdate` | As `YYYY-MM-DD`. |
| | `zoneinfo` | The time zone, e.g. `Asia/Singapore`. |
| | `locale` | The language as a tag, e.g. `id-ID`. |
| `email` | `email` | The user's email address. |
| | `email_verified` | Always `true`: the mailbox is on your own server. |
| `address` | `address` | An object with `formatted`, `street_address`, `locality`, `region`, `postal_code`, and `country`. |
| `phone` | `phone_number` | The phone number. |
| | `phone_number_verified` | Always `false`: nothing verifies the number. |
| `offline_access` | | None. It gives refresh tokens. |
| `elpan:identities` | `elpan:identities` | The addresses the user can send as, as a list of `{email, name}`. |
| `elpan:groups` | `elpan:groups` | The addresses of the [groups](../domain-users/groups.md) the user belongs to, as a list. |

`given_name`, `family_name`, `middle_name`, `profile`, and `updated_at` are
never sent.

Other scopes release no claims. They give access to the user's mailbox:

| Scope | Gives |
| --- | --- |
| `urn:ietf:params:oauth:scope:mail` | Mail, for a [mail client](../domain-users/mail-clients-and-webmail.md). |
| `urn:ietf:params:oauth:scope:contacts` | Contacts. |
| `urn:ietf:params:oauth:scope:calendars` | Calendars. |
| `mailbox:mcp:read`, `mailbox:mcp:organize`, `mailbox:mcp:send` | The mailbox, for an [AI app](../ai/connect-a-mailbox.md). |

:::note
An application's [scope policy](scopes-and-consent.md) decides which scopes
it can actually receive.
:::

:::caution[Identify a user by `sub`, not by the email address]
Store `iss` and `sub` together as the user's key. An address can be given to
somebody else after a user is deleted; a `sub` is not used again.
:::

:::tip[Groups as roles]
An application can map each group to a role, e.g. every member of
`admins@example.com` is an administrator. You then grant the role by adding
the person to the group in the panel; the application re-reads the
membership at each sign-in.

The claim name contains a colon. Software that reads claims with a path
expression such as JMESPath needs it quoted: `"elpan:groups"`.
:::

## Authentication strength

An application asks for a strength with `acr_values` or the `acr` claim
member, then reads back what the user used:

| `acr` | Meaning | Possible `amr` values |
| --- | --- | --- |
| `1` | Single factor | `pwd` |
| `2` | Multi-factor | `pwd` + `otp` + `mfa`, or `pwd` + `mca` + `mfa` |
| `phr` | Phishing-resistant | `swk`, a synchronizing passkey |
| `phrh` | Phishing-resistant, hardware-protected | `hwk`, a hardware-bound passkey such as a security key |

- `mca` means the user approved the sign-in on one of their
  [devices](../domain-users/the-sign-in-portal.md#devices), a second
  channel. It's not phishing-resistant.
- `mfa` is added whenever more than one distinct method was involved,
  including a password session later strengthened by a passkey.
- A passkey's WebAuthn Backup Eligibility flag decides between `phr` and
  `phrh`. A key that can never leave its authenticator reports `phrh` and
  `hwk`; a synchronizing passkey reports `phr` and `swk`.

**The provider asks for more; it doesn't refuse.** A user who signs in
below the requested level gets a passkey challenge if they enrolled a
passkey, otherwise a one-time code challenge. When an application asks for
multi-factor and the user has no second factor at all, the provider takes
them through authenticator-app enrollment on the spot.

The `unmet_authentication_requirements` error ([RFC 9470](https://www.rfc-editor.org/rfc/rfc9470.html)) is returned only
when no such step can satisfy the request, e.g. `phrh` requested from a
user with no hardware-bound passkey.

`prompt=none`, `prompt=login`, `prompt=consent`, `prompt=select_account`,
and `max_age` are supported, for silent and forced re-authentication. The
forced re-authentication page also lets a different user sign in, and
`prompt=select_account` always shows the consent screen with its
**Sign in as another user**.

When the user cancels the consent screen, the application gets the
`access_denied` error with its `state`, in the response mode it asked for.

:::note[The trusted-device shortcut never satisfies an `acr_values` request]
A user who selects **Trust this device for 30 days** at sign-in skips
the one-time code prompt, and their session honestly reports `acr: "1"`.
An application asking for `2` still gets a real challenge.
:::

## Logout

| Method | Supported | Notes |
| --- | --- | --- |
| Application-initiated | Yes | At the end-session endpoint, with `id_token_hint`, `client_id`, `post_logout_redirect_uri`, and `state`. The redirect URI must be registered. |
| Back-channel | Yes | A signed logout token of type `logout+jwt`, carrying `sub` and `sid`, goes to each application that registered a URI for it. |
| Front-channel | Yes | The logout page holds a frame per application, with `iss` and `sid` for one that asks for them. |
| Session management (`check_session_iframe`) | No | |

When a user signs out of the portal, their sessions end across the
applications.

:::note[When the user is asked to confirm]
A logout with a valid `id_token_hint` happens at once. The hint is valid as
long as the ID token is, 10 minutes, so an application that sends an older
one, or none, sends its user to a page that asks them to confirm.
:::

## Registration without the panel

| Method | Supported | Notes |
| --- | --- | --- |
| Client ID Metadata Documents | Yes | The client ID is the HTTPS URL of a document that describes the client. |
| Dynamic registration ([RFC 7591](https://www.rfc-editor.org/rfc/rfc7591.html)) | Yes | Always on, with no initial access token. |
| Registration management ([RFC 7592](https://www.rfc-editor.org/rfc/rfc7592.html)) | Yes | Read, update and delete, with the registration access token issued at creation. |

A dynamically registered client can use only the code and refresh grants,
and its redirect URIs can only be on the user's own device: a loopback
address, or a scheme of its own such as `com.example.app:/callback`. The
limits on both methods are in
[Dynamic registration](dynamic-registration.md).

## Specifications

**OpenID Connect:**

| Specification | Supported | Notes |
| --- | --- | --- |
| [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html) | Yes | The code flow. |
| [OpenID Connect Discovery 1.0](https://openid.net/specs/openid-connect-discovery-1_0.html) | Yes | |
| [OpenID Connect Dynamic Client Registration 1.0](https://openid.net/specs/openid-connect-registration-1_0.html) | Partial | The metadata of the features on this page. |
| [OpenID Connect RP-Initiated Logout 1.0](https://openid.net/specs/openid-connect-rpinitiated-1_0.html) | Yes | |
| [OpenID Connect Back-Channel Logout 1.0](https://openid.net/specs/openid-connect-backchannel-1_0.html) | Yes | |
| [OpenID Connect Front-Channel Logout 1.0](https://openid.net/specs/openid-connect-frontchannel-1_0.html) | Yes | |
| [OpenID Connect Session Management 1.0](https://openid.net/specs/openid-connect-session-1_0.html) | No | |
| [OAuth 2.0 Form Post Response Mode](https://openid.net/specs/oauth-v2-form-post-response-mode-1_0.html) | Yes | |
| [OAuth 2.0 Multiple Response Types](https://openid.net/specs/oauth-v2-multiple-response-types-1_0.html) | No | |
| [JWT Secured Authorization Response Mode (JARM)](https://openid.net/specs/oauth-v2-jarm.html) | Yes | |
| [Pairwise subject identifiers](https://openid.net/specs/openid-connect-core-1_0.html#PairwiseAlg) | No | Every application gets the same `sub`. |
| [Client-Initiated Backchannel Authentication (CIBA)](https://openid.net/specs/openid-client-initiated-backchannel-authentication-core-1_0.html) | No | |
| [FAPI 2.0 Security Profile](https://openid.net/specs/fapi-security-profile-2_0.html) | No | |
| [Shared Signals Framework](https://openid.net/specs/openid-sharedsignals-framework-1_0.html) and [CAEP](https://openid.net/specs/openid-caep-1_0.html) | No | |
| [OpenID Connect for Identity Assurance 1.0](https://openid.net/specs/openid-connect-4-identity-assurance-1_0.html) | No | |

**OAuth 2.0:**

| Specification | Reference | Supported | Notes |
| --- | --- | --- | --- |
| OAuth 2.0 | [RFC 6749](https://www.rfc-editor.org/rfc/rfc6749.html) | Yes | The code and refresh grants. |
| Bearer tokens | [RFC 6750](https://www.rfc-editor.org/rfc/rfc6750.html) | Yes | In the `Authorization` header. |
| Token revocation | [RFC 7009](https://www.rfc-editor.org/rfc/rfc7009.html) | Yes | Ends the whole grant, refresh token included. |
| Assertion framework, JWT profile | [RFC 7521](https://www.rfc-editor.org/rfc/rfc7521.html), [RFC 7523](https://www.rfc-editor.org/rfc/rfc7523.html) | Partial | For client authentication, not as a grant. |
| Dynamic client registration | [RFC 7591](https://www.rfc-editor.org/rfc/rfc7591.html) | Yes | |
| Registration management | [RFC 7592](https://www.rfc-editor.org/rfc/rfc7592.html) | Yes | |
| Client ID Metadata Documents | [IETF draft](https://datatracker.ietf.org/doc/draft-ietf-oauth-client-id-metadata-document/) | Yes | |
| PKCE | [RFC 7636](https://www.rfc-editor.org/rfc/rfc7636.html) | Yes | `S256` only. |
| Token introspection | [RFC 7662](https://www.rfc-editor.org/rfc/rfc7662.html) | Yes | |
| Authentication method references | [RFC 8176](https://www.rfc-editor.org/rfc/rfc8176.html) | Yes | |
| Native applications | [RFC 8252](https://www.rfc-editor.org/rfc/rfc8252.html) | Yes | |
| Server metadata | [RFC 8414](https://www.rfc-editor.org/rfc/rfc8414.html) | Yes | |
| Device authorization grant | [RFC 8628](https://www.rfc-editor.org/rfc/rfc8628.html) | Yes | |
| Token exchange | [RFC 8693](https://www.rfc-editor.org/rfc/rfc8693.html) | No | |
| Mutual TLS | [RFC 8705](https://www.rfc-editor.org/rfc/rfc8705.html) | No | |
| Resource indicators | [RFC 8707](https://www.rfc-editor.org/rfc/rfc8707.html) | Yes | |
| JWT access tokens | [RFC 9068](https://www.rfc-editor.org/rfc/rfc9068.html) | Yes | |
| JWT-secured authorization requests (JAR) | [RFC 9101](https://www.rfc-editor.org/rfc/rfc9101.html) | No | |
| Pushed authorization requests (PAR) | [RFC 9126](https://www.rfc-editor.org/rfc/rfc9126.html) | No | |
| Issuer identification | [RFC 9207](https://www.rfc-editor.org/rfc/rfc9207.html) | Yes | |
| Rich authorization requests | [RFC 9396](https://www.rfc-editor.org/rfc/rfc9396.html) | No | |
| Proof of possession (DPoP) | [RFC 9449](https://www.rfc-editor.org/rfc/rfc9449.html) | No | |
| Step-up authentication | [RFC 9470](https://www.rfc-editor.org/rfc/rfc9470.html) | Yes | |
| JWT introspection responses | [RFC 9701](https://www.rfc-editor.org/rfc/rfc9701.html) | Yes | |
