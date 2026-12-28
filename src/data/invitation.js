// Every wedding detail lives in this file. Edit here; the site updates itself.
// Times are written with +05:30 so they mean Indian Standard Time everywhere.

export const invitation = {
  couple: {
    groom: 'Aadhil Muhammed',
    bride: 'Jemseena',
  },

  opening: {
    video: '/videos/reception-opening.mp4',
    poster: '/images/reception-opening.jpg',
    revealedPoster: '/images/reception-revealed.jpg',
    // Seconds in the video: reveal the typography only after the card settles.
    textStart: 5.5,
    textEnd: 7,
  },

  // Set to null to remove background music.
  music: {
    src: '/Ranjha - Shershaah (Piano Cover).mp3',
    title: 'Ranjha — Piano Cover',
    volume: 0.3,
  },

  blessing: 'With the blessings of Almighty Allah',
  arabicBlessing: 'إِنْ شَاءَ ٱللَّٰهُ',
  hostLine: 'Together with our families',
  inviteMessage:
    'We request the honour of your gracious presence at our wedding reception. Join us for an evening of love, laughter and celebration.',

  date: {
    display: '14 January 2027',
    weekday: 'Thursday',
    hijri: '6 Sha‘ban 1448 AH',
  },

  reception: {
    start: '2027-01-14T18:00:00+05:30',
    calendarMinutes: 240,
    time: '6:00 PM onwards',
    venue: {
      name: 'Palmyra Grand Suite',
      address: 'Opposite TD School, Alappuzha',
      // Used to build the map preview and directions.
      mapQuery: 'Palmyra Grand Suite, Opposite TD School, Alappuzha',
      // "Open in Google Maps" opens this link.
      shareUrl: 'https://www.google.com/maps/search/?api=1&query=Palmyra%20Grand%20Suite%2C%20Opposite%20TD%20School%2C%20Alappuzha',
    },
    video: null, // e.g. '/videos/reception.mp4'
    photo: null,
  },

  // Add your own files and the gallery chapter appears automatically.
  // { type: 'image', src: '/images/gallery/one.jpg', alt: 'Describe the photo' }
  // { type: 'video', src: '/videos/one.mp4', poster: '/images/gallery/one.jpg', alt: '...' }
  gallery: [],

  // The RSVP is filled in on the page and sent to this Google Form, so every
  // reply shows up in the form's Responses tab. The questions below are copied
  // from the form: if you change a question there, change it here too.
  rsvpUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSfkdphNw4618poHkSvMCLNk5pzoryWdujUuBOqIHKbMeGNP4g/viewform',
  rsvpForm: {
    action:
      'https://docs.google.com/forms/d/e/1FAIpQLSfkdphNw4618poHkSvMCLNk5pzoryWdujUuBOqIHKbMeGNP4g/formResponse',
    questions: [
      {
        entry: 'entry.877086558',
        label: 'Can you attend?',
        type: 'choice',
        required: true,
        options: ["Yes,  I'll be there", "Sorry, can't make it"],
      },
      {
        entry: 'entry.1498135098',
        label: 'How many people are coming with you?',
        type: 'choice',
        required: false,
        options: ['1', '2', '3', '4', '5'],
      },
      {
        entry: 'entry.2606285',
        label: 'Comments and/or questions',
        type: 'text',
        required: false,
      },
    ],
  },

  // { name: 'Name', phone: '+91...' }
  contacts: [],
}
