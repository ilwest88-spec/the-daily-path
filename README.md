# The Daily Path

A mobile-first Progressive Web App starter for daily Scripture, reflection and prayer.

## Upload from iPhone
1. Download and extract this ZIP in the iPhone Files app.
2. Open your GitHub repository in Safari.
3. Choose **Add file → Upload files**.
4. Upload the contents of the extracted `the-daily-path` folder. `index.html` must be at the repository root, not inside another nested folder.
5. Commit the changes.

The ZIP itself is not the website source upload. Extract it first.

## Deploy
This is a static site and can be deployed with GitHub Pages or Cloudflare Pages. For Cloudflare Pages, connect the GitHub repository and use the repository root as the project directory. No build command is needed; the output directory is `.`.

## Limitations
- The included readings are a small demonstration set, not a live daily content service.
- Reflections are saved in the current browser on this device only, not synced.
- Automatic daily AI-generated readings, no-repeat history across devices, accounts, cloud journal sync and push notifications need a backend and secure server-side configuration. Never put API keys in this repository or browser JavaScript.
