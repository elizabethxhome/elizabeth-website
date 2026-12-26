# How to change things on your website

Your site is already set up and live. This is the manual for changing it afterwards.
It's organised by what you want to change, so skip to the bit you need.

---

## The one thing to understand first

There are two places to change things, and knowing which is which saves you most of
the trouble.

**The Google Sheet** holds anything that changes often: your listings, the daily
market news, your YouTube videos, and the people who do the EC check. Edit a cell and
your website is updated the moment the next person loads it. You can do it from your
phone. **Nothing to upload.**

**`index.html` on GitHub** holds everything about who you are: your headlines, your
story, your contact details, the colours, the five pages. Editing this takes about a
minute and the site updates itself after.

If you're not sure which one something lives in, look it up in the table at the end.

---

## How to edit `index.html` — the mechanics

You'll do this a lot. Learn it once.

1. Go to your repository on GitHub and click **`index.html`**
2. Click the **pencil icon**, top right of the file
3. Change what you need to
4. Scroll to the bottom, click the green **Commit changes**, then confirm on the box
   that appears

Live in about a minute.

**Then check it in a private window** — Ctrl+Shift+N. Your normal browser holds onto
the old version and will tell you nothing changed when it did.

### Finding the bit you want

GitHub's editor only loads the lines currently on screen, so **Ctrl+F often finds
nothing even when the words are right there.** Don't trust it.

Two reliable ways:

**Search the live page instead.** Put `view-source:` in front of your site's address in
the browser bar. That's a plain text page where Ctrl+F works properly. Find your words
there, note what's around them, then scroll to that spot in the GitHub editor.

**Jump by line number.** Add `#L570` to the end of the file's address on GitHub and it
jumps to line 570.

### What's safe to touch

**Words between tags.** In this line:

```html
<h2 class="section-title">Latest property news.</h2>
```

you can change `Latest property news.` to anything. Leave the `<h2 ...>` and `</h2>`
alone.

**Links in the `CONFIG` block.** They all look like `NAME: "value"`. Change what's
between the quote marks. Keep the quote marks and the comma at the end.

**Don't touch** anything with `{`, `}`, `=>` or `function` in it unless I've told you
to.

### If you break it

Nothing is ever lost. On the repository page click **Commits**, find the version from
before your change, click the **`...`** beside it and choose **Revert**.

That safety net is the reason to edit on GitHub rather than uploading from your laptop.

---

## Changing text on the site

Search for the words you want to change, using `view-source:` as above. Here's where
the main ones live so you know what you're looking at.

**Home page**

| What | Search for |
|---|---|
| Big headline | `I look at homes for you` |
| Paragraph under it | `I help families move into a bigger home` |
| The three stats | `Bigger homes` |
| "A bit about me" | `I used to give my best to everything at once` |
| Track record heading | `My home tour videos` |
| How I work heading | `I don't decide based on how a place feels` |
| Listings heading | `Have a look around before you come down` |
| Market Pulse heading | `Latest property news` |
| Videos heading | `The questions I get asked most` |
| Contact heading | `Send me a note instead` |

**Story page** — search `My story` and work down from there.

**EC check page** — search `Are you ready to buy an EC`. The explanations under each
question are the `<small>` lines.

The small uppercase labels above each heading (`Track record`, `How I work`) are the
`eyebrow` lines. Search for the label itself.

---

## Changing your photo

Save the new photo under **exactly the same filename** as the old one, then upload it
to GitHub with **Add file → Upload files**. Same name replaces the old one and nothing
else needs changing.

| Filename | Where it appears |
|---|---|
| `elizabeth-photo.jpg` | Top of the home page, the story page, the product page |
| `book-chat.jpg` | Booking page, beside the headline |
| `book-notes.jpg` | Booking page, next to the calendar |
| `about-window.jpg` | Home page, the How I Work section |
| `hello-door.jpg` | Home page, the contact section |
| `ec-desk.jpg` | EC check page, beside the headline |
| `family-close.jpg` | Story page, after "Then I had my daughter" |
| `family-play.jpg`, `family-sofa.jpg` | Story page, the pair |
| `family-three.jpg` | Story page, near the end |
| `reel-punggol.jpg` and the other four | The Track Record cards |

If you rename a file, the photo stops appearing. Keep the names.

**Before you upload:** check the filename doesn't have `(1)` or `(2)` in it. Browsers
add that when you download something twice, and it's why the site broke the first time.

---

## Listings

All in the Google Sheet, `Listings` tab. No upload needed.

| Column | What goes in |
|---|---|
| `Status` | `For Sale`, `Optioned`, `Sold`, `Coming Soon` |
| `Title` | Block or project name |
| `Location` | Area, and district for private |
| `Beds` | `4 room`, `3 bed`, `5 bed maisonette` |
| `Size` | `1,033 sqft` |
| `Price` | `$828,000`, or `On request` |
| `Image` | A photo link — see below |
| `Tour URL` | Your reel link, or leave blank |
| `Live` | `yes` to show, `no` to hide |

**Leaving `Live` blank counts as yes.** Type `no` for a row you're not ready to show.

**To take a listing down:** set `Live` to `no`. Don't delete the row — you'll want the
details again when the next one in that block comes up.

**Photos.** A normal Google Drive link won't work. Take the long code out of the Drive
link and put it in this shape:

```
https://drive.google.com/thumbnail?id=THE_CODE&sz=w1200
```

Then set the Drive file to **Anyone with the link**, or it loads for you and nobody
else.

Easier alternative: upload the photo to GitHub alongside the others and just put the
filename in the `Image` column, like `thomson-living.jpg`.

---

## The daily market news

The scheduled task writes it each weekday morning and leaves it unpublished. You get a
notification with the items and a line saying which cells to change.

**To publish:** open the `MarketPulse` tab, set today's rows to `yes` and yesterday's
to `no`.

**To kill an item:** leave it at `no`, or set a live one back to `no`. It disappears
from the site immediately.

**To change what it writes:** tell me what's wrong with it and I'll adjust the task.
Don't edit the task yourself unless you're comfortable — the instructions in it are
doing a lot of work around what it's not allowed to claim.

---

## YouTube videos

Google Sheet, `YouTubeLearn` tab.

| Column | What goes in |
|---|---|
| `Youtube URL` | The plain link, e.g. `https://youtu.be/xSJUrrnV7xA` |
| `Title` | What you want shown |
| `Blurb` | One line on what it covers |
| `Live` | `yes` to show |

The thumbnail comes from YouTube automatically. You don't upload an image. Six show at
most, newest at the bottom of the sheet.

---

## Your phone number, WhatsApp and booking link

These are in `index.html` and appear in several places, so change them **all** or
you'll have a stale one somewhere. Search for each and replace every match:

- `8774 6637` — your number as written text
- `wa.me/6587746637` — every WhatsApp link, including the EC check button
- `calendar.app.google/` — your discovery chat booking link
- `instagram.com/elizabethxhome` — your Instagram

---

## The subscribe buttons under Market Pulse

In `index.html`, search for `CONFIG`. Paste each link between its quote marks:

```js
  WHATSAPP_URL: "",      // your WhatsApp channel
  IG_CHANNEL_URL: "",    // your Instagram broadcast channel
  TELEGRAM_URL: "",      // your Telegram channel
  EMAIL_FORM_URL: "",    // your MailerLite signup page
```

A button only appears once its link is filled in. Leave one empty and it stays hidden,
so you can add them one at a time.

---

## The EC check

The calculator itself is in the same `CONFIG` block:

```js
  LEADS_ENDPOINT: "",    // where submissions are saved
```

**The wording** of the questions and results is further down the page — search
`Are you ready to buy an EC` and work through.

**The prices and unit types** are in the code, in a line starting `const HOMES`. Those
are Wynwood Grand's guide prices as of December 2026. When they change, or when you
want a different project, tell me rather than editing it yourself — the figures feed
the calculation and a typo there gives people a wrong answer under your name.

---

## The product page

Every placeholder is wrapped in `[square brackets]`. Search the file for `[` and work
through them in order. The checkout link and the offer deadline are in `CONFIG`:

```js
  PRODUCT_BUY_URL: "",
  PRODUCT_DEADLINE: "",
```

---

## Colours

Right at the top of `index.html`, in a block starting `:root{`. Change a hex code there
and it changes everywhere that colour is used. Change one at a time and look at the
result — they're used in more places than you'd expect.

---

## The booking page

The page at `/#book` shows your real open times and writes the appointment into your
Google Calendar. It runs on an Apps Script project called `Discovery chat booking`.

**To change when people can book you**, edit the script, not the website. In the Apps
Script editor, the `HOURS` block near the top is your availability:

```js
  1: [['10:00', '12:00'], ['14:00', '18:00']],
```

`0` is Sunday through to `6` for Saturday. `[]` means you take no chats that day.

Anything already in your calendar is removed from the offered times automatically, so
you never have to block out time twice. The `HOURS` block is only the outer boundary of
when you're willing to be booked.

**After any change to the script you must redeploy**, or nothing changes on the site:
**Deploy** → **Manage deployments** → edit → **New version**. This catches everyone
once.

**Other settings in the same place:** how long a chat runs, the gap between them, how
much notice you need, and how far ahead people can book.

**To change the words on the page** — the headline, the three things you'll cover, the
form labels — search `Tell me where you're hoping` in `index.html`.

**One setting in `CONFIG`:**

```js
  BOOKING_API: "",   // the web app URL from the booking script, ending in /exec
```

Empty, and the page offers WhatsApp instead of times. That's the safety net: if the
script ever breaks, clear this and the page still works.

Every "book a chat" button on the site goes to this page rather than straight to
Google, so people read who you are before picking a time.

---

## Quick lookup

| You want to change | Where |
|---|---|
| A listing, or hide one | Sheet, `Listings` |
| Today's market news | Sheet, `MarketPulse` |
| A YouTube video | Sheet, `YouTubeLearn` |
| See EC check enquiries | Sheet, `ECLeads` |
| Any headline or paragraph | `index.html` |
| A photo | Upload with the same filename |
| Your number or links | `index.html`, several places |
| Subscribe buttons | `index.html`, `CONFIG` |
| Product page content | `index.html`, `[brackets]` |
| Your available booking times | The booking Apps Script, then redeploy |
| Booking page wording | `index.html`, search `Tell me where you're hoping` |
| Colours | `index.html`, `:root{` |

---

## When it looks like nothing happened

Almost always your browser, not the site.

1. Open a **private window** (Ctrl+Shift+N) and check there
2. Still wrong? Give it another minute — GitHub takes 30 to 60 seconds to rebuild
3. Still wrong? On GitHub, open `index.html` and check your change is actually in the
   file. If it isn't, the commit didn't go through.

If the page is showing your README instead of the site, there's no `index.html` at the
top level of the repository — usually a filename with `(1)` in it.
