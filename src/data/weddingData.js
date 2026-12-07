export const weddingData = {
  couple: {
    groomFirst: 'Ajay',
    groomLast: 'Utekar',
    groomFull: 'Ajay Utekar',
    brideFirst: 'Apeksha',
    brideLast: 'More',
    brideFull: 'Apeksha More',
    monogram: 'A & A'
  },

  parents: {
    groom: {
      prefix: 'Mr. & Mrs.',
      father: 'Santosh Utekar',
      mother: 'Anita Utekar'
    },
    bride: {
      prefix: 'Mr. & Mrs.',
      father: 'Laxman More',
      mother: 'Savita More'
    }
  },

  ceremony: {
    eyebrow: 'SAVE THE DATE',
    coverSubtitle: 'Cordially Invites',
    coverButton: 'Open',
    sectionTitle: 'CEREMONY INFO',
    announcementTop: 'WE JOYFULLY ANNOUNCE',
    announcementBottom: 'THE WEDDING OF OUR CHILDREN',
    groomRole: 'GROOM',
    brideRole: 'BRIDE',
    weddingInfoTitle: 'WEDDING INFO',
    weddingInfoSubtitle: 'THE WEDDING CEREMONY WILL TAKE PLACE AT:',
    dateIso: '2026-12-28T12:45:00+05:30',
    endDateIso: '2026-12-28T16:30:00+05:30',
    displayDateFull: 'December 28, 2026',
    dayNumber: '28',
    monthName: 'DECEMBER',
    monthTitle: 'December 2026',
    year: '2026',
    dayOfWeek: 'MONDAY',
    muhurthamTime: '12:45',
    calendarYear: 2026,
    calendarMonthIndex: 11, // 0-indexed (11 = December)
    highlightDay: 28
  },

  venue: {
    sectionTitle: 'WEDDING VENUE',
    name: 'Ashmita Banquet Hall',
    addressLine1: 'Rai Ashmita Building, Vijay Nagar, Patel Mart',
    addressLine2: 'Amrai, Near Amrai Police Station, Kalyan East',
    fullAddress:
      'Ashmita Banquet Hall, Rai Ashmita Building, Vijay Nagar, Patel Mart, Amrai, Near Amrai Police Station, Kalyan East, Maharashtra',
    shortLocation: 'Kalyan East, Maharashtra',
    coordinates: {
      lat: 19.2219707,
      lng: 73.1379748
    },
    mapsUrl:
      'https://www.google.com/maps/place/Ashtami+Banquet/@19.2219706,73.1331039,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7952510f45e19:0x43cb38b517ba773c!8m2!3d19.2219707!4d73.1379748!16s%2Fg%2F11z_1yrwzg?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D',
    embedUrl:
      'https://maps.google.com/maps?q=19.2219707,73.1379748+(Ashmita%20Banquet%20Hall)&hl=en&z=16&output=embed'
  },

  heroImage: {
    src: '/images/couple-hero.jpg',
    alt: 'Ajay Utekar and Apeksha More in traditional attire',
    objectPosition: 'center 25%'
  },

  gallery: [
    {
      id: 'beach-evening',
      src: '/images/gallery-beach-evening.jpg',
      alt: 'Ajay and Apeksha by the sea at dusk',
      caption: 'By the Twilight Shore',
      orientation: 'landscape',
      objectPosition: 'center 20%'
    },
    {
      id: 'beach-blue',
      src: '/images/gallery-beach-blue.jpg',
      alt: 'Ajay and Apeksha embracing on the beach',
      caption: 'Ocean Breeze & Smiles',
      orientation: 'portrait',
      objectPosition: 'center 22%'
    },
    {
      id: 'swing-garden',
      src: '/images/gallery-swing-garden.jpg',
      alt: 'Ajay and Apeksha seated together on a wooden garden swing',
      caption: 'Moments of Togetherness',
      orientation: 'landscape',
      objectPosition: 'center 22%'
    },
    {
      id: 'closeup-portrait',
      src: '/images/gallery-closeup-portrait.jpg',
      alt: 'Close-up portrait of Apeksha leaning warmly against Ajay',
      caption: 'Forever Begins Here',
      orientation: 'portrait',
      objectPosition: 'center 30%'
    },
    {
      id: 'golden-profile',
      src: '/images/couple-hero.jpg',
      alt: 'Ajay and Apeksha gazing warmly into each other’s eyes',
      caption: 'Written in the Stars',
      orientation: 'portrait',
      objectPosition: 'center 22%'
    }
  ],

  audio: {
    // Optional custom MP3 override if placed at public/audio/wedding-music.mp3
    src: '/audio/wedding-music.mp3',
    // Clean instrumental loop (3.8s to 56.2s) from the reference track
    fallbackMediaSrc: '/audio/wedding-theme.mp4',
    clipStart: 3.8,
    clipEnd: 56.2,
    youtubeUrl: 'https://www.youtube.com/watch?v=kN6JdDYHuY0',
    title: 'Dilruba Dilnasheen — Flute & Tabla'
  },

  footer: {
    closingMessage: 'Your presence would be the greatest gift we could receive!',
    signature: 'Ajay Utekar & Apeksha More',
    dateLabel: '28 • 12 • 2026'
  }
};
