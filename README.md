# GETTONE / gett1 — official portfolio

Static bilingual portfolio; no packages, accounts, backend, analytics or paid services. GitHub Pages serves the committed HTML from main.

## Update
1. Edit content/data.json: plugins (version/status/repo), music (title,it,en,url), gallery (src,it,en), comparisons (title,before,after), gear and links.
2. Put authorized media in assets/media/. Before/after tracks must be aligned and loudness matched before upload.
3. Run Node 22+ with `node tools/build.mjs`. Edit the bilingual page copy in tools/build.mjs; style in assets/style.css.
4. Preview using `python3 -m http.server 8000` from repository root. Commit all regenerated files and push to main. Pages rebuilds from that branch.
5. Restore earlier content with Git revert. Never upload private stems or repositories.

## Public content
- Published Space Panner 1.1.0: Gumroad product listing.
- SoundBetter: credits for Calem, J4WS, CLAVO and CIOVI — Don't Give Up (mix and master).
- Five photographs selected from the owner's provided materials and explicitly approved for public publication.
- Unreleased products are represented by a generic Coming soon panel.
- Pixel mascot, rhythm sequencer and gallery interaction are local; no analytics or dependencies.

## Publishing
Settings → Pages → Deploy from a branch → main / (root). Free public repository, no commerce or checkout. The site is a showcase, linking outward to project and professional profiles.
