# Aadhil Mohammed T N & Jemseena Muhammed Ali: wedding invitation

```bash
npm install
npm run dev       # local preview
npm run build     # production site in dist/
```

## Editing details

All names, dates, times, venue, links and contacts are in `src/data/invitation.js`.

Three things are written separately and need the same edit if names or the date change:

- `index.html` (page title and link-preview text)
- `public/og-image.jpg` (the link-preview picture)
- `public/favicon.svg` (initials)

## Adding media

| Content | Put the file in | Then set in `invitation.js` |
| --- | --- | --- |
| Nikah or reception photo | `public/images/nikah/`, `public/images/reception/` | `nikah.photo`, `reception.photo` |
| Nikah or reception video | `public/videos/` | `nikah.video`, `reception.video` |
| Gallery photos and videos | `public/images/gallery/`, `public/videos/` | `gallery` |
| Background music | `public/audio/` | `music` (source, title, artist, credit links and volume) |

The gallery chapter stays hidden while `gallery` is empty. Compress photos to about
1600 px wide before adding them.

The invitation includes **A Kind Of Hope by Scott Buckley**, used under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The footer's collapsed
**Credits** disclosure credits the
[original track](https://www.scottbuckley.com.au/library/a-kind-of-hope/).
Music attempts to start on page load and loops at 30% volume. If the browser
blocks audible autoplay, the first tap, click or keypress starts it. The small
speaker icon mutes/unmutes from any section. Playback pauses while the page is
hidden and resumes on return unless muted. Mobile devices may use system volume.
Set `music` to `null` to remove the player and credit, or replace the file and its
metadata with another track you have permission to use.

## Publishing

1. Put the final web address in `.env` as `VITE_SITE_URL` (no trailing slash), so the
   WhatsApp link preview can find its picture.
2. Run `npm run build`.
3. Upload the `dist/` folder to any static host (Netlify, Vercel, your own server).
