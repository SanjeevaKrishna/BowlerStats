# ============================================================
#  BOWLERFOCUS CRICKET WEBSITE — COMPLETE MANUAL
#  For: Someone who has never coded before
#  Read this from top to bottom before doing anything
# ============================================================

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 1: UNDERSTANDING WHAT YOU HAVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Your website has these files:

cricket-website/
├── data/
│   └── matches.json          ← THE ONLY FILE YOU EDIT REGULARLY
├── public/
│   ├── photos/               ← PUT BOWLER PHOTOS HERE
│   └── robots.txt            ← Tells Google to index your site
├── pages/
│   ├── index.js              ← Homepage (do not edit)
│   ├── match/[matchId].js    ← Previous match pages (do not edit)
│   ├── matches.js            ← All matches list (do not edit)
│   ├── about.js              ← About page (do not edit)
│   ├── contact.js            ← Contact page (do not edit)
│   ├── privacy.js            ← Privacy policy (do not edit)
│   ├── disclaimer.js         ← Disclaimer (do not edit)
│   ├── advertise.js          ← Advertise page (do not edit)
│   └── sitemap.xml.js        ← Auto-generated sitemap (do not edit)
├── components/
│   ├── BowlingHistogram.js   ← The histogram chart (do not edit)
│   ├── Poll.js               ← The voting poll (do not edit)
│   ├── SponsorBanner.js      ← Local sponsor banner (do not edit)
│   ├── AdBlock.js            ← Google AdSense blocks (do not edit)
│   ├── Header.js             ← Top navigation (do not edit)
│   ├── Footer.js             ← Bottom footer (do not edit)
│   └── SEOHead.js            ← SEO & Google meta tags (do not edit)
├── styles/
│   └── globals.css           ← All styling (do not edit unless advised)
├── package.json              ← Project info (do not edit)
├── next.config.js            ← Next.js settings (do not edit)
└── .gitignore                ← Files to hide from GitHub (do not edit)

RULE: You only ever need to edit matches.json and add photos.
Everything else runs automatically.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 2: SETTING UP YOUR COMPUTER (ONE TIME ONLY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 1: Install Node.js
-----------------------
1. Open your browser
2. Go to: https://nodejs.org
3. Click the big green button that says "LTS" (Long Term Support)
4. Download and install it like any normal software
5. After installation, open "Command Prompt" (Windows) or "Terminal" (Mac)
6. Type this and press Enter:
   node --version
7. You should see something like: v20.11.0
   If you see a version number, Node.js is installed. ✅

STEP 2: Install Git
-------------------
1. Go to: https://git-scm.com/downloads
2. Download for your operating system (Windows/Mac)
3. Install it with default settings (just keep clicking Next)
4. After installation, in Command Prompt/Terminal type:
   git --version
5. You should see: git version 2.43.0 (or similar) ✅

STEP 3: Create a GitHub Account
---------------------------------
1. Go to: https://github.com
2. Click "Sign Up"
3. Choose a username (example: cricketbowlerfocus)
4. Use your email and create a password
5. Verify your email
6. You now have a GitHub account ✅

STEP 4: Create a Vercel Account
---------------------------------
1. Go to: https://vercel.com
2. Click "Sign Up"
3. Choose "Continue with GitHub" (use the same account you just made)
4. This links Vercel to GitHub automatically ✅

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 3: PUTTING YOUR CODE ON GITHUB (ONE TIME ONLY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 1: Create a Repository on GitHub
---------------------------------------
1. Log in to github.com
2. Click the "+" button in the top right corner
3. Click "New repository"
4. Repository name: bowlerfocus-cricket
5. Make sure "Public" is selected (required for free Vercel)
6. Do NOT check any boxes (no README, no .gitignore)
7. Click "Create repository"
8. You will see a page with commands. Copy the URL shown.
   It looks like: https://github.com/yourusername/bowlerfocus-cricket.git

STEP 2: Upload Your Files to GitHub
-------------------------------------
1. Open Command Prompt (Windows) or Terminal (Mac/Linux)
2. Navigate to your project folder. Type:
   cd path/to/your/cricket-website
   (Example on Windows: cd C:\Users\YourName\Downloads\cricket-website)
   (Example on Mac: cd ~/Downloads/cricket-website)

3. Type these commands ONE BY ONE, pressing Enter after each:

   git init
   git add .
   git commit -m "First upload of BowlerFocus Cricket website"
   git branch -M main
   git remote add origin https://github.com/yourusername/bowlerfocus-cricket.git
   git push -u origin main

4. It will ask for your GitHub username and password.
   NOTE: For password, you need a "Personal Access Token" not your real password.
   - Go to github.com → Click your profile photo → Settings
   - Scroll down to "Developer settings" → Personal access tokens → Tokens (classic)
   - Click "Generate new token (classic)"
   - Note: "For cricket website"
   - Expiration: 1 year
   - Check the box "repo"
   - Click "Generate token"
   - COPY the token immediately (you only see it once!)
   - Use this token as your password when git asks

5. After pushing, go to github.com/yourusername/bowlerfocus-cricket
   You should see all your files there ✅

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 4: DEPLOYING TO VERCEL (ONE TIME ONLY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 1: Connect GitHub to Vercel
----------------------------------
1. Go to vercel.com and log in
2. Click "Add New" → "Project"
3. You will see your GitHub repositories listed
4. Find "bowlerfocus-cricket" and click "Import"

STEP 2: Configure the Project
--------------------------------
1. Framework Preset: It should auto-detect "Next.js" ✅
2. Root Directory: Leave as is (default)
3. Build Command: Leave as is (next build)
4. Output Directory: Leave as is
5. Click "Deploy"

STEP 3: Wait for Deployment
-----------------------------
1. Vercel will build your site (takes 2-3 minutes first time)
2. You will see green checkmarks as it builds
3. When done, you get a URL like: bowlerfocus-cricket.vercel.app
4. Click "Visit" to see your live website! 🎉

STEP 4: Set Your Site URL in Vercel
--------------------------------------
1. In Vercel, go to your project
2. Click "Settings" → "Environment Variables"
3. Add:
   Name: NEXT_PUBLIC_SITE_URL
   Value: https://bowlerfocus-cricket.vercel.app
4. Click "Save"
5. Go back and click "Redeploy" → "Redeploy" to apply the change

STEP 5: Update robots.txt with Your URL
-----------------------------------------
1. Open the file: public/robots.txt
2. Change the last line from:
   Sitemap: https://your-site.vercel.app/sitemap.xml
   To:
   Sitemap: https://bowlerfocus-cricket.vercel.app/sitemap.xml
3. Save the file
4. Push to GitHub again (see Part 5)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 5: HOW TO PUSH UPDATES TO GITHUB (EVERY TIME YOU EDIT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every time you edit matches.json or add photos, you push to GitHub.
Vercel automatically rebuilds and your live site updates in ~2 minutes.

Open Command Prompt/Terminal, navigate to your folder, and type:

   git add .
   git commit -m "Updated match: RCB vs SRH"
   git push

That's it! Three commands every time.

TIP: Make the commit message describe what you changed:
   "Updated live match RCB vs SRH"
   "Added MI vs KKR match results"
   "Updated bowler photos for CSK match"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 6: HOW TO EDIT MATCH DATA (THE MOST IMPORTANT PART)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Open the file: data/matches.json

This file has three main sections:

SECTION 1: siteInfo (edit once to set your site name)
------------------------------------------------------
"siteInfo": {
  "siteName": "BowlerFocus Cricket",     ← Your website name
  "tagline": "Where Bowlers Get the Spotlight",
  "description": "The only cricket...",  ← Google search description
  "logoText": "BF"                       ← 2 letters shown in header
}

SECTION 2: currentMatch (TODAY'S MATCH - edit every match day)
---------------------------------------------------------------
"currentMatch": {
  "id": "match-2026-03-27-rcb-srh",   ← IMPORTANT: unique ID, format: match-YYYY-MM-DD-team1-team2
  "isLive": true,                      ← true = shows LIVE badge
  "matchName": "RCB vs SRH",          ← Shown as big heading
  "tournament": "IPL 2026",           ← Tournament name
  "venue": "M. Chinnaswamy Stadium, Bengaluru",
  "date": "2026-03-27",               ← Format: YYYY-MM-DD
  "time": "7:30 PM IST",
  "status": "In Progress",            ← "In Progress" or "Completed"
  "result": "",                       ← Leave empty during match. After: "RCB won by 7 runs"
  
  "teamA": {                          ← The BOWLING team (team that bowled)
    "name": "Royal Challengers Bengaluru",
    "shortName": "RCB",               ← Short name shown in UI
    "color": "#CC0000",               ← Team colour (hex code)
    "secondaryColor": "#FFD700",
    "score": "185/6",                 ← Their batting score
    "overs": "20",
    "inningsDescription": "RCB Bowled Very Well",  ← Shown below histogram
    
    "bowlers": [                      ← List of bowlers. Add as many as needed.
      {
        "id": "b1",                   ← Must be unique per bowler: b1, b2, b3...
        "name": "Krunal Pandya",      ← Full name
        "shortName": "Krunal",        ← Short name shown in photo circle
        "overs": [12, 15, 8],         ← RUNS GIVEN in each over they bowled
        "wickets": [0, 0, 0],         ← 1 = wicket in that over, 0 = no wicket
        "photoFile": "krunal.jpg",    ← Photo filename (see Part 7)
        "photoUploaded": false        ← Change to true after uploading photo
      },
      ...more bowlers...
    ]
  },

  "teamB": {                         ← The other team's bowling
    ...same format as teamA...
  },

  "poll": {
    "question": "Who Bowled Best Today?",
    "options": [                     ← EXACTLY 10 names for the poll
      "Bowler Name 1",
      "Bowler Name 2",
      ...10 total...
    ]
  },

  "localSponsor": {
    "show": true,                    ← false = hide the sponsor banner
    "name": "Sri Venkateswara Electronics",
    "bannerText": "Best Electronics in Hyderabad!",
    "bannerSubtext": "📍 Dilsukhnagar | 📞 9876543210",
    "bannerColor": "#1a3a6e",        ← Banner background colour
    "link": "#"                      ← Sponsor's website URL or "#"
  }
}

SECTION 3: previousMatches (ARCHIVE of old matches)
----------------------------------------------------
This is an array (list) of old matches. Each one has the SAME structure as currentMatch.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 7: DAILY WORKFLOW — WHAT TO DO EACH MATCH DAY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

BEFORE THE MATCH (1-2 hours before):
======================================

1. Open matches.json in any text editor (Notepad on Windows, TextEdit on Mac, 
   or better: download Notepad++ for Windows or VS Code for Mac)

2. FIRST: Move yesterday's currentMatch to previousMatches
   - Select the entire "currentMatch": { ... } block
   - Copy it
   - Go to "previousMatches": [ ... ]
   - Paste it as the FIRST item inside the square brackets
   - Change "isLive": true to "isLive": false
   - Add the result: "result": "RCB won by 7 runs"
   - Add a comma after it if there's more matches

3. Update currentMatch with today's match details:
   - Change "id" to: "match-2026-03-28-mi-kkr" (today's date + teams)
   - Change "matchName" to: "MI vs KKR"
   - Change "venue", "date", "time"
   - Change "isLive" to: true
   - Clear "result": ""
   - Clear "status": "In Progress"

4. Update teamA bowlers list:
   - Change "name" and "shortName" for each bowler
   - Set "overs": [] (empty, you'll fill during match)
   - Set "wickets": [] (empty)
   - Set "photoFile": "bowlername.jpg"
   - Set "photoUploaded": false

5. Same for teamB

6. Update the poll options with today's bowler names

7. Update localSponsor with today's sponsor (or set "show": false)

8. Save the file

9. Push to GitHub:
   git add .
   git commit -m "Setup for MI vs KKR match"
   git push

DURING THE MATCH (update over-by-over):
=========================================

After EACH OVER, update matches.json:

Example: Bumrah just bowled his first over and gave 8 runs, took 1 wicket.

Find Bumrah in the bowlers array and change:
  "overs": []        →  "overs": [8]
  "wickets": []      →  "wickets": [1]

After his second over (gave 6 runs, no wicket):
  "overs": [8, 6]
  "wickets": [1, 0]

Save → Push to GitHub → Vercel rebuilds in ~60 seconds → Site updates!

HOW TO ENTER DATA CORRECTLY:
- "overs" = list of runs given each over. [8, 12, 6] means 3 overs bowled: 8, 12, 6 runs
- "wickets" = 1 for wicket, 0 for no wicket. Must match length of "overs"
- If a bowler gave 8 runs and took a wicket: overs: [8], wickets: [1]
- If a bowler gave 8 runs and no wicket: overs: [8], wickets: [0]
- The "W" symbol appears above the bar automatically when wickets value is 1

AFTER THE MATCH:
==================
1. Set "isLive": false
2. Set "status": "Completed"  
3. Set "result": "RCB won by 14 runs"
4. Update "inningsDescription" with a brief summary for each team
5. Update "score" with final scores: "192/4"
6. Push to GitHub

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 8: HOW TO UPLOAD BOWLER PHOTOS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FOLDER STRUCTURE FOR PHOTOS:
------------------------------
Photos go inside: public/photos/[match-id]/

Example for RCB vs SRH match (id: "match-2026-03-27-rcb-srh"):
  public/photos/match-2026-03-27-rcb-srh/krunal.jpg
  public/photos/match-2026-03-27-rcb-srh/bhuvi.jpg
  public/photos/match-2026-03-27-rcb-srh/harshal.jpg
  public/photos/match-2026-03-27-rcb-srh/patcummins.jpg
  etc.

PHOTO REQUIREMENTS:
--------------------
- Format: .jpg or .png
- Size: Ideally square (1:1 ratio) like 200x200 pixels or 400x400 pixels
- File size: Keep under 200KB per photo for fast loading
- How to resize: Use any photo editor, or go to https://squoosh.app (free online)

HOW TO NAME PHOTOS:
--------------------
In matches.json, each bowler has "photoFile": "krunal.jpg"
The filename you put in matches.json MUST match the actual file you upload.

STEPS:
1. Create folder: public/photos/match-2026-03-27-rcb-srh/
2. Copy your bowler photos into that folder
3. Rename the files to match what's in matches.json
4. In matches.json, change "photoUploaded": false to "photoUploaded": true for that bowler
5. Push to GitHub

HOW TO GET PHOTOS:
-------------------
- Download from Google Images (search "Krunal Pandya cricket")
- Right-click the image → Save Image As → save it with the correct filename
- IMPORTANT: Only use photos for your personal/non-commercial fan site
  When you get AdSense, use only royalty-free or your own photos

IF A BOWLER HAS NO PHOTO:
--------------------------
- Leave "photoFile": ""
- The circle will show the bowler's initials automatically (like "KP" for Krunal Pandya)
- This looks fine! You don't need to have photos for everyone

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 9: HOW PREVIOUS MATCHES WORK ON GOOGLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THIS IS THE ANSWER TO YOUR BIGGEST DOUBT:

When someone searches "MI vs CSK IPL 2026 bowling" on Google, how does your match appear?

Here's how it works step by step:

1. When you push to GitHub, Vercel rebuilds your site
2. During the rebuild, Next.js reads your matches.json
3. For each match in "previousMatches", Next.js creates a SEPARATE HTML PAGE:
   - /match/match-2026-03-25-mi-csk
   - /match/match-2026-03-24-rcb-kkr
   - etc.
4. Each page has its own title and description (from your JSON data)
5. Google's crawler visits your site and discovers these pages via your sitemap
6. Google indexes each page separately
7. When someone searches "MI vs CSK bowling stats", Google can show your specific page

IMPORTANT: This means each match AUTOMATICALLY gets its own Google-searchable page
just from you adding it to the previousMatches array!

The URL for each match is: yoursite.vercel.app/match/[match-id]
Example: bowlerfocus-cricket.vercel.app/match/match-2026-03-25-mi-csk

You do NOT need to create any new files. Just update matches.json.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 10: GETTING YOUR SITE ON GOOGLE SEARCH (SEO)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 1: Submit to Google Search Console
-----------------------------------------
1. Go to: https://search.google.com/search-console
2. Click "Start Now" and sign in with your Google account
3. Click "Add Property"
4. Choose "URL prefix"
5. Enter your Vercel URL: https://bowlerfocus-cricket.vercel.app
6. Click "Continue"
7. Google will ask you to verify ownership. Choose "HTML tag" method:
   - Copy the meta tag Google gives you (looks like: <meta name="google-site-verification" content="XXXXXXX" />)
   - Open pages/SEOHead.js in your editor
   - Find the line with <link rel="icon" .../>
   - Add the verification meta tag just above it
   - Save → Push to GitHub → Wait for Vercel to rebuild
   - Come back to Google Search Console and click "Verify"

STEP 2: Submit Your Sitemap
-----------------------------
1. In Google Search Console, click "Sitemaps" in the left menu
2. Enter: sitemap.xml
3. Click "Submit"
4. Google will start crawling your site within 1-7 days

STEP 3: SEO Tips to Rank Higher
---------------------------------
a) MATCH NAMES: Use full match names in the JSON.
   Instead of "MI vs CSK", use "Mumbai Indians vs Chennai Super Kings IPL 2026"
   Google searches more often use full team names.

b) DESCRIPTIONS: Make your inningsDescription informative:
   Instead of "RCB bowled well", use:
   "RCB's Bhuvneshwar Kumar took 2 wickets while Harshal Patel was most economical, 
    giving only 6 runs in 2 overs, as RCB restricted CSK to 165."
   Google rewards pages with more descriptive content.

c) FREQUENCY: Update your site with every IPL match. Google rewards regularly updated sites.

d) WAIT: New sites take 2-6 weeks to appear in Google. This is normal. Don't panic.

e) SEARCH YOURSELF: After 2 weeks, search "bowlerfocus cricket" on Google. 
   If your site appears, it's indexed!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 11: GETTING A CUSTOM DOMAIN (OPTIONAL BUT RECOMMENDED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Instead of bowlerfocus-cricket.vercel.app, you can have bowlerfocus.in

1. Buy a domain from: GoDaddy, Namecheap, or BigRock (India)
   - .in domains cost about ₹600-900/year
   - .com domains cost about ₹800-1200/year
   - Search for your desired name and buy

2. In Vercel:
   - Go to your project → Settings → Domains
   - Click "Add Domain"
   - Enter your domain: bowlerfocus.in
   - Vercel will show you DNS settings to configure

3. In your domain provider:
   - Find "DNS Settings" or "Nameservers"
   - Add the CNAME or A record Vercel shows you
   - Takes 24-48 hours to activate

4. Update robots.txt and your environment variable with the new domain

A custom domain makes your site look more professional for Google AdSense approval.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 12: HOW TO ADD GOOGLE ADSENSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

REQUIREMENTS BEFORE APPLYING:
- Your site must be live for at least 2-4 weeks
- You must have at least 10-15 pages (you'll have this once you add 10+ matches)
- You must have a Privacy Policy page ✅ (already created)
- You must have original content ✅ (your match data is original)
- Your site must not violate Google's content policies

APPLYING:
1. Go to: https://adsense.google.com
2. Sign in with your Google account
3. Click "Get Started"
4. Enter your website URL
5. Fill in your payment information (bank account details)
6. Wait for approval (takes 2-4 weeks)

AFTER APPROVAL:
1. Google will give you a Publisher ID like: ca-pub-1234567890123456
2. Open: pages/SEOHead.js
3. Find this commented line:
   {/* <script async src="https://pagead2...client=ca-pub-XXXXXXXX" ...></script> */}
4. Remove the {/* and */} comment markers
5. Replace XXXXXXXXXXXXXXXX with your actual Publisher ID
6. Save and push to GitHub

ACTIVATING AD BLOCKS:
1. Open: components/AdBlock.js
2. You will see a commented-out <ins> block
3. Remove the {/* and */} around it
4. Replace XXXXXXXXXXXXXXXX with your Publisher ID
5. Replace the data-ad-slot value with actual slot IDs from AdSense dashboard
6. Save and push to GitHub

UNTIL ADSENSE IS APPROVED:
- Your local sponsor banners earn you money in the meantime!
- Charge businesses ₹500-2000 per match day for a banner
- Show them the website and how many people watch cricket

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 13: LOCAL SPONSOR BANNERS — HOW TO USE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In matches.json, each match has a "localSponsor" section:

"localSponsor": {
  "show": true,
  "name": "Sri Venkateswara Electronics",
  "bannerText": "Best Electronics in Hyderabad - Visit Us Today!",
  "bannerSubtext": "📍 Dilsukhnagar | 📞 9876543210",
  "bannerColor": "#1a3a6e",
  "link": "https://www.theirbusiness.com"
}

TO CHANGE COLOUR: Use any hex colour code. Get colours from https://colorpicker.me
Examples:
  Red: #CC0000
  Blue: #1a3a6e
  Green: #1a6e2a
  Orange: #FF6200
  Purple: #4a1a6e

TO TURN OFF: Set "show": false

PRICING SUGGESTION FOR LOCAL SPONSORS:
- Match day banner: ₹500-1000
- Series sponsorship (whole tournament): ₹5000-10000
- You can charge more as your traffic grows

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 14: TEAM COLOURS — HOW TO CHANGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In matches.json, each team has:
  "color": "#CC0000"         ← Main histogram bar colour
  "secondaryColor": "#FFD700" ← Accent colour (currently unused, for future use)

IPL TEAM COLOURS (approximate):
  RCB:  "#CC0000" (red)
  MI:   "#004BA0" (blue)
  CSK:  "#F9CD05" (yellow)
  SRH:  "#FF6200" (orange)
  KKR:  "#3A225D" (purple)
  DC:   "#0078BC" (blue)
  PBKS: "#DDAF34" (gold)
  RR:   "#EA1A6E" (pink)
  LSG:  "#A9CCDA" (light blue)
  GT:   "#1C1C5E" (navy)

Get more colours from: https://htmlcolorcodes.com/color-picker

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 15: THE POLL — HOW TO USE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each match has:
"poll": {
  "question": "Who Bowled Best Today?",
  "options": [
    "Bowler 1",
    "Bowler 2",
    ...
    "Bowler 10"
  ]
}

RULES:
- Keep exactly 10 options (you can have fewer but 10 is ideal)
- Use the same names as your bowlers in the histogram
- The poll automatically handles votes (stored in each user's browser)
- Votes are per-user per-match (stored locally, not in a database)
- You cannot see the total votes — this is a limitation of the free version
  (To see server-side vote counts, you would need a database — an upgrade for later)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 16: HANDLING TRAFFIC GROWTH — FREE vs PAID
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

YOUR QUESTION: What when user base becomes more?

FREE VERCEL TIER LIMITS:
- 100GB bandwidth per month
- Unlimited deployments
- Serverless function: 100GB-hours per month
- Good for: Up to ~50,000-100,000 visitors per month

YOUR SITE IS VERY LIGHT:
Since your site uses Static Site Generation (getStaticProps), most pages are
pre-built as HTML files. This means:
- Very fast loading
- Very low server usage
- Handles traffic spikes well (during live IPL matches)

WHEN YOU NEED TO UPGRADE:
- If you get 100,000+ visitors per month consistently, consider Vercel Pro (₹1500/month)
- But honestly, with your current static architecture, you can handle 500,000+ visits
  on the free tier without any issue

THINGS THAT SCALE AUTOMATICALLY WITH FREE VERCEL:
- Static HTML pages: ✅ Unlimited
- Images from /public: ✅ Up to 100GB/month bandwidth
- JavaScript: ✅ Unlimited

ONE THING THAT DOESN'T SCALE ON FREE:
- The poll votes are stored in user's browser (localStorage), not a database
- This means you can't see total vote counts centrally
- But this also means NO server load from voting at all! It's actually an advantage for free tier

BOTTOM LINE: You won't need to pay or change servers until you're getting
lakhs of visitors daily. The free Vercel tier is genuinely very generous.
Don't worry about this until you actually have that problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 17: TESTING LOCALLY ON YOUR OWN COMPUTER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before pushing to GitHub, you can see changes on your computer first:

1. Open Command Prompt/Terminal
2. Navigate to your project folder:
   cd path/to/cricket-website

3. First time only — install dependencies:
   npm install

4. Start local development server:
   npm run dev

5. Open browser and go to: http://localhost:3000
6. You see your website running locally!

7. Now edit matches.json → Save → Browser auto-refreshes ✅

8. When happy with changes, push to GitHub:
   git add .
   git commit -m "Your message"
   git push

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 18: COMPLETE EXAMPLE — ADDING A BRAND NEW MATCH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SCENARIO: Today is March 28, 2026. Match is MI vs KKR.

STEP 1: Move yesterday's match to previousMatches
--------------------------------------------------
Open matches.json. Find:
  "currentMatch": {
    "id": "match-2026-03-27-rcb-srh",
    ...lots of data...
    "localSponsor": { ... }
  }

Copy that whole block. Go to:
  "previousMatches": [

Paste it as the first item inside the [ brackets.
Add a comma after it if there are more matches.
Change in the pasted block:
  "isLive": false
  "status": "Completed"
  "result": "SRH won by 7 runs"

STEP 2: Rewrite currentMatch for today's match
-----------------------------------------------
Replace currentMatch with:

"currentMatch": {
  "id": "match-2026-03-28-mi-kkr",
  "isLive": true,
  "matchName": "Mumbai Indians vs Kolkata Knight Riders",
  "tournament": "IPL 2026",
  "venue": "Wankhede Stadium, Mumbai",
  "date": "2026-03-28",
  "time": "7:30 PM IST",
  "status": "In Progress",
  "result": "",
  "teamA": {
    "name": "Mumbai Indians",
    "shortName": "MI",
    "color": "#004BA0",
    "secondaryColor": "#D4AC0D",
    "score": "0/0",
    "overs": "0",
    "inningsDescription": "Match in progress",
    "bowlers": [
      {
        "id": "b1",
        "name": "Jasprit Bumrah",
        "shortName": "Bumrah",
        "overs": [],
        "wickets": [],
        "photoFile": "bumrah.jpg",
        "photoUploaded": false
      },
      {
        "id": "b2",
        "name": "Hardik Pandya",
        "shortName": "Hardik",
        "overs": [],
        "wickets": [],
        "photoFile": "hardik.jpg",
        "photoUploaded": false
      }
    ]
  },
  "teamB": {
    "name": "Kolkata Knight Riders",
    "shortName": "KKR",
    "color": "#3A225D",
    "secondaryColor": "#D4AC0D",
    "score": "0/0",
    "overs": "0",
    "inningsDescription": "Match in progress",
    "bowlers": [
      {
        "id": "b1",
        "name": "Varun Chakravarthy",
        "shortName": "Varun",
        "overs": [],
        "wickets": [],
        "photoFile": "varun.jpg",
        "photoUploaded": false
      }
    ]
  },
  "poll": {
    "question": "Who Will Bowl Best Today?",
    "options": [
      "Jasprit Bumrah",
      "Hardik Pandya",
      "Varun Chakravarthy",
      "Other 1",
      "Other 2",
      "Other 3",
      "Other 4",
      "Other 5",
      "Other 6",
      "Other 7"
    ]
  },
  "localSponsor": {
    "show": false,
    "name": "",
    "bannerText": "",
    "bannerSubtext": "",
    "bannerColor": "#1a3a6e",
    "link": "#"
  }
}

STEP 3: Save the file
STEP 4: Push to GitHub
  git add .
  git commit -m "New match: MI vs KKR 28 March 2026"
  git push

STEP 5: Wait 2 minutes → Your live site is updated!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 19: JSON EDITING RULES — AVOID MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

JSON has strict rules. One wrong character breaks the whole site. Rules:

1. STRINGS must be in double quotes: "Hello" ✅  'Hello' ❌  Hello ❌
2. NUMBERS have no quotes: 12 ✅  "12" ❌
3. TRUE/FALSE have no quotes: true ✅  "true" ❌
4. LISTS use square brackets: [1, 2, 3] ✅
5. OBJECTS use curly brackets: {"key": "value"} ✅
6. LAST ITEM in a list has NO comma after it
7. All OTHER items DO have a comma after them

COMMON MISTAKES:
  ❌ "overs": [12, 8,]     ← Extra comma at end
  ✅ "overs": [12, 8]

  ❌ "isLive": True        ← Capital T
  ✅ "isLive": true

  ❌ "name": 'Bumrah'      ← Single quotes
  ✅ "name": "Bumrah"

  ❌ "show": "false"       ← false in quotes
  ✅ "show": false

HOW TO CHECK IF JSON IS VALID:
1. Copy all the text from matches.json
2. Go to: https://jsonlint.com
3. Paste it and click "Validate JSON"
4. If it says "Valid JSON" ✅ — you're good to push
5. If it shows an error, it tells you the line number where the mistake is

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 20: QUICK REFERENCE CHEATSHEET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EVERY MATCH DAY:
  1. Open matches.json
  2. Move currentMatch → first item in previousMatches (set isLive:false, add result)
  3. Rewrite currentMatch with today's match
  4. Validate JSON at jsonlint.com
  5. Push: git add . → git commit -m "Today's match" → git push
  6. Update overs during match → git add . → git commit → git push
  7. After match: set isLive:false, add result, push again

PHOTO UPLOAD:
  1. Get photo (square, under 200KB)
  2. Put in: public/photos/[match-id]/filename.jpg
  3. In JSON: set "photoFile": "filename.jpg" and "photoUploaded": true
  4. Push to GitHub

SPONSOR BANNER:
  1. Edit "localSponsor" in currentMatch
  2. Set "show": true
  3. Fill bannerText, bannerSubtext, bannerColor
  4. Push to GitHub

SEO:
  1. Submit to Google Search Console
  2. Submit sitemap: yoursite.vercel.app/sitemap.xml
  3. Use full team names in matchName field
  4. Write detailed inningsDescription

COMMON TERMINAL COMMANDS:
  cd foldername          ← Enter a folder
  cd ..                  ← Go back one folder
  git add .              ← Stage all changes
  git commit -m "msg"   ← Save changes with message
  git push               ← Upload to GitHub
  npm install            ← Install dependencies (first time only)
  npm run dev            ← Run locally at localhost:3000

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 21: RECOMMENDED FREE TOOLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TEXT EDITOR (for editing JSON and code files):
  VS Code — https://code.visualstudio.com (FREE, best option)
  After installing, open your cricket-website folder in VS Code.
  It highlights JSON errors, shows line numbers, makes editing easier.

JSON VALIDATOR:
  https://jsonlint.com (FREE)

IMAGE RESIZER:
  https://squoosh.app (FREE, runs in browser)

COLOUR PICKER:
  https://htmlcolorcodes.com/color-picker (FREE)

FAVICON GENERATOR (site icon in browser tab):
  https://favicon.io (FREE)
  Create a cricket ball or "BF" favicon
  Download and put in: public/favicon.ico

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONGRATULATIONS! You now know everything to run this website.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Summary of your tech stack:
  Next.js  → Builds the website pages
  JSON     → Your database (you edit this!)
  GitHub   → Stores your code
  Vercel   → Makes it live on the internet
  Google   → Finds it in search (via sitemap + SEO)
  AdSense  → Earns you money (apply after 2-4 weeks)

Your workflow every match day:
  matches.json → GitHub → Vercel → Live Website → Google

Good luck with BowlerFocus Cricket! 🏏
