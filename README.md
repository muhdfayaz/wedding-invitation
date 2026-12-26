# Aadhil Mohammed T N & Jemseena Muhammad Ali: wedding invitation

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

The opening uses the supplied `public/AJ-card.mp4` film. The site loads an
8-second, silent H.264 copy at `public/videos/aj-card-scrub.mp4`, encoded with a
keyframe every four frames for responsive forward and reverse scrolling.
The original upload remains unchanged. The two `public/images/aj-card-*.jpg`
posters are extracted from its closed and revealed states.

Scroll or press **Open invitation** to unfold the card, then **Explore invitation**
to continue. The button plays the full opening over eight seconds, configured by
`opening.openDurationMs`. From a partially opened card, it plays only the remaining
portion. Manual scrolling interrupts this playback immediately; **Skip intro**
also stops it and goes directly to the couple section. Reduced-motion
preferences and video errors show the revealed poster instead. On tall phones,
the film fills the opening from top to bottom, with centered side cropping and
the skip link over the scene. Wider displays preserve the full portrait film with
a blurred backdrop. Names, greeting and date are live HTML aligned to the final card; their
fade follows the decoded video time. Media paths and text timing are configured
under `opening` in `src/data/invitation.js`. If replacing the film, regenerate the
posters and encoded copy, and recalibrate the overlay in `Opening.css`.

| Content | Put the file in | Then set in `invitation.js` |
| --- | --- | --- |
| Nikah or reception photo | `public/images/nikah/`, `public/images/reception/` | `nikah.photo`, `reception.photo` |
| Nikah or reception video | `public/videos/` | `nikah.video`, `reception.video` |
| Gallery photos and videos | `public/images/gallery/`, `public/videos/` | `gallery` |
| Background music | `public/` or `public/audio/` | `music` (source, title and volume) |

The gallery chapter stays hidden while `gallery` is empty. Compress photos to about
1600 px wide before adding them.

The invitation plays the supplied `public/Ranjha - Shershaah (Piano Cover).mp3`.
Music attempts to start on page load and loops at 30% volume. If the browser
blocks audible autoplay, the first tap, click or keypress starts it. The small
speaker icon mutes/unmutes from any section. Playback pauses while the page is
hidden and resumes on return unless muted. Mobile devices may use system volume.
Set `music` to `null` to remove the player, or update its source to change the track.

## Publishing

1. Put the final web address in `.env` as `VITE_SITE_URL` (no trailing slash), so the
   WhatsApp link preview can find its picture.
2. Run `npm run build`.
3. Upload the `dist/` folder to any static host (Netlify, Vercel, your own server).
