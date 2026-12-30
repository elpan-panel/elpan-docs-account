---
title: Credits and allowance
description: "What AI Site Builder spends, in tokens. The allowance and the three ways it comes back, credits, the free questions, the order they're spent in, the switch that lets credits pay past the allowance, what costs nothing, and what to do when a run is refused."
sidebar:
  order: 4
---

AI Site Builder's work is counted in *tokens*, shown with a prefix for
thousands and millions: `500 TOK`, `1.5 kTOK`, `2.6 MTOK`. Your provider
gives your account an allowance, credits, or both; the **Credits and
allowance** card on the **AI Site Builder** page shows them, and the
workspace's bar shows them while you work. They're AI Site Builder's
alone: the [AI Assistant](../ai-assistant.md) has a budget of its own,
and neither spends the other's. What both used each month is on
[AI Usage](../../insights/ai-usage.md).

- **The allowance** is an amount of tokens included over time, like a
  subscription. As you spend it, it comes back in one of three ways
  ([How the allowance comes back](#how-the-allowance-comes-back)).
- **Credits** are a balance of tokens: what comes with your hosting
  plan, what you buy from your provider, and what your provider gives
  you. They're spent
  only when the allowance is used up, or when you have none.

An allowance can count over two periods at once, e.g. 1.5 MTOK in five
hours and 6 MTOK in a week, so that a busy afternoon can't use the whole
week. It's used up when either is.

:::note[Not the model's tokens]
An AI model counts the words it reads and writes in tokens of its own.
AI Site Builder's tokens are a measure of what the work costs, the same
whichever model does it, so they don't match the model's count.
:::

## How the allowance comes back

Your provider chooses how, and the card's label for each part says which:

- **Included per 5 hours** (or per day, per 30 days, …): the period starts
  with your first use and, when it ends, the whole amount is there again
  at your next use. That's the time **renews** shows, not a date on the
  calendar.
- **Included in any 5 hours** (or any day, any 30 days, …): what you spend
  counts for that long after you spend it, and then leaves. Room comes
  back piece by piece as your older work leaves the period; **more from**
  is when the oldest work still counted leaves. Within any 5 hours you
  never spend more than the amount.
- **Included, refilling**: the allowance fills up again a little at a
  time, at the rate the card shows, up to the amount. What you don't
  spend saves up to that amount, so a quiet day leaves room for a bigger
  change later. The time after **full again** is when it's back at the
  amount if you spend nothing more.

None of them follows the calendar, and a change your provider makes to
the allowance doesn't give back what you already used.

## What costs tokens

A message costs what the AI work behind it costs, so a large change costs
more than a small one, and a first version of several pages the most. The
estimate under the message box says what to expect before you send it,
and a message estimated above a limit your provider sets asks you to
confirm first.

Free:

- **Questions and planning**, up to the free questions your provider
  sets (**Free questions left**). Past it, they're charged like other
  work. Free questions come back with time, as an allowance does: the
  card says when one more is back. A question that started free stays
  free until it's answered.
- **Publishing**, rolling back, putting a version back, updating from the
  live site, and the preview.
- **Your own changes** in **Files**, or over SFTP and SSH.
- **A run that failed on the server's side.** Whatever it spent is given
  back, and staging is put back as it was before the run.

A run you stop is charged for what it did, and its work is kept as a
version; put back the one before it if you don't want it.

## The order tokens are spent in

1. A free question, while you have some left.
2. The allowance, while every part of it has room.
3. Your credits. Credits can come with an end date; those that end first
   are spent first.

### When the allowance runs out during a run

The run goes on, and your credits pay for the rest of it. That's the
**Credits pay past the allowance** setting, on by default; **Edit** on the
**Credits and allowance** card turns it off. Off, the allowance alone pays
while you have one: a run that reaches its end finishes what it started
and stops, and the next run waits until the allowance has room again. Your
credits stay for when you turn the setting back on. Without an allowance
the setting isn't there: credits always pay.

### When everything runs out

A run doesn't stop in the middle of a file. When there's nothing left to
pay with, AI Site Builder gets one short last turn to finish the page it was
writing and leave the site whole, then says in the chat what it did and
what's left to do. A run also ends this way at a ceiling your provider
sets for a single run, however much is left; send another message to go
on.

## When a run is refused

A run that can't start costs nothing and changes nothing. The chat says
which case it is:

| Cause | What to do |
| --- | --- |
| The allowance is used up, and credits don't pay past it. | Wait until it has room again (the card says when), or turn on **Credits pay past the allowance**. |
| What's left doesn't cover the low end of the estimate. | Wait until the allowance has room again, or get more credits from your provider. |
| The site is being published, updated, rolled back or put back right now. | Send the message again in a moment; for a plan, **Build it** again. |
| The account has no AI Site Builder, or the server can't run it now. | Ask your provider. |

The live website never depends on any of this: it's files on your
website, and it keeps working when the credits are gone.
