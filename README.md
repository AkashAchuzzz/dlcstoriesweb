# DLC Stories 2.0

A responsive, static literary-library website designed for GitHub Pages.

## Included
- Editorial-style homepage with responsive movie-poster-inspired book grid
- Six book entries carried over from the current DLC Stories site
- Three supplied original cover images: The Dark Angel, Lakshmanapuram Chapter 2, and Manassil Virinja Mandharam
- Designed placeholder artwork for the other three entries
- Search and library filters
- “Coming soon” status for books without download links
- No invented or placeholder download URLs

## Preview locally
Open `index.html` in a browser. No build step is required.

## Publish using GitHub Pages
1. Sign in to GitHub and create a new **public** repository named `dlc-stories` (or another name you prefer).
2. Extract this ZIP file.
3. Upload the contents inside the extracted folder to the repository root. Make sure `index.html`, `styles.css`, `script.js`, and the `assets` folder are at the top level.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to publish. The URL will appear in the Pages settings.

## Add a download link later
Edit the relevant book entry in `index.html` and add the real PDF or external URL when it is available. Update its status from “Coming soon” to “Available” only after the link is verified.

## Important
This is a static frontend. It does not yet include author login, an admin dashboard, or direct online publishing. Those features require a CMS or backend in a later phase. The existing Blogger website is not changed by this project.
