# For Shirley 🌙

An interactive birthday letter — six tap-through scenes that move from cream
daylight through golden hour into a warm night sky (where a new little star
arrives), and end at dawn. Falling petals, fireflies that follow your finger,
flowers that bloom where you tap, floating lantern wishes, and an optional
music-box soundtrack generated entirely in the browser.

Pure HTML + CSS + JavaScript. No frameworks, no build step, no server, no
external requests — it works completely offline once loaded.

## Project structure

```
birthday-shirley/
├── index.html        # entry point — all scenes and markup
├── css/
│   └── style.css     # theme, scene styling, all CSS animations
├── js/
│   └── main.js       # scene flow, canvas particles, Web Audio music box
├── assets/           # empty — reserved for future music/photos (see below)
├── .nojekyll         # tells GitHub Pages to serve files as-is
└── README.md
```

All paths are relative, so the site works from any folder, any subpath
(e.g. `username.github.io/repo-name/`), or even opened directly as a file.

## 1. Upload to a GitHub repository

**Easiest (no git needed):**

1. Go to <https://github.com/new>, name the repository (e.g. `for-shirley`),
   keep it **Public** (required for free GitHub Pages), and create it.
2. On the empty-repo page click **"uploading an existing file"**.
3. Drag the *contents* of this folder in — `index.html`, the `css`, `js`,
   and `assets` folders, and `.nojekyll`. (Drag the files/folders themselves,
   not the parent `birthday-shirley` folder.)
4. Click **Commit changes**.

**Or with git:**

```bash
cd birthday-shirley
git init
git add .
git commit -m "Birthday gift for Shirley"
git branch -M main
git remote add origin https://github.com/<your-username>/for-shirley.git
git push -u origin main
```

## 2. Enable GitHub Pages

1. In the repository, open **Settings → Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Set **Branch** to `main` and folder to `/ (root)`, then **Save**.
4. Wait a minute or two, then refresh the page — a banner shows your site URL:

   ```
   https://<your-username>.github.io/for-shirley/
   ```

## 3. Open it on an iPhone

Just send Shirley the URL above (WhatsApp / WeChat / iMessage) and it opens
in Safari — nothing to install.

Nice touches:

- **Full-screen:** in Safari, tap the Share button → **Add to Home Screen**.
  Opening it from the home-screen icon hides Safari's toolbars, so the card
  fills the whole display like an app.
- **Music:** iPhones never autoplay sound — tap the small **♪ button in the
  top-right corner** once to start the music box (tap again to mute).
- The layout is mobile-first and respects the notch / home-indicator safe
  areas; animations are canvas + CSS transforms, so they stay smooth on
  Safari.

## 4. Replacing music, images, or other assets later

The site intentionally ships with **zero binary assets** — everything is
drawn in code — so there is nothing that can 404. If you want to customise:

- **Real music instead of the generated music box:** put a file in
  `assets/` (e.g. `assets/music.mp3`), then in `js/main.js` replace the
  music-box section (everything below the `music box (WebAudio…)` banner)
  with an `<audio>`-based toggle:

  ```js
  const bgm = new Audio("assets/music.mp3");
  bgm.loop = true;
  audioBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    playing = !playing;
    audioBtn.classList.toggle("on", playing);
    playing ? bgm.play() : bgm.pause();
  });
  ```

  Keep files small (< 2–3 MB) so the page still loads fast on mobile data.

- **Photos:** drop them in `assets/` and reference them with relative paths
  (`assets/photo.jpg`) from `index.html` — for example inside Scene 5 above
  the signature. Compress to WebP/JPEG ≤ 300 KB for fast loading.

- **Words:** all text lives in plain sight in `index.html` (scenes 0–5), and
  the floating wish words are the `WISHES` array at the top of the
  scene-4 section in `js/main.js`.

- **Colours:** the whole palette is CSS variables at the top of
  `css/style.css` (`--paper`, `--blush`, `--gold`, …).

---

*Made with love (and code) for Shirley's birthday — and for the little star
on the way.* ✨
