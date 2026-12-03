# GETTONE / gett1 — official portfolio

Static bilingual portfolio; no packages, accounts, backend, analytics or paid services. GitHub Pages serves the committed HTML from main.

## Update
1. Edit content/data.json: plugins (version/status/repo), music (title,it,en,url), gallery (src,it,en), comparisons (title,before,after), gear and links.
2. Put authorized media in assets/media/. Before/after tracks must be aligned and loudness matched before upload.
3. Run Node 22+ with `node tools/build.mjs`. Edit the bilingual page copy in tools/build.mjs; style in assets/style.css.
4. Preview using `python3 -m http.server 8000` from repository root. Commit all regenerated files and push to main. Pages rebuilds from that branch.
5. Restore earlier content with Git revert. Never upload private stems or repositories.

## Verified sources
- Public gett1/gett1-dance README: Windows 0.4.1, Mac 0.4.4.
- Public gett1/Skeuomorphic-Space-Panner-2 README and published Gumroad: 1.1.0. Newer alpha features not represented as released.
- User-provided professional links, biography and gear; GitHub account and published Gumroad product confirmed.
- Dance Gumroad listing is unpublished; omitted.
- Missing: authorized portraits, live gallery, track-level credits, original before/after audio, artist Spotify profile, current alpha documentation and verified plugin screenshots. No fake media/credits.
- Original abstract illustrations are not screenshots.

## Publishing
Settings → Pages → Deploy from a branch → main / (root). Free public repository, no commerce or checkout. The site is a showcase, linking outward to project and professional profiles.
