# Setting up your website, from the very beginning

Written for someone who has never built a website. Follow it in order. Nothing here
needs any coding knowledge — the most technical thing you'll do is paste a link
between two quote marks.

Set aside about 90 minutes for the first run. After that, updating the site is
editing a spreadsheet.

---

## First, what you're actually building

Three separate things, and it helps a lot to keep them straight in your head.

**1. The website files.** A folder on your computer with `index.html` and ten photos.
`index.html` *is* the website — all the words, the layout, the colours, every page,
in one file. The photos sit beside it.

**2. A host.** Your folder sitting on your laptop isn't on the internet. A host is a
free service that holds a copy and gives it a web address. We'll use GitHub Pages.

**3. Your Google Sheet.** The parts that change often — your listings, the daily market
news — don't live in the website file. They live in a spreadsheet, and the website
reads it fresh every time someone visits.

That third part is the one worth understanding. Without it, changing a price would mean
editing code and re-uploading. With it, you edit a cell in Google Sheets on your phone
and the website is updated the moment anyone loads it.

A way to picture it: the files are a printed brochure, and the brochure has a window
cut into it that looks through at a noticeboard. You change the noticeboard, not
the brochure.

**Why this setup instead of WordPress or Wix?** No monthly fee. Nothing to keep
updated. Nothing that can be hacked, because there's no login and no database. It
loads fast. The only money you'll ever spend is on a domain name, if you want one,
at roughly S$40 a year.

---

## What you need before you start

- A computer. Not just your phone — the first setup needs a real browser.
- Your Google account, the one that owns the sheet.
- About 90 minutes, ideally uninterrupted.

That's it. No credit card at any point in this guide.

---

## Step 1 — Get the files onto your computer

1. Download `elizabeth-website.zip` from our chat.
2. Find it in your Downloads folder and double-click to unzip it.
3. You'll get a folder called `elizabeth-website`. Move it somewhere you'll find
   again — Documents is fine. **Don't leave it in Downloads**; that folder gets
   cleared out and this is your master copy.

Open the folder. Here's what's inside and why:

| File | What it is |
|---|---|
| `index.html` | The entire website. Both pages, all the text, all the styling. |
| `elizabeth-photo.jpg` | Your headshot. Opens both pages. |
| `family-close.jpg`, `family-play.jpg`, `family-sofa.jpg`, `family-three.jpg` | The four family photos on the story page. |
| `reel-punggol.jpg` and four more `reel-*.jpg` | Thumbnails for the five Track Record cards. |
| `README.md` | A short note to your future self about what's what. |
| `SETUP-GUIDE.md` | This document. |

**The filenames matter.** `index.html` looks for each photo by its exact name. If you
rename `family-play.jpg` to `family.jpg`, that photo stops appearing. To swap a photo
later, save the new one under the *same* filename.

---

## Step 2 — Look at the site before you change anything

Double-click `index.html`. It opens in your web browser.

This is your actual website, running on your own computer. Nobody else can see it yet.

Click around. The nav at the top works. "My Story" switches to the story page — look
at the web address and you'll see `#story` appear on the end. That's how both pages
live in one file.

**Two things will look wrong, and both are expected:**

The Listings and Market Pulse sections will show either sample content or a note
saying they couldn't reach the sheet. That's Step 3.

The contact form pops up a message instead of sending. That's Step 7.

Everything else — your photos, your story, the Track Record cards — should look
finished. If something else looks broken, stop here and tell me before going further.

---

## Step 3 — Make your Google Sheet readable by the website

This is the step people miss, so read it twice.

Your sheet is **Elizabeth - Website Data**. It already has the right tabs and columns;
I set those up. But right now it's private, and your website visits it the same way a
total stranger would. A stranger can't open a private sheet, so the website gets
nothing back.

You need to change **two separate settings**. They sound like the same thing. They
aren't, and you need both.

### 3a. Share it

1. Open the sheet.
2. Top right, click **Share**.
3. At the bottom, under **General access**, it probably says *Restricted*. Click that
   and change it to **Anyone with the link**.
4. To the right of that, make sure it says **Viewer**, not Editor or Commenter.
   Viewer means people can read it and nobody can change it.
5. Click **Done**.

### 3b. Publish it to the web

1. Still in the sheet: **File** menu → **Share** → **Publish to web**.
2. In the box that opens, leave it on **Entire document**.
3. Click **Publish**, then **OK** on the confirmation.

### 3c. Check it worked

Paste this into your browser:

```
https://docs.google.com/spreadsheets/d/1sIXLCp5oHQx-o67NwZNoFN5LhSViNkeH7wyl0cUDkHE/gviz/tq?tqx=out:csv&sheet=Listings
```

It should download or display a plain text file full of commas. That's your sheet as
raw data — ugly, and exactly what the website wants.

If you get an error or a sign-in page, one of the two settings above didn't take. Go
back and check both.

**A note on privacy.** Anyone who has that link can read the sheet. Don't put anything
in it you wouldn't put on the website itself — no client names, no phone numbers, no
notes to yourself about what a seller will really accept.

---

## Step 4 — Put the site on the internet

We're using **GitHub Pages**. It's free with no ads, it stays free, and it handles
however much traffic you get. It's built for programmers, so some of the words are
odd, but you only need a small corner of it.

### 4a. Make an account

1. Go to **github.com** and click **Sign up**.
2. Pick a username carefully — it becomes part of your web address. Something like
   `elizabethxhome` is good. Avoid numbers and underscores.
3. Verify your email.

### 4b. Make a repository

A "repository" is just GitHub's word for a folder.

1. Click the **+** in the top right → **New repository**.
2. **Repository name:** `elizabeth-website` (or anything; it may show in your address).
3. Set it to **Public**.
   - *Public feels wrong but is correct here.* It means people can look at the files
     that make up your website — which they can do anyway, on any website, by viewing
     the page source. There's nothing secret in this folder. Private repositories
     can't use free GitHub Pages.
4. **Don't** tick "Add a README file". You already have one.
5. Click **Create repository**.

### 4c. Upload your files

1. On the next page, find the link that says **uploading an existing file**.
2. Open your `elizabeth-website` folder on your computer.
3. Select **everything inside it** — all 13 files — and drag them into the browser
   window.
   - **Drag the contents, not the folder itself.** If you drag the folder, GitHub
     puts everything one level down and the site won't load. You should see 13
     individual filenames listed, not one folder name.
4. Scroll down and click **Commit changes**. ("Commit" means save.)

### 4d. Turn the website on

Uploading files doesn't publish them. This part does.

1. Click **Settings** (in the tabs along the top of your repository).
2. In the left sidebar, click **Pages**.
3. Under **Source**, choose **Deploy from a branch**.
4. Below that, set the branch to **main** and the folder to **/ (root)**.
5. Click **Save**.

### 4e. Find your address

Wait a minute or two, then refresh that Settings → Pages screen. A box appears near
the top with your address:

```
https://yourusername.github.io/elizabeth-website/
```

Click it. That's your website, live on the internet.

Open it on your phone too. Check the Track Record cards swipe sideways and nothing
runs off the edge.

**If you get a 404 page**, the usual cause is 4c — the folder went up instead of the
files. Go to the repository's main page. If you see one folder name instead of a list
of files, that's it. Click into the folder, delete the files, and re-upload them
correctly.

---

## Step 5 — Check the sheet is feeding the site

Open your live website and scroll to **Listings**.

**You should see one listing: 322D Sumang Walk.** If you do, the sheet connection
works. Skip to Step 6.

**If you see Thomson Reserve and Simei with a grey note underneath** saying it
couldn't reach the sheet, the connection isn't working. Go back to Step 3 and redo
both settings. The sample listings are a deliberate fallback so the page never looks
empty — but they're not your real data.

**Now test it properly.** In your sheet, change the price of 322D Sumang Walk. Refresh
your website. The new price should appear. That's the whole system working, and it's
worth seeing once so you trust it.

---

## Step 6 — Add a real listing

In the `Listings` tab, add a new row. Here's every column:

| Column | What to put | Example |
|---|---|---|
| `status` | The label above the title | `For Sale`, `Optioned`, `Sold`, `Coming Soon` |
| `title` | Block or project name | `322D Sumang Walk` |
| `location` | Area, and district for private | `Punggol` or `Upper Thomson, D20` |
| `beds` | Unit type | `4 room`, `3 bed`, `5 bed maisonette` |
| `size` | Floor area | `1,033 sqft` |
| `price` | Asking price, or `On request` | `$828,000` |
| `image` | A photo link — see below | |
| `tour_url` | Your reel link for this home, or blank | `https://www.instagram.com/reel/DaSL4BzIQhb/` |
| `live` | `yes` to show it, `no` to hide it | `yes` |

**Watch out: leaving `live` blank counts as `yes`.** If you're drafting a row you're
not ready to show, type `no` in it.

Row 4 of the sheet holds notes explaining each column. The website ignores that row,
so leave it there.

### Getting the photo link right

This trips everyone up. A normal Google Drive link does **not** work as a photo.

If you copy a Drive sharing link, you get something like:

```
https://drive.google.com/file/d/1gZUbfzPZW79f4A2tYYmPsot3faMx0H7O/view?usp=drive_link
```

That's a link to a *page about* the photo, not the photo itself. Paste it in and the
card shows an empty box.

**To fix it:**

1. From that link, copy just the long code between `/d/` and `/view`. In the example
   above that's `1gZUbfzPZW79f4A2tYYmPsot3faMx0H7O`.
2. Drop it into this pattern:

```
https://drive.google.com/thumbnail?id=PASTE_THE_CODE_HERE&sz=w1200
```

3. In Drive, right-click the photo → **Share** → set it to **Anyone with the link**.
   If you skip this, the photo loads for you and nobody else, which is the most
   confusing possible failure.

**The easier alternative:** upload listing photos to your GitHub repository alongside
the others, and just put the filename in the `image` column — `thomson-living.jpg`.
No sharing settings, no special link format. The only downside is you re-upload to
GitHub each time instead of editing a sheet.

---

## Step 7 — Make the contact form actually send

Right now the form shows a pop-up. To make it email you, we'll use **Formspree**, which
is free for 50 messages a month.

1. Go to **formspree.io** and sign up with the email where you want enquiries to land.
2. Click **New Form**. Name it `Website enquiries`.
3. It gives you an address like `https://formspree.io/f/abcdwxyz`. Copy it.
4. Open `index.html` in a plain text editor — **TextEdit** on Mac, **Notepad** on
   Windows. Not Word; Word adds invisible formatting that breaks the file.
5. Press Ctrl+F (Cmd+F on Mac) and search for `contactForm`. You'll find this line:

```html
<form class="contact-form" id="contactForm">
```

Change it to this, with your own address pasted in:

```html
<form class="contact-form" id="contactForm" action="https://formspree.io/f/abcdwxyz" method="POST">
```

6. Now search for `Connect this form to Formspree`. You'll find three lines:

```js
document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault();
  alert("Connect this form to Formspree before going live — step 6 in the setup guide.");
});
```

Delete all three lines. They exist only to stop the form pretending to work.

7. Save the file. Upload it to GitHub again (**Add file → Upload files**, drag
   `index.html` in, **Commit changes** — same name means it replaces the old one).
8. Send yourself a test message through the live site. Formspree asks you to confirm
   your email the first time.

---

## Step 8 — The daily Market Pulse

This is the Cowork scheduled task that writes your daily property update.

**What you need:** Claude Cowork on a paid plan, with the Google Drive/Sheets connector
turned on in Settings → Connectors, so the task can write into your sheet.

### Create the task

1. In Cowork, click **Scheduled** in the left sidebar.
2. **New task** → **Set up manually**.
3. **Name:** `Daily SG Property Pulse`
4. **Frequency:** weekdays, early morning. Weekends are thin for property news.
5. **Approval mode:** leave it asking you. See the warning below.
6. **Prompt:** paste the whole block below.
7. Save.

### The prompt

> You are drafting the daily "Market Pulse" for Elizabeth Chua's website. Elizabeth is
> a Singapore agent. Her clients are families in HDB flats upgrading to a bigger home,
> usually private property.
>
> Search for Singapore residential property news published in the last 24 hours.
> Prioritise: The Business Times, The Straits Times, EdgeProp Singapore, Stacked Homes,
> Mothership for HDB stories, plus primary sources — HDB, URA, MAS and CEA
> announcements. Ignore commercial, industrial and overseas property unless it directly
> changes something for a Singapore residential buyer.
>
> Produce **two to four items**. Not a fixed number. If only two things genuinely
> happened, write two. If it was a quiet day, write one and say so. Never pad.
>
> For each item:
> - **tag** — one of: HDB Resale, Private Property, Policy, Rates, New Launch
> - **headline** — max 8 words, plain English, no hype, no question marks
> - **summary** — 2 sentences, 45 words max. What happened, and the number that matters.
> - **for_upgraders** — one sentence on what it changes for a family planning to move
>   from an HDB to something bigger. Be concrete. If the story genuinely doesn't touch
>   them, leave this blank rather than stretching.
>
> Voice, this matters: plain first-person, short sentences, no em-dashes, no marketing
> adjectives, no motivational language. Elizabeth writes like someone noting something
> down, not like a press release. Never write "now is a good time to buy", never predict
> prices, never imply a guaranteed return. Prefer "what this means" over "what you should do".
>
> Then write to the `MarketPulse` tab of my Google Sheet "Elizabeth - Website Data":
> first set `live` to "no" on every existing row, then append today's rows with
> date (e.g. "9 Dec 2026"), tag, headline, summary, for_upgraders, live = "yes".
>
> Finally, list your sources with links, and give me the whole thing as one short
> message I can paste straight into Instagram and Telegram.

That last line matters. It hands you the digest in a form you can forward to your
channels the moment you approve it, so the site and the channels stay in step.

**If the connector can't write to the sheet,** change that write paragraph to:
*"Output the rows as a table I can paste into my sheet."*

### The warning, and please don't skip it

Keep approval mode on. Every item carries figures and policy details, it publishes
under your name with your CEA number on the page, and CEA advertising rules apply to
your website exactly as they do to a flyer.

Two minutes each weekday morning. If you notice yourself approving without reading,
drop to three days a week. A slower feed you actually check is worth more than a daily
one you don't.

If you skip a day nothing breaks. Yesterday's rows stay live until the next run
replaces them, so the site shows the last date you published rather than going blank.

---

## Step 9 — Let people subscribe

Three subscribe buttons can appear under the Market Pulse cards. Each one shows up
only once you paste its link into `index.html`. Near the top of the code block at the
bottom of the file:

```js
IG_CHANNEL_URL: "",    // your Instagram broadcast channel link
TELEGRAM_URL: "",      // e.g. "https://t.me/elizabethxhome"
EMAIL_FORM_URL: ""     // e.g. your MailerLite signup page
```

Leave one empty and that button simply doesn't appear. Start with Instagram.

### Instagram broadcast channel — 5 minutes

Your audience is already there, and joining is one tap from a reel.

**You need** a public account with more than 1,000 followers. A Creator account isn't
required. The feature is still rolling out, so a few eligible accounts don't see the
option yet.

1. Make sure your account is public.
2. On your feed, tap the DM icon → the pencil icon → **Create broadcast channel**.
3. Name it `SG Property Pulse`. Turn on **Show on profile**.
4. Share it to your story and put the link in your bio.
5. Paste the link into `IG_CHANNEL_URL`, save, re-upload `index.html`.

Members can react, reply to you and vote in polls. Replies come privately — members
can't see each other.

Two things to know: non-followers can join but may be asked to follow you first, which
is friction for someone arriving cold from your website. And the channel stays public
and joinable even if you later switch your profile to private.

### Telegram channel — 10 minutes, worth adding second

For the people Instagram doesn't reach: anyone who finds you through Google or a
referral. No follow prompt, no Meta account needed.

1. Telegram → menu (☰) → **New Channel**.
2. Name it `Elizabeth · SG Property Pulse`. Add a short description saying what it is
   and how often you post.
3. Set it **Public** and choose a link like `t.me/elizabethxhome`. Public matters —
   private channels can't be joined from a website link.
4. Under **Permissions**, stop members posting so it stays a broadcast.
5. Post something before you promote it. An empty channel loses people.
6. Paste the link into `TELEGRAM_URL`.

You're posting the same text to both, so the second channel costs one paste a day.

### Email — later, and weekly not daily

Daily email is how you lose a list. Use email for a weekly roundup instead.

1. Sign up at **mailerlite.com** (free to 1,000 subscribers).
2. Create a signup form, choose the hosted page version, copy its link.
3. Paste it into `EMAIL_FORM_URL`.
4. Write one welcome email: what they'll get, how often, and a link to your discovery
   chat.

Email is the only one of the three where you own the contact details. Instagram and
Telegram own their audiences.

---

## Step 10 — Your own domain, when you're ready

Optional. `yourusername.github.io/elizabeth-website` works perfectly well.

1. Buy a domain at **namecheap.com** or **cloudflare.com** — around S$40/year.
   Something like `elizabethchua.sg`.
2. In GitHub: **Settings → Pages → Custom domain**, type it in, Save.
3. GitHub shows you the DNS records to add. Copy them into your domain provider's DNS
   settings.
4. Wait. It can take a few hours.
5. Once it works, tick **Enforce HTTPS** so visitors get the padlock.

---

## Step 11 — Day to day: what to change where

| You want to | Where |
|---|---|
| Add, edit or remove a listing | Google Sheet, `Listings` tab |
| Hide a listing without deleting it | Set `live` to `no` |
| Publish today's market news | Cowork runs it; you approve |
| Change your story, your headline, your contact details | `index.html`, re-upload |
| Swap a photo | Save the new one under the same filename, re-upload |
| Add a video tour to a listing | Paste the reel link in `tour_url` |
| Add a subscribe button | `index.html` → `CONFIG` → paste the link |

**The rule of thumb:** anything that changes often lives in the sheet. Anything about
who you are lives in `index.html`.

---

## Step 12 — When something looks wrong

| What you see | Why | Fix |
|---|---|---|
| 404 after setting up Pages | The folder was uploaded, not the files | Re-upload the 13 files individually |
| Sample listings and a grey note | Sheet isn't public | Redo Step 3, both settings |
| A listing missing | `live` isn't `yes` | Check for stray spaces in that cell |
| A listing you didn't want showing | `live` is blank, which counts as yes | Type `no` |
| Empty box where a photo should be | Drive link is the wrong format | Step 6, the thumbnail pattern |
| Photo works for you, not for others | Drive file isn't shared | Set it to Anyone with the link |
| Market Pulse says "the first update goes up..." | No live rows yet | Normal before the first task run |
| Changes to `index.html` not showing | Browser cached the old one | Hard refresh: Ctrl+Shift+R, or Cmd+Shift+R |

---

## Last thing, before you tell anyone the address

Your CEA number (R071732B) is on the page, which means CEA advertising rules apply to
everything on it.

The Track Record numbers are specific past results, and the line under them says you
can't promise the same again. Keep that line. If you add a new case study, add the real
numbers, not rounded-up ones.

The daily Market Pulse is the part that carries ongoing risk, because it publishes
figures regularly. That's why approval mode stays on.

Nothing on the site currently promises a return, predicts a price, or claims you're the
best at anything. Try to keep it that way as you edit — it's also what makes it read as
trustworthy.
