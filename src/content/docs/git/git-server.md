---
title: Host a git server
description: "A git server of your own on your domain, for the members of your groups: git repositories with a web interface, issues, pull requests and packages. Making one, who can use it and who administers it, public repositories, signing in from git, container images and packages, what it uses of your account, and its backup."
sidebar:
  order: 6
---

A *git server* hosts git repositories at a hostname of yours, such as
`git.example.com`, with a web interface, issues, pull requests and a
package registry. Your domain users sign in to it with their address, and
you decide which of them by group. The program behind it is
[Forgejo](https://forgejo.org/), and [its documentation](https://forgejo.org/docs/latest/user/)
covers what you do inside it.

:::note
Your provider sets how many git servers your account can have. If the panel
says you can't create one, ask your provider.
:::

## Create one

1. On **Addresses**, make two [groups](../domain-users/groups.md): one for
   the people who use the git server, one for those who administer it. A
   group that you already have works as well.
2. On **Services**, select **Create Service**, then **Git Server**. Give it
   a hostname with no website on it, such as `git`.
3. Choose your groups under **Who can use it** and **Administrators**.

The hostname can't be changed later, because it's part of every
repository's address. To use another name, create another git server and
move the repositories to it.

## Who can use it

**You decide by group, not on the git server.** A member of a group under
**Who can use it** can sign in and create repositories; nobody else can
even sign in. A member of a group under **Administrators** can also manage
every user and repository. Being an administrator is enough: they don't
need to be in both.

- **Your panel sign-in doesn't work there.** The git server knows your
  domain users, not your hosting account. To use it yourself, put your own
  mailbox in the administrators' group.
- **Leaving the group ends everything.** Within a minute, a user taken out
  of the groups loses the web interface, git, and every access token they
  made. Their repositories stay, and they get everything back if you put
  them in again.
- **Groups in groups don't count.** A user must be a member of the chosen
  group itself.
- **A user made again is somebody new.** If you delete a domain user and
  make one again with the same address, the git server refuses their
  sign-in, because the address still belongs to the old user there. An
  administrator of the git server first deletes the old user, or gives it
  another address to keep its repositories.
- **The identity provider matters too.** Only the users of domains whose
  mail server uses the git server's **Identity Provider** can sign in.

:::caution[Administrators see private repositories]
An administrator of the git server can open every repository on it, private
ones included. Keep that group small.
:::

## Public repositories

**Public repositories** starts at **Not allowed**: everyone signs in before
they see anything. A repository marked public is then open to everyone who
can use the git server, and to nobody else.

With **Allowed**, a public repository can be read and cloned by anyone on
the internet. Private repositories stay private.

Container images and packages follow their owner and not a repository, so
allowing public repositories opens them too. See
[Who can pull an image](../containers/container-registry.md#who-can-pull-an-image).

:::caution[Before you allow them]
Every repository already marked public becomes readable to the world when
you allow public repositories. A repository made in the web interface
starts as private, but one made by a program through the git server's API is
public unless the program says otherwise.
:::

## Sign in from git

Git connects over HTTPS; there's no access over SSH. The address of a
repository has the form `https://git.example.com/alice/shop.git`, and its
page has it to copy.

| On the user's computer | How git signs in |
| --- | --- |
| [git-credential-oauth](https://github.com/hickford/git-credential-oauth) or [Git Credential Manager](https://github.com/git-ecosystem/git-credential-manager) | The browser opens, the user signs in as they do for their mailbox, and git remembers it. |
| Neither, or a program such as a build server | An access token from the user's **Settings**, **Applications** on the git server, in place of the password. |

The password of a mailbox doesn't work in git.

A user's name on the git server is the first part of their address: `alice`
for `alice@example.com`. If the name is taken, for example by an `alice` of
another of your domains, or is one the git server reserves, such as
`admin`, `user` or `api`, the domain is added to it: `admin@example.org`
becomes `admin-example.org`.

## Container images and packages

The git server is also a container registry, and a registry for npm,
Composer, Maven, PyPI and [other packages](https://forgejo.org/docs/latest/user/packages/).
For images, see [Container registry](../containers/container-registry.md):
pushing one, who can pull it, and running it on your account or elsewhere.

Packages follow the same rules as images: who can pull one depends on the
user or organization that owns it, and a program signs in with an access
token that has the **package** permission.

## What it uses of your account

The git server runs as your account, inside its memory and process limits,
and its data counts against your storage. It stops when nobody has used it
for a while and starts on the next request, which then takes a few seconds
longer.

It sends no email and doesn't run build jobs (Forgejo Actions). To put a
branch online on each push, use [Deploy from git](deploy-from-git.md).

## Backup and removal

The repositories, issues, pull requests, images and packages are in your home
directory, in the **Data directory** the git server's page shows, and each backup of the
home directory holds them. Don't change the files there by hand.

:::danger[Deleting the service deletes the repositories]
Unlike a website, a git server takes its data with it: deleting it deletes
every repository, issue, pull request, image and package on it. Clone or pull
what you want to keep first.
:::
