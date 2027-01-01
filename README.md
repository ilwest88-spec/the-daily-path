# WALK IN WISDOM

A mobile-friendly, year-long Bible study companion with a premium black and muted-gold design.

## The 365-day Bible course
- 365 daily full-chapter readings spanning all 66 books of the Bible
- Canonical journey from Genesis through Revelation
- Daily chapter context, guided study, practical application and prayer
- Full Scripture chapter text loaded from the public-domain World English Bible (WEB)
- Reading progress tracker for all 365 days
- Guided Bible study prompts
- Personal prayer journal and daily faith-practice tracker
- Separate Kabbalah & Practical Wisdom section, distinguished from Christian Scripture and doctrine

## Scripture translation
The app uses the World English Bible (WEB), a public-domain translation. Chapter text is retrieved from the Bible API when a daily reading is opened. An internet connection is required.

## Important limitations
- The daily notes provide book-level context and guided chapter-study prompts. They are not a verse-by-verse commentary.
- The Bible Study Companion uses guided prompts; it is not connected to a live AI service.
- The AI Companion requires a compatible Cloudflare Worker endpoint configured by the user. No AI service is included by default.
- Prayer entries, reading progress and habit checkmarks are stored in the browser on the current device only and do not sync across devices.
- The course starts at Day 1 on January 1 and advances one reading per day.

## Kabbalah content note
Kabbalah is a diverse Jewish mystical tradition. This section offers selected ideas as a separate reflective lens, not as a substitute for Scripture or a claim that Jewish and Christian doctrines are identical.

## Run locally
Open `index.html` in a modern browser with an internet connection.

## Publish with GitHub Pages
In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.
