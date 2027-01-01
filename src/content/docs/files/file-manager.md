---
title: File Manager
description: "Browse, search, preview, see thumbnails of, upload, edit, and organize your account's files in the browser, with your disk space in view, with uploads that resume after an interruption, uploads from a URL, archives, SQLite databases in Adminer, the trash, your websites' log files, and web permissions."
sidebar:
  order: 1
---

**File Manager** works on your account's home directory, the same files
your websites and applications see, with your own permissions. It also
shows your websites' log files, read-only, under **Logs**.

Beyond browsing, uploading, and organizing files, it has a few abilities
worth knowing before you choose SFTP instead:

- an upload resumes after an interruption
- an archive download needs no space on the server
- a trash lets you recover a deleted file
- web-permission controls decide what the web server can read

:::tip[Finding what fills your storage]
The file manager shows hidden files by default, and the **Treemap** view
shows which folders use your space. That's faster than walking the
directories when your
[storage quota](../getting-started/quotas-and-limits.md) fills up.
:::

## Live updates

The folder you're looking at follows its changes: a file that your
application, an SFTP upload, or a terminal creates, changes, renames, or
deletes there shows up within about a second, without a reload. Only that
folder's own entries update, not what's inside its subfolders; the folder
tree follows the subfolders that come and go. If the folder itself is
deleted or moved, the file manager goes to its parent.

A folder's size that is being recalculated shows a pulsing dot after it,
and the new size replaces it when it's ready.

Live updates stop in a few cases:

| You see | Why | What to do |
| --- | --- | --- |
| **Live updates paused: newer file manager windows of this account are open** | Your account follows at most two folders at a time, in two windows or tabs; a newer one takes the place of the oldest. | **Resume** takes it back, and pauses another window. |
| **This folder changes too fast to follow** | Too many changes at once, e.g. thousands of files written by a script, twice within a minute. | **Refresh** when it has calmed down. |
| Nothing | A tab you haven't looked at for a minute stops following its folder. | Nothing: it lists the folder again when you return to it. |

## Large folders

The file manager shows at most 5,000 entries of a folder. A larger one
shows 5,000 of them, sorted, and says so: **Showing 5,000 of 23,817
entries.**, or, for a folder of more than 100,000 entries, **Showing 5,000
entries; the directory holds more.** Which 5,000 is up to the filesystem,
not the sort order. To reach the others, use a
[terminal](../system/terminal.md) or [SFTP](../system/ssh.md), or move
some of the files into subfolders.

## Go to a folder

Press <kbd>Ctrl</kbd>+<kbd>L</kbd>, or click the empty part of the path
bar above the files, to type a path. A path that starts with `/` starts
at your home directory, not at the server's root:

| You type | It goes to |
| --- | --- |
| `/public/example.com/blog`, `~/public/example.com/blog` | that folder in your home directory |
| your home directory's full path, as a terminal shows it, with or without more after it | that folder in your home directory |
| `blog`, `../backups` | a folder from the one you're in |

<kbd>Tab</kbd> completes a folder's name. When several folders start with
what you typed, it shows them, and each <kbd>Tab</kbd> after takes the
next one. A path to a symbolic link goes to the folder it points to.
**Logs** and the trash have no path to type: open them from the folder
tree.

Each folder you open is a step in your browser's history. Your browser's
back and forward buttons, your mouse's side buttons, and
<kbd>Alt</kbd>+<kbd>←</kbd> and <kbd>Alt</kbd>+<kbd>→</kbd> go through
the folders, and <kbd>Alt</kbd>+<kbd>↑</kbd> goes to the parent folder.
The browser's address names the folder, so a reload or a bookmark opens
it, and going back from another page of the panel returns to the folder you
left.

:::tip[Move files along the path]
Drop files or folders on a folder in the path bar to move them there,
without opening the folder tree.
:::

## Search by name

The search box in the toolbar finds files and folders by name in the
folder you're looking at and every folder below it. Press `/` or
<kbd>Ctrl</kbd>+<kbd>K</kbd> to get to it from anywhere in the file
manager; <kbd>Ctrl</kbd>+<kbd>F</kbd> stays your browser's find in the
page.

- What you type matches any part of a name, in any case: `report` finds
  `Annual-Report.pdf`.
- With `*` (any characters) or `?` (one character) it matches the whole
  name: `*.php` finds every PHP file, `backup-????.zip` a backup named by
  its year.
- It looks at names only, not at what's inside the files.

The results are the files themselves, with the folder each one is in: open,
download, rename, delete, or drag them as in a folder, or use
**Show in Folder** to go to one's folder with it selected. Escape in the
search box, or going to another folder, ends the search. It works the
same in **Logs** and in the trash.

:::note[Where a search stops]
A search shows at most 1,000 results, and stops after it has looked at
2,000,000 names or after a minute, whichever comes first, and says so. If
it stops, search a folder further down, or type more of the name. Each
window runs one search at a time and your account three; a newer one
stops the oldest.
:::

The search doesn't follow symbolic links, and it skips the trash inside
your home directory: open the trash to search it.

## Quick Look

Press <kbd>Space</kbd> on a file to look at it without opening it in the
editor or downloading it; **Quick Look** in the context menu does the
same. The arrow keys go to the previous and next file of the list, and
<kbd>Space</kbd> or <kbd>Escape</kbd> closes it, leaving the last file you
looked at selected. It works on search results and in **Logs** too.

| The file is | You see |
| --- | --- |
| An image: PNG, JPEG, GIF, WebP, AVIF, BMP, ICO, or SVG | The picture |
| A PDF | Your browser's own PDF viewer |
| Audio or video your browser plays | A player that can seek |
| Text: code, configuration, logs, HTML | Its text, with syntax highlighting, read-only |
| Anything else | Its type, size, and date, and **Download** |

- HTML and SVG are never run. An HTML file shows as its source, and an
  SVG as a picture with its scripts ignored, so a file someone uploaded
  can't act inside your panel.
- Text shows its first 200 KiB. For the rest, open it in the editor, which
  takes files up to 2 MiB, or download it.
- An image larger than 64 MB, or than 8192 × 8192 pixels, shows **Too large
  to preview**: download it instead.
- A symbolic link shows the file it points to.

## Thumbnails

PNG, JPEG, GIF, and WebP images show a small picture of themselves in the
**Grid** view and in the info pane, instead of an icon. The file manager
makes the missing ones when you open a folder, after listing it, up to 200
a visit, so a folder of thousands of photos fills in over a few visits. An
image that changes gets a new thumbnail.

The thumbnails are kept in `~/.cache/thumbnails` in your home directory,
so they count against your
[storage quota](../getting-started/quotas-and-limits.md). Deleting that
folder is safe: the thumbnails you need are made again.

## Disk space

The line at the foot of the file manager, and above the **Treemap**, is
the same figure as **Storage** on
[Resource Usage](../insights/resource-usage.md): your files together with
your databases and mailing list archives, against your
[storage quota](../getting-started/quotas-and-limits.md). A click on it
opens that page. It updates a few seconds after a change you make in the
file manager, and every few minutes for changes made elsewhere, by your
websites, SFTP, a terminal, or incoming mail.

Before an upload larger than the space left, the file manager asks
whether to go ahead. Past your quota, new files may not be saved, and the
upload may fail partway, so free some space first; the
[trash](#the-trash) counts too.

## Upload and download

An upload **resumes after an interruption**: when the connection drops, it
continues from where it stopped rather than starting over, for up to 24
hours.

- One upload can be up to 10 GiB.
- Dropping a folder keeps its structure.
- For a file larger than 10 GiB, use [SFTP](../system/ssh.md).

A download works on anything:

| You download | What happens |
| --- | --- |
| One file | You get the file as it is. |
| A folder, or several items | You get an archive. The server builds it while sending it, so it needs no space on the server and works whatever your free quota is. |

You choose the format: `zip`, `7z`, or `tar`; a `tar` archive can be plain
or compressed with gzip, bzip2, xz, or zstd. The same formats work for
**Archive**, which creates an archive on the server, and for
**Extract Here** and **Extract to Folder**.

## When a name is taken

Nothing is written over without your say. When you paste, move, extract,
or upload something whose name is already in the destination:

| You bring | What happens |
| --- | --- |
| One item | It gets a numbered name: `report (1).pdf`, `site (1).tar.gz`, `Photos (1)`. A numbered name goes on counting, so `report (3).pdf` becomes `report (4).pdf`. |
| Several items | The file manager asks about each clash, and one answer can cover the remaining ones. |

**Replace** moves the existing item to the [trash](#the-trash) first, so
you can restore it. Two folders are never merged: the new folder replaces
the old one whole, or sits beside it under a numbered name.

An upload is checked before anything is sent, so you answer before a large
file starts. **Extract Here** treats each item at the top of the archive
as one of several.

## Upload from URL

**Upload from URL**, next to **Upload files** in the toolbar, puts a file
from the Internet into the folder you're looking at without passing it
through your computer: the server downloads it. The download goes on if you
close the page, and the file manager shows the ones still running, with
their progress, when you open it again. **Cancel download** stops one and
removes what it had downloaded.

The file appears only once it's complete, so a website never sees half of
it. Its name is the one you type, or else the name the other server gives
it, or else the last part of the URL. A name that is taken gets a number,
e.g. `setup (1).zip`. A name the other server gives, or the URL's, never
starts with a dot, so a download can't put a `.htaccess` file into a
website's folder unless you ask for it: a name you type keeps its dot, so
typing `.htaccess` gives `.htaccess`.

| Limit | Value |
| --- | --- |
| Size | 10 GiB, and your free [storage](../getting-started/quotas-and-limits.md) |
| At once | One download runs at a time; two more can wait for their turn. |
| Redirects | 5 |
| A server that stops sending | The download fails after a minute without data. |
| Length | 6 hours; 30 minutes on a server with little memory |

Starting many downloads in a few minutes makes the next one wait: the
message says to try again later.

### Addresses the server doesn't download from

Only `http://` and `https://` addresses work, and the address can't hold a
user name or a password. A redirect from an `https://` address to a plain
`http://` one isn't followed. The server also refuses, for the address you give
and for every address a redirect leads to:

- a private network address, e.g. `10.0.0.5` or `192.168.1.20`
- the server itself: `localhost`, `127.0.0.1`, and the server's own
  addresses
- a link-local address, e.g. the `169.254.169.254` metadata address of a
  cloud provider

A name that resolves to one of those is refused too. They are refused
because a download from them would come from inside your provider's
network, not from the Internet. To put a file from your own network on the
server, upload it from your computer or use [SFTP](../system/ssh.md).

## Edit a file, and open a terminal

A text file opens in a built-in editor for a quick change, e.g. a
configuration file, an `.htaccess`, or a small script. For real
development, with several files, search, and extensions, use the
[Code Editor](code-editor.md).

### When the file changes while it's open

The editor saves your text only over the version of the file it opened.
If something else wrote the file after that, e.g. another browser tab, an
SFTP client, the Code Editor, a deploy, or your website itself, your save
is refused, nothing is written, and you choose what happens.
**Compare** shows the file as it is now beside your text: bring what you
want to keep into your side, then save it. If the file changes again
before you save, you're asked again. Reloading replaces your text with the
file as it is now, and while the editor is open, Undo brings your text
back.

When the file is in the folder the file manager shows, the editor warns
you as soon as the file changes, so you can compare or reload before you
save.

:::caution[Overwrite]
**Overwrite** saves your text over the other change, which is lost: the
file manager keeps no earlier version of the file, and a
[backup](backups.md#get-an-older-version-of-a-file-back) has the change only
if one was made in between. Compare first when you don't know what changed.
:::

:::note
A file you opened from the search results in a subfolder gets no early
warning. Its save is still refused if the file changed.
:::

:::tip
Some tasks are faster to type than to do with a mouse. The file manager
can open a [terminal](../system/terminal.md) already in the directory
you're looking at.
:::

## SQLite databases

A SQLite database is one ordinary file, so it's in your files, not on the
[Databases](../development/databases.md) page. The file manager recognizes
one by its contents and offers **Open in Adminer**, in the context menu
and under **Actions** in the toolbar. It opens the database in a new tab,
already signed in.

:::caution[This is a live database]
Adminer writes to the file directly. If an application is using the
database at the same time, your writes and its writes can conflict, and
changing a schema under a running application is the usual way to break
it. Stop the application first, or work on a copy.
:::

See [SQLite databases](../development/sqlite.md) for how the panel
recognizes the file and why it needs no password.

## The trash

Deleting an item moves it to your account's **trash**. You can browse the
trash from the file manager's tree and restore anything there to its
original location.

:::caution[The trash counts against your storage]
Nothing empties it automatically, so **Empty Trash** is the second step
whenever you're making space.

There's also a separate permanent delete, with no recovery.
:::

:::note[The trash is a folder you can browse into]
It's a hidden folder in your home directory (`.local/share/Trash`). An
item already in the trash can't be moved to the trash again, so a delete
inside that folder is permanent, and the file manager asks you to confirm
it first. To restore an item or delete it permanently, open the trash
there.
:::

## The logs

**Logs**, below your home directory in the folder tree, holds your
websites' [access and error logs](../insights/logs.md#the-log-files): the
current files, `access_log+<website>` and `error_log+<website>`, and the
older ones, compressed, in the `archive` folder.

The logs are read-only. You can open a file to read it, download it, or
download a selection as an archive. Nothing there can be created,
uploaded, edited, renamed, moved, or deleted: the server writes the files
and removes the old ones itself.

:::note[Not in your home directory]
The logs are in `/home/<account>/log`, next to your home directory, not in
it, so a path in your home directory never leads to them. In a terminal,
use the full path.
:::

## Web permissions and the web root

Your websites run as a
[*different user*](../web-hosting/user-security-model.md) from you. The
**Web Permission** action decides what that user can do with a file or a
folder, optionally with everything below the folder.

By default your websites can read a new file, wherever in your home
directory it is, and can't change it. So a site works as soon as you upload
it, and a file with a password in it needs **No Permission**.

| Setting | Right for |
| --- | --- |
| **No Permission** | What no website needs: backups, exports, keys, and the code and settings of your [app servers](../web-hosting/app-servers.md), [containers](../containers/index.mdx), and scripts, which run as you. Not for a PHP site's own code or configuration, e.g. `wp-config.php`: PHP must read them. |
| **Read, Execute** | What a website serves or runs: a document root, static assets, and a PHP application's code and configuration. |
| **Read, Write** and **Read, Write, Execute** | Also let a *web application* write there, e.g. an upload folder or a cache. |

Give the writable settings to the folders that hold data, never to code:
the website could plant a script in such a folder, and a CGI program there
doesn't run ([which scripts the web server runs](../web-hosting/user-security-model.md#which-scripts-the-web-server-runs)).

:::tip["Forbidden" after an upload]
The files probably kept the private permissions they had on your computer or
in an archive. Set **Read, Execute** on the site's folder and everything
below it. If only the front page is forbidden, check that the folder has an
`index.html` or `index.php`.
:::

:::tip[From a shell or a deploy script]
`chwperm` sets the same permissions and `lswperm` lists them. After an
`rsync -a`, for example:

```bash
chwperm -q -R rx ~/public/example.com
chwperm -q -R rw ~/public/example.com/wp-content/uploads
```

`n` is **No Permission**. `man chwperm` has the details.
:::

:::note[Not for a whole site at once]
**Read, Write** for everything below a folder is refused on your home
directory, on a document root, and on a folder that holds one. Set it on
the folder the application writes, e.g. `wp-content/uploads`.
:::

Two related actions:

- **Set as Web Root** points the document root of one of your website
  services at the selected folder. It's the file-manager end of the
  setting that [Services](../domains-and-services/services.md) describes.
- **Share** gives a folder to one of your domain users over SFTP or FTPS.
  See [Shares](shares.md).

A script the website wrote doesn't run: see
[Scripts the website wrote](website-scripts.md).
