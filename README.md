# Aadhil Muhammed & Jemseena: reception invitation

```bash
npm install
npm run dev
npm run build
```

All names, reception details, map links and RSVP fields live in
`src/data/invitation.js`. This invitation contains one event: the reception on
14 January 2027, from 6:00 PM, at Palmyra Grand Suite, Opposite TD School, Alappuzha.
The countdown, Google Calendar link and downloadable calendar use that event.

## Opening film

The opening plays automatically once on page load, without scroll scrubbing or
an extra-long pinned section. The supplied film is silent; background music is
handled separately. Live typography appears only after the card has settled.
The displayed copy, `public/videos/reception-opening.mp4`, starts after the
Latin-letter seal has dropped and plays more slowly than the original upload.
After a short reading pause, the page moves down slightly to introduce the next
section. A guest who has already scrolled or followed a chapter link is never
pulled back. Reduced-motion settings and media errors show the finished card.
If a browser blocks video autoplay, a Play invitation control is available.

Media paths and text-reveal times live under `opening` in the invitation data.
The video and its typography share the same portrait coordinate system. Tall
phones fill the opening screen with centered side cropping; desktop preserves
the portrait composition against a blurred backdrop.

## Lettering and emblem

English names use locally hosted Allura in title case for flowing cursive curves
with restrained flourishes. Decorative headings retain
Pinyon Script. Arabic text uses the
locally hosted Amiri font. Both fonts retain their packaged open-font licenses.

`public/arabic-emblem.svg` is a custom vector recreation of the supplied
interwoven Arabic emblem, with champagne and antique-gold gradients. It is not
the uploaded image, nor a claim that the custom lettering comes from a font.
The same vector is used for the favicon. The reception chapter renders it through
`src/components/ArabicEmblem.jsx`.

## Media and music

Reception photo/video fields and `gallery` are optional. Empty gallery data hides
the gallery chapter. The invitation plays the supplied
`public/Ranjha - Shershaah (Piano Cover).mp3`, looping at 30% volume.
Music attempts to start on load; browsers that block audible autoplay require a
first tap, click or keypress. The speaker button mutes or unmutes it. Playback
pauses while the page is hidden. Set `music` to `null` to remove it.

## Sharing and publishing

Keep `index.html` and `public/og-reception.png` in sync when changing the names,
date or venue. The old invitation artwork is not used in sharing previews.
Set the final address in `.env` as `VITE_SITE_URL`, run `npm run build`, and upload
`dist/` to your static host.
