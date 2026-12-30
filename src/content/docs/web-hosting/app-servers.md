---
title: App Servers
description: "Run your own web applications, in Node, Python, or any other language, behind the panel's reverse proxy. The panel starts them on demand and stops them when idle. Secrets, versions, putting new code into operation, and logs."
sidebar:
  order: 4
---

An app server is a program you supply: Node, Python, Go, anything that
speaks HTTP. You point the panel at an executable in your home directory;
the panel gives it a private address, starts it when a request arrives,
stops it when idle, collects its logs, and reverse-proxies to it.
[Hosting architectures](hosting-architectures.md) describes the model as a
whole. To build and publish the program from a git repository, see
[Deploy an app server](../git/deploy-from-git.md#deploy-an-app-server).

:::note[Coming from Phusion Passenger?]
An app server is the same feature: on demand, stopped when idle, supervised
by the panel. The one difference is that your program is a normal HTTP
server listening on a port the panel gives it, not a module the web server
loads. That's what makes it language-independent.
:::

:::danger[The one contract that must hold]
Your program must listen on the address and port the panel gives it, in the
environment variables `IP` and `PORT`. Everything else follows from that.
:::

:::note
Your provider sets how many app servers your account can have. If the panel
says you can't create one, ask your provider.
:::

## Write the program

The app server's page lists the same requirements:

| Requirement | Why |
| --- | --- |
| **Speak HTTP.** | The proxy forwards plain HTTP and terminates TLS for you. |
| **Bind to `$IP:$PORT` exactly.** | Not `0.0.0.0`, not `127.0.0.1`. On any other address the proxy can't reach your app, even though it appears to run. |
| **Run in the foreground.** | Don't daemonize. The service manager tracks the process it started. |
| **Be executable** (`chmod +x`), with a correct interpreter line. | Use the exact binary paths from [Runtimes & Tools](../development/runtimes-and-tools.md) to pin a language version. |

A minimal example in Python:

```python
#!/usr/bin/env python3
import http.server, os

addr = (os.environ["IP"], int(os.environ["PORT"]))

class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-Type", "text/plain")
        self.end_headers()
        self.wfile.write(b"Hello from my app server\n")

http.server.HTTPServer(addr, Handler).serve_forever()
```

**Example Scripts** on the App Servers page has the same example in other
languages.

### Environment variables, secrets, and versions

The panel starts your program directly, not through a login shell. So
`~/.bashrc` and `~/.bash_profile` aren't read: a variable you export there,
or a version manager such as `nvm` that you load there, isn't in effect. `IP`
and `PORT` are the only variables the panel adds.

Put what your program needs, such as `NODE_ENV` or an API key, in a file of
`NAME=value` lines, and name that file in **Environment Files**. A change to
the file takes effect the next time the program starts. `IP` and `PORT` are
always the panel's, whatever the file says.

To choose a language version or another working directory, make a small start
script the **Application Path**:

```bash
#!/bin/bash
cd ~/myapp
exec /usr/bin/node-22 server.js
```

- **`exec`** replaces the script with your program, so it's the program
  itself that the panel supervises and stops.
- **Name the exact binary**, from
  [Runtimes & Tools](../development/runtimes-and-tools.md) or from your own
  home directory, e.g. `~/myapp/venv/bin/python`.
- **Keep the `.env` file private.** By default your websites can read new
  files in your home directory. Give it **No Permission** in the
  [File Manager](../files/file-manager.md#web-permissions-and-the-web-root),
  or run `chwperm n ~/myapp/.env`. App servers can still read it.

## Create an app server

The form has four fields:

- **Description**, to identify the app server
- **Application Path**, the script or executable, relative to your home
  directory
- **Environment Files**, optional: one path per line, relative to your home
  directory
- **Note**, optional

The panel assigns the private IP address and port and shows them on the app
server's page. Only your own account can reach them.

:::caution[Always bind the address the panel gives you]
`127.0.0.1` and `0.0.0.0` aren't private on a shared server: other accounts
on it can connect to a port you open there. That holds for a development
server you start by hand in a terminal too.
:::

The process runs as your own user, with your home directory as its working
directory, so it can read your files and reach your
[databases](../development/databases.md) like any other process of yours.

To give the app a public URL, mount it on one of your websites, from the
**Website Mounts** section of its page or from [Mounts](mounts.md). One app
server can be mounted on several websites and paths.

## Lifecycle: on demand, not always on

There are no start and stop buttons, only **Restart**. The panel listens on the app server's
address permanently; your program starts at the first request and **stops
after 10 minutes without traffic**, or another time that your provider set.
The next request starts it again, after a short delay. An open WebSocket
counts as traffic: the program runs for as long as a visitor has one open.

Three things follow:

- Your app doesn't run between requests. That's normal, not a failure. A
  queue worker or a timer inside it stops too: run a worker in a
  [container](../containers/index.mdx) and timed work in the
  [Task Scheduler](../system/task-scheduler.md).
- After a quiet period, the first visitor waits for your app to start.
  Keep the start fast: a slow-starting framework makes every first page
  load slow.
- If the program exits with an error, the next request starts it again.
  But a program that fails *during startup* fails every request.

:::tip[Use Test for a program that won't start]
**Test** runs your app once, in a controlled way: it stops any running
instance, starts the program, sends a request, and shows the response and
the program's output on one screen. Normal on-demand operation resumes
afterwards.
:::

## Put new code into operation

A running program keeps the code it started with. After you change the
files or an environment file, select **Restart** on the app server's page. If
the new code doesn't start, the panel says so.

From a [terminal](../system/terminal.md) or over [SSH](../system/ssh.md), stop
it instead; the next request starts the new code:

```bash
appctl list         # your app servers and their IDs
appctl stop <id>    # stop it; the next request starts it again
```

A script can restart it through the [API](../integrations/api.md), and a
[deployment from git](../git/deploy-from-git.md#deploy-an-app-server) does it for
you.

A program that failed several times in a few seconds isn't started again
until you clear the failure. Fix the cause, then select **Restart**, or run
`appctl reset <id>`. `man appctl` has the rest.

To take an app offline, remove its mounts. `appctl stop` isn't enough, as the
next request starts it.

## Logs

**Logs** streams the program's output live. The most recent lines load
first, then the view follows the program. Everything your app writes to
standard output or standard error lands here; there's no log file to set
up.

From a shell, read the same output, and search it, with:

```bash
journalctl -u user-$(id -u)-appserver-<id>-server
```

## Delete an app server

Deleting an app server also removes every website mount attached to it.
The URL paths go back to whatever else serves them, usually the website's
document root.

The program file in your home directory is left alone.
