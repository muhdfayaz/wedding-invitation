// Every wedding detail lives in this file. Edit here; the site updates itself.
// Times are written with +05:30 so they mean Indian Standard Time everywhere.

export const invitation = {
  couple: {
    // The groom is named first throughout, each with their parent beneath.
    groom: 'Aadhil Mohammed T N',
    groomParent: 'Son of Abdul Nazar',
    groomHome: 'Aadhil Manzil, Zacharia Ward, Bazar P.O',
    bride: 'Jemseena Muhammad Ali',
    brideParent: 'Daughter of Muhammad Ali',
    brideHome: 'Mukalath House, Pallilamkara, Kalamassery',
    monogram: ['A', 'J'],
  },

  opening: {
    video: '/videos/aj-card-scrub.mp4',
    poster: '/images/aj-card-closed.jpg',
    revealedPoster: '/images/aj-card-open.jpg',
    // Full opening duration when the guest presses Open invitation.
    openDurationMs: 8000,
    // Seconds in the video: reveal the typography only after the card settles.
    textStart: 6.1,
    textEnd: 7.3,
  },

  // Set to null to remove background music.
  music: {
    src: '/Ranjha - Shershaah (Piano Cover).mp3',
    title: 'Ranjha — Piano Cover',
    volume: 0.3,
  },

  greeting: 'Bismillahir Rahmanir Raheem',
  hostLine: 'Together with our families',
  inviteMessage:
    'With hearts full of gratitude, we invite you to witness our Nikah and to celebrate with us as we begin our life together.',

  verse: {
    text: 'And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.',
    reference: 'Surah Ar-Rum 30:21',
  },

  date: {
    display: '14 January 2027',
    weekday: 'Thursday',
    hijri: '6 Sha‘ban 1448 AH',
  },

  nikah: {
    start: '2027-01-14T11:00:00+05:30',
    // Only used for the length of the calendar entry, never shown on the page.
    calendarMinutes: 60,
    time: '11:00 AM',
    // No venue by request. To add one, fill in the same fields as `reception.venue`.
    venue: null,
    video: null, // e.g. '/videos/nikah.mp4'
    photo: null, // e.g. '/images/nikah/venue.jpg'
  },

  reception: {
    start: '2027-01-14T18:00:00+05:30',
    calendarMinutes: 240,
    time: '6:00 PM onwards',
    venue: {
      name: 'Palmyra Milford',
      address:
        'Banquet & Conference Hall, General Hospital / Court Road, opposite Tirumala Devaswom Higher Secondary School, Alappuzha, Kerala',
      // Used to build the map preview and directions.
      mapQuery: 'Hotel Palmyra Milford, General Hospital Road, Alappuzha',
      // "Open in Google Maps" opens this link.
      shareUrl: 'https://share.google/ITpdi1WbErftEg93j',
    },
    video: null, // e.g. '/videos/reception.mp4'
    // Swap in a larger photo of the hall at the same path (or change the path).
    photo: '/images/reception/palmyra-milford.png',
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
