---
title: Container registry
description: "Keep your own container images on your domain: a git server on your account is also a container registry. Pushing an image, who can pull it, pulling it from another server, running it on your account, and removing old versions."
sidebar:
  order: 5
---

A [git server](../git/git-server.md) on your account is also a container
registry. Build an image on your computer or in CI, push it to
`git.example.com`, and run it on your account or on any other host.

There's nothing to turn on: every git server has it. If you don't have one
yet, [create one](../git/git-server.md#create-one). The registry's users are
the git server's, so to push an image yourself, put your own mailbox in one of
its groups.

## Push an image

An image belongs to a user or to an organization on the git server, and its
name starts with theirs:

```bash
docker login git.example.com
docker tag shop:1.4 git.example.com/alice/shop:1.4
docker push git.example.com/alice/shop:1.4
```

`podman` takes the same commands. The username is the user's name on the git
server, and the password is an access token from their **Settings**,
**Applications**. The token's **package** permission decides what it can do:
**Read** pulls, **Read and write** pushes too.

## Who can pull an image

An image has no visibility of its own, and linking it to a private repository
doesn't make it private. What counts is who owns it:

| Owner of the image | Who can push | Who can pull |
| --- | --- | --- |
| A user | That user | Everyone who can use the git server |
| An organization that isn't private | Its owners, and its teams with write access to packages | Everyone who can use the git server |
| A private organization | Its owners, and its teams with write access to packages | Every member, whatever their team may do |

:::caution[Public repositories open images to the world]
With **Public repositories** set to **Allowed** on the git server, anyone on
the internet can pull the images of every user and every public organization
without signing in. Keep the ones that must stay private in a private
organization.
:::

## Run an image on your account

Sign in once in the [terminal](../system/terminal.md) or over
[SSH](../system/ssh.md), and save the sign-in in your home directory:

```bash
mkdir -p ~/.config/containers
podman login --authfile ~/.config/containers/auth.json git.example.com
```

A [container](create-a-container.md) with the image
`git.example.com/alice/shop:1.4` then pulls it by itself.

## Pull from another server

A token belongs to a user and opens every image that user can pull, so don't
put your own on a server. Make a domain user for it, e.g.
`deploy@example.com`, in a group under the git server's **Who can use it**,
and give the server a token of that user with **Read** on packages. For the
images of a private organization, add the user to one of its teams. An image
that the server must not see belongs in a private organization without that
user.

To stop the server's access, delete the token, or take the user out of the
group.

## Old versions

Every version you push stays and counts against your storage until somebody
deletes it. To remove old versions by rule, add a cleanup rule under
**Packages** in the settings of the user or the organization.

The images are part of the git server's data: each backup of your home
directory holds them, and
[deleting the git server](../git/git-server.md#backup-and-removal) deletes
them too.
