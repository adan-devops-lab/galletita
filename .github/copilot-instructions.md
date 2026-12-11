# Copilot Instructions

A static, Spanish-language birthday page ("galleta" = cookie): clicking a cookie flips it, fires confetti, and shows polaroid photos with random phrases around it. Plain HTML/CSS/JS served by Nginx in Docker. There is no build step, package manager, linter, or test suite.

## Run

```bash
docker-compose up -d          # http://localhost (port 80); stop with docker-compose down
docker build -t galleta-cumpleanos . && docker run -d -p 80:80 --name galleta-cumpleanos galleta-cumpleanos
```

Opening `html/galleta.html` directly in a browser also works locally, since `script.js` loads images from `../assets/<name>`.

## Architecture

- `html/galleta.html` loads three scripts in order: `images.js` → `phrases.js` → `script.js`. The first two define globals (`ASSET_IMAGES`, `PHRASES`) that `script.js` consumes, so keep that order and don't convert them to modules.
- `html/script.js` holds all behavior (`flipCookie`, `showPhotos`, confetti, shuffle helpers). `flipCookie()` is wired via inline `onclick` in the HTML. At most `MAX_PHOTOS` (5) random photos are shown, placed radially around the cookie.
- The Dockerfile copies `html/` to the Nginx web root and `assets/` to `/usr/share/nginx/html/assets/`. `nginx.conf` falls back to `galleta.html` for unknown paths and caches static files for 1 year (`immutable`).

## Conventions

- Adding/removing a photo: put the file in `assets/` **and** update the `ASSET_IMAGES` list in `html/images.js` (images are not auto-discovered, despite `autoindex` on `/assets/` in `nginx.conf`). Existing names are `1.png`–`22.png`.
- Phrases are edited in `html/phrases.js` (`PHRASES` array).
- User-facing text is in Spanish; keep new text in Spanish.
- Because static assets are cached for a year, changing an existing asset's content requires renaming it (or a hard refresh) to be seen.
- `DOCKER.md` (Spanish) documents Docker usage; update it if deployment changes.
