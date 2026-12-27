# THE DAILY PATH 2027 — Roman Catholic Edition

A static, iPhone-friendly 365-day course built around the **73-book Roman Catholic Bible**.

## What is included
- 365 dated lessons from 1 January to 31 December 2027.
- A canonical reading schedule covering all 73 Catholic books and 1,334 chapters in the chapter-count scheme used by this course.
- The seven deuterocanonical books: Tobit, Judith, Wisdom, Sirach, Baruch, 1 Maccabees and 2 Maccabees.
- Catholic additions to Esther and Daniel included in the chapter schedule.
- Daily passage focus, study questions, historical/literary orientation, Catholic theological connection and Catechism cross-reference.
- Comparison prompts for Catholic Bible translations (NABRE and RSV-CE/RSV-2CE).
- An optional Jewish Kabbalah comparison strand, clearly distinguished from Catholic doctrine.
- Philosophy, practical action, reflection, prayer, weekly reviews, monthly reviews and a glossary.
- Offline-capable PWA, progress tracking, bookmarks and private local journal.
- No OpenAI API, Supabase, paid database or server required.

## Important content note
This is a substantial structured course draft, not a formally approved Church curriculum or a substitute for a Catholic study Bible, priest, catechist or qualified biblical scholar. The Catechism references are study pointers. Historical and literary notes are concise orientation, not a full scholarly commentary. Review difficult passages with a reliable Catholic study Bible and the sources listed in `COURSE-GUIDE.md`.

## Bible canon and chapter numbering
The schedule uses the common English Catholic order of 73 books and the following chapter counts: Esther 16, Baruch 6 (including the Letter of Jeremiah as Baruch 6), Daniel 14 (including Susanna and Bel and the Dragon), and Malachi 4. The Prayer of Azariah and Song of the Three Young Men are included within Daniel 3 in Catholic editions. Psalm references use modern Hebrew numbering; some older Vulgate-based editions number Psalms differently. Check your Bible edition where chapter divisions differ.

## The 15-minute format
The 15 minutes are for a focused study session: key passage, context, Catholic connection, reflection and prayer. The full reading allocation averages 3–4 chapters per day and may take longer. Complete the remaining chapters as extended reading, split them across the day or use an audio Bible. Do not rush Scripture to meet a timer.

## Deploy with GitHub and Vercel
1. Download and extract this ZIP.
2. Upload the contents of the extracted folder into the root of your GitHub repository. The files `index.html`, `app.js`, `styles.css`, `manifest.webmanifest`, `sw.js`, and the `data/` and `assets/` folders must sit at the repository root.
3. In Codespaces, run:
   ```bash
   git add -A
   git commit -m "Rebuild The Daily Path as Catholic 2027 course"
   git push origin main
   ```
4. Vercel should redeploy from GitHub. For a static deployment use:
   - Framework Preset: Other
   - Build Command: empty
   - Output Directory: `.`
   - Install Command: empty
   - Root Directory: `.`
5. Open the Vercel URL in Safari.

## Add to iPhone Home Screen
1. Open the deployed site in Safari.
2. Tap Share.
3. Choose **Add to Home Screen**.
4. Launch THE DAILY PATH from the new Home Screen icon.

## Daily reminder
The app selects the lesson using the `Europe/Malta` timezone. It does not send push notifications. Set a repeating 06:00 iPhone reminder or alarm.

## Privacy and storage
Progress, bookmarks and journal entries are stored in the browser on this device. They do not sync automatically to another phone. Clearing Safari website data may erase them. The Catholic edition uses new local-storage keys, so progress from the earlier Protestant prototype is not carried over.

## Files
- `data/lessons.json` — all 365 daily lessons.
- `data/catholic_books.json` — all 73 books and their introductions.
- `data/weekly_reviews.json` — 52 weekly reviews.
- `data/monthly_reviews.json` — 12 monthly reviews.
- `data/kabbalah_glossary.json` — Catholic and Jewish Kabbalah glossary.
