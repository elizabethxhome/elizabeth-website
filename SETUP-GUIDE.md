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
| `apps-script-booking.gs` | The script behind the booking form. Goes into Google Apps Script, not your website. See step 16. |
| `apps-script-leads.gs` | The script that records EC check submissions. This one does **not** run on your website — it's pasted into Google Apps Script in step 14. It's in the folder so you don't lose it. |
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

**What a pass looks like.** One of two things happens, and both mean it worked:

- A file downloads, and when you open it, it opens in WPS Office, Excel or Numbers
  showing your listing data in columns. **This is the normal result on most
  computers** — your browser recognises it as a spreadsheet file and hands it to
  whichever spreadsheet app you have installed.
- Or the browser shows a page of plain text full of commas.

Either way, that's your sheet as raw data — ugly, and exactly what the website wants.
You can delete the downloaded file; you only needed to see it appear.

**What a failure looks like.** A Google sign-in page, a "You need access" screen, or an
error message. That means one of the two settings above didn't take. Go back and check
both — it's usually 3b, because the Publish to web box is easy to close without
clicking Publish.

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

**Getting to the upload screen.** There are two ways in, and which one you see depends
on whether you've clicked around since creating the repository.

*Straight after creating it*, you land on a page headed **Quick setup**. Near the top
is a line reading "…or **upload an existing file**". Click that link.

*If you don't see that page* — you clicked away, or the repository already has a file
in it — use this route instead, which always works:

1. Go to your repository's main page: `github.com/YOURUSERNAME/elizabeth-website`
2. Look just above the file list for a grey **Add file** button, on the right, next to
   the green **Code** button.
3. Click it, then choose **Upload files** from the dropdown.

Either way you end up on the same screen, with a large dashed box saying *Drag files
here to add them to your repository*.

**Shortcut:** typing `github.com/YOURUSERNAME/elizabeth-website/upload/main` straight
into your address bar takes you there directly.

**Now the upload itself.**

1. Open your `elizabeth-website` folder on your computer, in a separate window, so you
   can see both it and the browser.
2. Click any file inside it, then press **Cmd+A** (Mac) or **Ctrl+A** (Windows) to
   select all 21.
3. Drag them into the dashed box in the browser.
   - **Drag the contents, not the folder itself.** This is the one mistake that costs
     you an afternoon. If you drag the `elizabeth-website` folder in, GitHub nests
     everything one level down and your site returns a 404 with no clue why.
   - **How to check:** once they've uploaded, GitHub lists what you added. You should
     count 21 filenames — `index.html`, the fifteen `.jpg` files, `README.md`,
     `SETUP-GUIDE.md`, `EDITING.md` and the two `.gs` scripts. If you see a single line reading `elizabeth-website`, that's the
     folder. Reload the page without committing and start the drag again.
4. Scroll to the bottom and click the green **Commit changes** button. ("Commit" just
   means save.)
5. You'll be returned to your repository, now showing all 21 files.

Large photos can take a moment. Wait for every file to finish before you commit.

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
| `Status` | The label above the title | `For Sale`, `Optioned`, `Sold`, `Coming Soon` |
| `Title` | Block or project name | `322D Sumang Walk` |
| `Location` | Area, and district for private | `Punggol` or `Upper Thomson, D20` |
| `Beds` | Unit type | `4 room`, `3 bed`, `5 bed maisonette` |
| `Size` | Floor area | `1,033 sqft` |
| `Price` | Asking price, or `On request` | `$828,000` |
| `Image` | A photo link — see below | |
| `Tour URL` | Your reel link for this home, or blank | `https://www.instagram.com/reel/DaSL4BzIQhb/` |
| `Live` | `yes` to show it, `no` to hide it | `yes` |

Those are listed in the order they appear in your sheet, left to right. The website
matches columns by their heading, not their position, so if you ever drag a column
somewhere else nothing breaks.

**Two things do break it, and neither looks broken.** Renaming a heading — the site
stops finding that column and quietly leaves it out. And having the same heading twice:
the site reads whichever one is furthest right, so you can type a reel link into the
first `Tour URL` and watch the site ignore it. If you ever need to add a column, check
along row 1 first that the name isn't already there.

**Watch out: leaving `Live` blank counts as `yes`.** If you're drafting a row you're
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
the others, and just put the filename in the `Image` column — `thomson-living.jpg`.
No sharing settings, no special link format. The only downside is you re-upload to
GitHub each time instead of editing a sheet.

---

## Step 7 — Make the contact form actually send

> **Already done.** Your address `https://formspree.io/f/xzegjaby` is filled in. Upload
> the current `index.html` and the form works. 7a and 7b below are kept for the day you
> change forms or accounts; skip to **7d. Test it**.

**Which form this is.** Scroll to the bottom of your home page, past Market Pulse. The
last section is headed **"Send me a note instead."** with the small line *"Rather write
than talk?"* above it. On the left are your WhatsApp and Instagram buttons; on the right
is a box with three fields — **Name**, **Where you are**, **Message** — and a **Send
message** button.

That box is the form. It's the only one on the site.

**What's broken about it.** Nothing visible. It looks finished, and someone can type a
message and press Send. But the message goes nowhere — right now it just shows a pop-up
reminding me to connect it. A website form can't email you on its own; it needs a
service in between to receive the submission and forward it. That's what we're setting
up here.

**What already works, and doesn't need touching:** your WhatsApp button, your Instagram
button, and the "Book a chat with me" button on the story page. Those are ordinary links
straight to your number, your profile and your booking calendar. This step is only about
the three-field box.

We'll use **Formspree**, which is free for 50 messages a month.

1. Go to **formspree.io** and sign up with the email where you want enquiries to land.
2. Click **New Form**. Name it `Website enquiries`.
### 7a. Find your Formspree address

After you create the form, Formspree shows you an **integration** or **setup** screen
with some sample code on it. Buried in that code is your address. It looks like this:

```
https://formspree.io/f/mnqlwkrd
```

Always `https://formspree.io/f/` followed by **eight random letters and numbers**. That
tail is unique to your form — it's how Formspree knows a message belongs to you. It
isn't your email address and it won't contain your name, so don't go looking for
something recognisable.

If you can't spot it on screen, look for a labelled **Endpoint** or **Form URL** field,
or a copy button next to a line starting `https://formspree.io/f/`. Copy the whole
thing, including the `https://`.

### 7b. Paste it into the file — one line, one place

I changed the site so this is a single edit in the settings block at the top of the
code, next to your Instagram and Telegram links. You don't touch the form itself and
you don't delete anything.

**Edit it on GitHub, in the browser.** No downloading, no text editor, no re-uploading.

1. Go to your repository and click **`index.html`** in the file list.
2. Above the code on the right, click the **pencil icon** (hovering over it says *Edit
   this file*).
3. Scroll down to roughly two-thirds of the way through, to a block that starts
   `const CONFIG = {`. It's fenced in a long line of `═` characters, so it's easy to
   spot. The last line inside it is:

```js
  FORM_ENDPOINT: ""
```

4. Click between the two quote marks and paste your address:

```js
  FORM_ENDPOINT: "https://formspree.io/f/mnqlwkrd"
```

Keep the quote marks and don't add a comma after. That's the whole edit.

5. Click the green **Commit changes** button at the top right, then **Commit changes**
   again in the box that appears. Your live site updates within a minute.

**Searching doesn't work well in GitHub's editor.** It only loads the lines currently on
screen, so Ctrl+F often finds nothing even when the text is there. Scroll instead — or
press **Ctrl+End** (**Cmd+↓** on Mac) to jump to the bottom and scroll up a little.

**If you'd rather edit on your computer:** use a code editor, not TextEdit. TextEdit
opens `.html` files as formatted text rather than code, so you'll see the page instead
of the markup and saving will mangle the file. **VS Code** (free, code.visualstudio.com)
is the usual choice; **Notepad** on Windows is fine. Never Word. After saving, re-upload
with **Add file → Upload files** — the same filename replaces the old one.

### 7c. What happens when someone writes to you

Once `FORM_ENDPOINT` is filled in, the form sends without leaving your page. The button
reads "Sending…", then the box is replaced by *"Thanks, that has come through. I'll come
back to you shortly."* The visitor stays on your site.

If the send fails — their connection drops, or Formspree is down — they get a message
telling them to WhatsApp you on 8774 6637 instead, so an enquiry isn't silently lost.

While `FORM_ENDPOINT` is still empty, pressing Send shows a reminder pop-up and nothing
is sent. That's deliberate: better a visible placeholder than a form that looks like it
worked.

### 7d. Test it

1. Open your live site and send yourself a message through the form.
2. The first time, Formspree emails you asking to confirm your address. Click the link
   in that email, or nothing will come through.
3. Send a second test. It should land in your inbox within a minute.

**If the reminder pop-up still appears**, the address didn't save. Open `index.html` on
GitHub again and check `FORM_ENDPOINT` — the usual causes are a missing quote mark, or
committing before the edit registered.

**If you get the WhatsApp fallback message**, the address saved but Formspree rejected
it. Check for a typo in the eight-character tail, and that you clicked the confirmation
link in Formspree's email.

---

## Step 8 — The daily Market Pulse

> **Already set up.** The scheduled task **Daily SG Property Pulse** runs weekdays at
> 6:39am Singapore time. You don't need to create anything. Read **How it works** and
> **Your part each morning** below; the rest is kept in case you ever want to rebuild
> or change it.

### How it works

Each weekday morning the task searches the last 24 hours of Singapore residential
property news, writes two to four items in your voice, and adds them to the bottom of
your `MarketPulse` tab with **`Live` set to `no`**.

It leaves yesterday's rows alone, so your site is never blank while you sleep.

It then sends you a notification with the items written out and a line telling you
exactly which cells to change, like *"Set F12 and F13 to yes. Set F10 and F11 to no."*

### Your part each morning

Read the items. Happy with them? Open the sheet and flip those cells. About a minute.

Not happy? Leave them at `no` and they never appear. Happy with one of two? Publish
just that one. Nothing reaches your website without you.

### What it will and won't write

It never names property portals, property blogs or rival agencies — no Stacked Homes,
no EdgeProp, no PropertyGuru. It writes the finding rather than the finder, so your
site doesn't advertise your competitors. It does name HDB, URA, MAS and CEA, because
citing official data adds authority rather than giving it away.

It never predicts prices, never says now is a good time to buy, and never implies a
return. Those are CEA advertising requirements, not style choices.

You still get the full source list, with links, in the message it sends you. That part
never appears on the website.

### If you ever need to rebuild it

1. In Claude, open **Scheduled** tasks.
2. **New task** → **Set up manually**.
3. **Name:** `Daily SG Property Pulse`
4. **Frequency:** weekdays, early morning. Weekends are thin for property news.
5. **Prompt:** paste the whole block below.
6. Save.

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
> Never name property portals, property blogs, listing sites or rival agencies in
> anything that goes on the website. Write the finding, not the finder. You may name
> HDB, URA, MAS, CEA and SingStat.
>
> Then write to the `MarketPulse` tab of my Google Sheet "Elizabeth - Website Data":
> read it first, then append today's rows with date (e.g. "22 Dec 2026"), tag,
> headline, summary, for_upgraders, and **live = "no"**. Do not change the live value
> of any existing row.
>
> Finally, tell me which cells to set to yes and which to set to no, list your sources
> with links, and give me the whole thing as one short message I can paste into
> WhatsApp, Instagram and Telegram.

Those last two instructions are the useful ones. The cell list makes approving it a
ten-second job, and the short version is ready to forward the moment you approve it,
so the site and your channels stay in step.

**If the connector can't write to the sheet,** change that write paragraph to:
*"Output the rows as a table I can paste into my sheet."*

### Why nothing publishes on its own

Every item carries figures and policy details, it goes out under your name with your
CEA number on the page, and CEA advertising rules apply to your website exactly as they
do to a flyer. So the task writes everything as `no` and waits for you.

Two minutes each weekday morning. If you notice yourself flipping cells without
reading, drop to three days a week. A slower feed you actually check is worth more than
a daily one you don't.

If you skip a day nothing breaks. Yesterday's rows stay live until you replace them, so
the site shows the last date you published rather than going blank.

---

## Step 9 — Let people subscribe

Three subscribe buttons can appear under the Market Pulse cards. Each one appears only
once you paste its link into `index.html`. Leave one empty and that button simply
doesn't show, so you can add them one at a time.

**Do WhatsApp first.** It has no follower requirement and it's where your clients
already are. Instagram second, since joining is one tap from a reel. Telegram only if
you want it. Email last, and not daily.

---

### 9a. WhatsApp channel — do this one first

A WhatsApp channel is a one-way broadcast. You post, followers read. They can react
with an emoji but not reply, and they can't see who else follows. It lands in their
Updates tab, next to the app they already check all day.

For Singapore families this is probably your strongest channel, and it has the lowest
barrier of the three: **anyone with a personal WhatsApp account can create one.** No
follower minimum, no eligibility, no waiting for a rollout.

**Create it:**

1. Open WhatsApp and go to the **Updates** tab, at the bottom.
2. Tap the **+** next to Channels, then **Create channel**.
3. Name it `SG Property Pulse`.
4. Write the description. People read this before following: *"A short read on
   Singapore residential property, each weekday morning. For families thinking about
   their next home."*
5. Add a photo — your headshot or your wordmark.
6. Tap **Create channel**.

**Get the link:** open the channel, tap its name for channel info, and copy the share
link. It looks like `whatsapp.com/channel/` followed by a code. There's a QR code there
too, which is worth saving for viewings and name cards.

**Put it on your website:** open `index.html` on GitHub and paste it here, in the
`CONFIG` block:

```js
  WHATSAPP_URL: "https://whatsapp.com/channel/YOURCODE",
```

Commit, and the WhatsApp button appears under Market Pulse.

**How people find it.** Three ways: your link, followers sharing it, and WhatsApp's
channel directory. There's no algorithm pushing it to anyone, so every follower comes
from you putting the link somewhere. Bio, reel captions, email signature, your website,
the QR code at viewings. Sharing it once and waiting doesn't work.

**Posting is manual.** WhatsApp has no way for the daily task to post for you, so you
paste it in yourself. The task gives you a ready-to-send version each morning, so it's
one copy and one paste after you've approved the update.

---

### 9b. Instagram broadcast channel

A broadcast channel is a one-way chat. You post, members read. Only you can send
messages; members can react and vote in polls, and any replies come to you privately
rather than to the group. It lands in their DM inbox, so it doesn't compete with the
feed algorithm.

**Check you're eligible.** You need a **public account with more than 1,000 followers**.
That's Instagram's own figure. You'll find plenty of guides online insisting on 10,000
with a Creator account — that was the rule when the feature launched in 2023 and those
pages were never updated. Ignore them.

One real catch: the feature is still rolling out. If you're public, over 1,000, and
still don't see the option, that's why. It isn't something you can fix by changing a
setting.

**Create it:**

1. Open Instagram and make sure your account is set to **public** (Settings → Account
   privacy). A private account can't start a channel.
2. Tap the **DM icon** (paper plane, top right of your feed).
3. Tap the **pencil / compose** icon.
4. Choose **Create channel**.
5. Name it. `SG Property Pulse` works — it says what it is, and it isn't your own name,
   so it reads as a thing worth joining rather than a fan club.
6. Turn on **Show on profile** so it appears on your profile for anyone who visits.
7. Create it.

**Then tell people it exists.** A channel nobody knows about stays empty:

- Share it to your story, and pin that story as a highlight
- Put the link in your bio
- Mention it at the end of a reel, once, in passing

**Put the link on your website:** copy the channel link, open `index.html` on GitHub,
and paste it between the quotes on this line in the `CONFIG` block:

```js
  IG_CHANNEL_URL: "https://ig.me/j/yourchannelcode",
```

Commit, and the Instagram button appears under Market Pulse.

**The one weakness, worth knowing before you rely on it.** A channel reaches people who
follow you. Someone arriving cold from your website may be asked to follow you first
before they can join. For your existing audience that's nothing; for a stranger who
found you on Google it's a hurdle. That's the gap Telegram fills.

Also: the channel stays public and joinable even if you later switch your profile to
private.

---

### 9c. Telegram channel

Worth adding second. No follow prompt, no Meta account needed, and it works for anyone
who finds you through Google, a referral, or a friend forwarding your link.

1. Open Telegram, tap the **menu (☰)** → **New Channel**.
2. Name it `Elizabeth · SG Property Pulse`.
3. Write a one-line description saying what it is and how often you post. People read
   this before joining: *"A short read on Singapore residential property, each weekday
   morning. For families thinking about their next home."*
4. Set it to **Public** and choose a link, e.g. `t.me/elizabethxhome`.
   - Public matters. A private channel can't be joined from a link on your website.
5. Under **Permissions**, turn off members' ability to post, so it stays a broadcast
   rather than a group chat.
6. **Post something before you promote it.** Two or three days of updates. An empty
   channel loses people who bother to click.
7. Paste the link into `index.html`:

```js
  TELEGRAM_URL: "https://t.me/elizabethxhome",
```

You're posting the same text to both channels, so the second one costs you one extra
paste a day. The daily task hands you that text already written.

---

### 9d. Email, later

Daily email is how you lose a list. Set this up only when you want a **weekly** roundup,
and treat it as a different thing from the daily pulse.

1. Sign up at **mailerlite.com** — free up to 1,000 subscribers.
2. Create a signup form and choose the **hosted page** version, so you get a link rather
   than code to embed.
3. Paste that link into `index.html`:

```js
  EMAIL_FORM_URL: "https://yourpage.mailerlite.com/xyz",
```

4. Write one welcome email before you collect a single address: what they'll get, how
   often, and a link to book a chat with you.

Email is the only one of the three where you own the contact details. Instagram and
Telegram own their audiences and can change the rules. If any of this is going to matter
in three years, it's the email list.

---

### Which to expect results from

Instagram will grow fastest because the audience exists. Telegram will be smaller but
the people who join are the ones who went looking. Email will be the slowest and the
most valuable per person.

None of them matter much until the daily pulse has been running for a few weeks and is
worth subscribing to. Build the habit first, then ask people to subscribe.

## Step 10 — Your own domain

Optional. `elizabethxhome.github.io/elizabeth-website` works perfectly well, and nothing
below changes how the site functions. It's about how the address looks on a name card.

### 10a. Which domain to buy

**`elizabethchua.sg`** — around S$35 to S$50 a year. Signals Singapore immediately,
which for a local property agent is the whole point. Individuals can register a plain
`.sg`; you don't need a company.

**`elizabethchua.com`** — around S$15 to S$25 a year. Cheaper, no verification step,
available from any registrar worldwide. Less locally rooted.

**`.com.sg` is not an option** unless you have an ACRA-registered business. A plain
`.sg` is the individual's route.

I'd go `.sg` for what you do. The extra S$25 a year buys a clearer signal than anything
else you could spend it on.

### 10b. Buying a .sg — the Singapore-specific bits

You cannot buy a `.sg` directly from SGNIC, the registry. You go through an
**SGNIC-accredited registrar**, and SGNIC keeps the current list at **sgnic.sg**. Check
there rather than trusting a search result, including this guide.

Registrars that are on that list and publish their prices include **Exabytes**,
**Vodien** and **Domain Registration Pte Ltd**. Prices and accreditation change, so
confirm against SGNIC's list on the day.

**The step people get caught by:** after registering, the administrative contact has
**21 calendar days** to verify identity with **Singpass**. Miss that window and SGNIC
suspends the domain. Do it the same day you buy, while you still remember.

Budget about 20 minutes: register, Singpass verification, then DNS below.

### 10c. Pointing it at your site

**Read this before you touch anything.** The moment you put a domain in GitHub's
Custom domain box, GitHub stops serving your site at the old `github.io` address and
redirects to the new one. If the domain isn't bought yet, or its DNS isn't set up, BOTH
addresses stop working and your site is offline until you undo it.

So the order matters. Do not set the custom domain in GitHub until you own the domain
and are sitting at your registrar's DNS page ready to add records.

**Step 1 — add the DNS records at your registrar first.**

In your registrar's DNS settings, add four **A records**, all with host `@`:

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

Then one **CNAME record**, host `www`, pointing at `elizabethxhome.github.io`, so
`www.elizabethchua.sg` works as well as the bare domain.

These are GitHub's current Pages addresses. They have changed before, so check them
against GitHub's own documentation on the day rather than trusting this page.

**Step 2 — wait for the records to spread.** Ten minutes to a few hours. You can carry
on using your site at its `github.io` address the whole time, because you haven't told
GitHub about the domain yet.

**Step 3 — now set it in GitHub.** Settings → Pages → Custom domain → type
`elizabethchua.sg` → Save. GitHub adds a `CNAME` file to your repository; leave it
there, it belongs.

**Step 4 — turn on HTTPS.** Once GitHub shows the domain as verified, tick **Enforce
HTTPS**. The tickbox stays greyed out until a certificate is issued, which can take
another hour. That's what gives visitors the padlock.

**If the site goes offline at any point:** clear the Custom domain box in Settings →
Pages, click Save, and delete the `CNAME` file from your repository if it's still
there. Your `github.io` address comes back within a minute or two. Nothing is lost.

### 10d. Before you buy

Two things worth doing first:

**Check with PropNex.** Agencies often have rules about personal websites and domains
carrying agent branding, and some require marketing material to be approved. Easier to
ask than to unwind.

**Check the name is free**, including the `.com`, even if you buy the `.sg`. If someone
else holds `elizabethchua.com`, you'll want to know that before you print it on
anything.

## Step 11 — Your site has four pages

They all live inside the one `index.html`. What comes after the `#` decides which shows.

| Page | Address | What it's for |
|---|---|---|
| Home | `/` or `/#home` | You, your track record, listings, news, videos |
| My Story | `/#story` | The longer personal piece |
| EC Check | `/#ec` | The readiness calculator, and where enquiries come from |
| Product | `/#system` | The digital product sales page |

Those are real addresses. You can put `/#ec` straight in your Instagram bio or a reel
caption and it opens on that page.

---

## Step 12 — Day to day: what to change where

| You want to | Where |
|---|---|
| Add, edit or remove a listing | Google Sheet, `Listings` tab |
| Hide a listing without deleting it | Set `Live` to `no` |
| Add a video tour to a listing | Paste the reel link in `Tour URL` |
| Publish the day's market news | `MarketPulse` tab, set today's rows to `yes` |
| Add a YouTube video | `YouTubeLearn` tab, paste the link, `Live` = yes |
| See who did the EC check | `ECLeads` tab |
| Change your story, headline or contact details | `index.html` |
| Swap a photo | Save the new one under the same filename, re-upload |
| Write the product page | `index.html`, the `#page-system` block |
| Add a subscribe button | `index.html` → `CONFIG` → paste the link |

**The rule of thumb:** anything that changes often lives in the sheet. Anything about
who you are lives in `index.html`.

---

## Step 13 — Editing `index.html`, step by step

You'll do this often, so it's worth learning the easy way once.

### 13a. Make the edit

1. Open your repository and click **`index.html`** in the file list
2. Click the **pencil icon**, top right of the file
3. Change what you want to change
4. Scroll to the bottom, click the green **Commit changes**, then confirm

It's live within a minute. **Check it in a private window** (Ctrl+Shift+N). Your normal
browser will keep serving you the old version for a while.

### 13b. Finding things in the file

GitHub's editor only loads the lines on screen, so **Ctrl+F often finds nothing even
when the text is there**. Two ways round it:

- **Jump by line number.** Add `#L570` to the end of the file's address to land on
  line 570.
- **Search the live page instead.** Open your site with `view-source:` in front of the
  address, find the exact words there, then scroll to them in the editor.

The file runs in this order, so you can scroll to roughly the right place:

| Roughly | What's there |
|---|---|
| Top quarter | All the styling. You rarely need this. |
| Second quarter | The home page, then the story page |
| Middle | The EC check page |
| Third quarter | The product page |
| Below that | `CONFIG` — every link you can change, in one block |
| Bottom | The code that reads your sheet and runs the EC check |

### 13c. What's safe to edit

**Text between tags** is always safe. In `<h2 class="section-title">Latest property
news.</h2>` you can change `Latest property news.` to anything you like. Don't touch
the `<h2 ...>` or `</h2>` around it.

**Lines in `CONFIG`** are safe. They all look like `NAME: "value"`. Change what's
between the quote marks and keep the quote marks and the comma.

**Leave alone** anything containing `{`, `}`, `=>` or `function`, unless you're
following an instruction from me.

### 13d. If you break something

Nothing is ever lost. GitHub keeps every version you've committed.

1. On the repository page, click **Commits**
2. Find the version from before your change
3. Click the **`...`** beside it and choose **Revert**

That safety net is the main reason to edit on GitHub rather than uploading from your
computer.

---

## Step 14 — Recording who does the EC check

The check works now, but nobody's details are saved. This connects it to your sheet.

### 14a. Create the script

1. Open your sheet, then **Extensions** → **Apps Script**
2. Delete whatever is in the editor
3. Open `apps-script-leads.gs` from your website folder, copy all of it, paste it in
4. Near the top, change the notification address to the inbox you want alerts in
5. Save

### 14b. Test it before touching the website

1. In the toolbar, pick **testRow** from the function dropdown and click **Run**
2. Google asks permission the first time. Choose your account, click **Advanced**, then
   **Go to (project name)**, then **Allow**. That's Google warning you about your own
   script, and it's expected.
3. Check your sheet. A tab called **ECLeads** should now exist with one test row.
4. Check your inbox for the alert.

Both arrived? Delete the test row and carry on.

### 14c. Publish the script

1. Top right, **Deploy** → **New deployment**
2. Click the gear beside **Select type** and choose **Web app**
3. **Execute as:** Me
4. **Who has access:** **Anyone**. It has to be Anyone or your site can't reach it.
   This doesn't expose your sheet; the script only accepts submissions.
5. **Deploy**, then copy the **Web app URL**

### 14d. Put it on the site

In `index.html`, find `LEADS_ENDPOINT` in the `CONFIG` block and paste the URL between
the quote marks. Commit.

Then **do the check yourself on the live site** with your own name and number, and
confirm a row appears. Google can't report a failure back to the page, so the site
says "I've got your details" either way. Looking is the only way to know.

**If you ever edit the script**, you must redeploy: **Deploy → Manage deployments →
edit → New version**. Saving alone doesn't update the live one.

### 14e. What you're now responsible for

You're collecting names, phone numbers and people's financial position. Under
Singapore's PDPA that comes with obligations. They're not onerous, but they're real:

- **Consent.** There's a tick box on the form saying what you'll use the details for.
  Don't remove it.
- **Use it only for what you said.** You said you'd contact them about their result.
  Adding them to a general marketing list is a different purpose and needs its own
  consent.
- **Don't pass it on.** The form says you won't.
- **Delete on request.** If someone asks, delete their row.
- **Keep the tab out of the published range.** Your sheet is published to the web so
  the site can read your listings. `ECLeads` must not be part of that. In **File →
  Share → Publish to web**, publish the specific tabs the site needs rather than the
  entire document, and leave `ECLeads` out.

That last one matters most. Do it before you share the EC check link anywhere.

---

## Step 15 — Filling in the product page

The page is built and empty. Every placeholder sits in `[square brackets]`, so search
the file for `[` and work through them top to bottom.

What to have ready first:

- **A name and a price**
- **A checkout link.** Gumroad, Lemon Squeezy or Stripe Payment Links all work and all
  handle delivering the file. Paste it into `PRODUCT_BUY_URL` in `CONFIG`.
- **A product image**, saved as `product-hero.jpg` beside `index.html`
- **Screenshots of real messages** for the testimonials, saved as `praise-1.jpg`
  through `praise-4.jpg`. Real ones, with permission, unedited.

On the countdown: `PRODUCT_DEADLINE` takes a real date, written as `"2027-01-31"`.
Leave it empty and no timer appears. If the price genuinely goes up on a date, set the
date. If it doesn't, leave it blank — a timer that resets every time someone reloads
the page is a lie, and people do notice.

A sales page carries the same CEA rules as the rest of your site. No promised outcomes,
no implied returns, no invented testimonials.

---

## Step 16 — The booking form

Your booking page at `/#book` shows a real form: your open times, pulled live from
your calendar, and the appointment written straight back into it. Until you finish
this step the page offers WhatsApp instead, so it's never broken, just manual.

This runs on a **second** Apps Script project. Keep it separate from the leads one.

### 16a. Create the project

1. Go to **script.google.com** and click **New project**
2. Delete whatever is in the editor
3. Open `apps-script-booking.gs` from your website folder, copy all of it, paste it in
4. Name the project `Discovery chat booking`

### 16b. Set your availability

Near the top of the script, change these:

- `NOTIFY_EMAIL` — where booking alerts go
- `SLOT_MIN` — how long a chat runs. Currently 20 minutes.
- `GAP_MIN` — breathing room between chats. Currently 10 minutes.
- `MIN_NOTICE_H` — how soon someone can book. Currently 3 hours.
- `DAYS_AHEAD` — how far ahead they can book. Currently 14 days.

Then `HOURS`, which is when you take chats. `0` is Sunday, `6` is Saturday:

```js
  1: [['10:00', '12:00'], ['14:00', '18:00']],
```

That means Monday mornings 10 to 12, afternoons 2 to 6. Put `[]` for a day you don't
take chats. These are the hours you're *willing* to be booked; anything already in your
calendar is removed automatically, so you don't have to keep two diaries.

### 16c. Set the timezone

**File** → **Project Settings**, and set the timezone to **(GMT+08:00) Singapore**. If
you skip this, people book slots at the wrong hour.

### 16d. Test before deploying

1. Pick **testSlots** from the function dropdown and click **Run**
2. Approve the Google permission prompt. Choose your account, **Advanced**, then
   **Go to (project name)**, then **Allow**.
3. Open **Execution log**. It prints how many open slots it found and the first few.

Read those times. Do they match when you actually want to be booked? Are your existing
commitments missing from the list, as they should be? Fix `HOURS` until the list looks
right. It's much easier to get this right here than after it's live.

### 16e. Deploy

1. **Deploy** → **New deployment** → gear → **Web app**
2. **Execute as:** Me
3. **Who has access:** **Anyone**
4. **Deploy**, then copy the **Web app URL**, ending in `/exec`

### 16f. Connect it

In `index.html`, find `BOOKING_API` in the `CONFIG` block and paste the URL between the
quote marks. Commit.

Open `/#book` in a private window. Your real times should appear. **Book one yourself**
and check three things: the event lands in your calendar, you get the alert email, and
the invite arrives at the address you booked with.

Then delete the test appointment.

**If you change the script later**, redeploy: **Deploy** → **Manage deployments** →
edit → **New version**. Saving alone doesn't update the live one.

### 16g. What it does about double-booking

When someone picks a slot, the script checks your calendar again before writing
anything. If it has gone while they were typing, they're told so and the times reload.
It isn't bulletproof against two people clicking in the same second, but for a handful
of chats a week it won't come up.

---

## Step 17 — When something looks wrong

| What you see | Why | Fix |
|---|---|---|
| 404 after setting up Pages | The folder was uploaded, not the files | Re-upload the files individually |
| Sample listings and a grey note | Sheet isn't public | Redo Step 3, both settings |
| A listing missing | `Live` isn't `yes` | Check for stray spaces in that cell |
| A listing you didn't want showing | `Live` is blank, which counts as yes | Type `no` |
| Empty box where a photo should be | Drive link is the wrong format | Step 6, the thumbnail pattern |
| Photo works for you, not for others | Drive file isn't shared | Set it to Anyone with the link |
| Market Pulse says "the first update goes up..." | No live rows yet | Normal before the first task run |
| Changes to `index.html` not showing | Browser cached the old one | Hard refresh with Ctrl+Shift+R, or use a private window |
| Your README shows instead of the site | No `index.html` at the repository root | Check the filename has no `(1)` or space in it |
| Site unreachable after setting a domain | Custom domain set before DNS was ready | Clear the Custom domain box, delete the `CNAME` file |
| EC check records nobody | `LEADS_ENDPOINT` empty, or script not deployed | Step 14 |
| EC check saved one row then stopped | Script edited but not redeployed | Deploy → Manage deployments → New version |
| Video thumbnails blank | The link isn't a YouTube address | Paste the plain `youtu.be/...` link |
| A page is blank | The address after `#` isn't one of the five | Use `#home`, `#story`, `#ec`, `#book` or `#system` |
| Booking page shows WhatsApp, not times | `BOOKING_API` empty, or the script isn't deployed | Step 16 |
| Times look wrong by hours | Script timezone isn't Singapore | Step 16c |
| Booking says it didn't go through | Script edited but not redeployed | Deploy → Manage deployments → New version |

---

## Last thing, before you tell anyone the address

Your CEA number (R071732B) is on the page, which means CEA advertising rules apply to
everything on it.

The Track Record numbers are specific past results, and the line under them says you
can't promise the same again. Keep that line. If you add a new case study, add the real
numbers, not rounded-up ones.

The daily Market Pulse is the part that carries ongoing risk, because it publishes
figures regularly. That's why nothing goes live until you set its row to `yes`.

The EC check is the other one to watch. It gives people a number they may act on, so
the fine print under it matters: it's an estimate, not a loan approval, and they should
get a bank's in-principle approval before booking anything. Don't remove that line.

Nothing on the site currently promises a return, predicts a price, or claims you're the
best at anything. Try to keep it that way as you edit — it's also what makes it read as
trustworthy.
