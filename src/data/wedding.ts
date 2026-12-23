export interface EventInfo {
  id: 'temple' | 'marriage' | 'reception';
  badge: string;
  malayalamLabel: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  appleMapsUrl: string;
  imageSrc: string;
  imageAlt: string;
  startIsoLocal: string;
  endIsoLocal: string;
  calendarTitle: string;
  calendarDetails: string;
  accentTheme: 'day' | 'evening';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  tag: string;
  objectPosition?: string;
  objectFit?: 'cover' | 'contain';
}

export const COUPLE = {
  groom: 'Aravind T V',
  bride: 'Sreelakshmi T S',
  dateFull: 'Monday, 28 December 2026',
  dateShort: '28 · 12 · 2026',
  muhurthamIso: '2026-12-28T09:00:00+05:30',
  domain: 'aravindwedssreelakshmi.in',
  heroPortrait: '/images/couple-palms-gaze.jpg',
  audioSrc: '/audio/wedding-song.mp3',
};

export const TEMPLE_EVENT: EventInfo = {
  id: 'temple',
  badge: 'Shubha Muhurtham',
  malayalamLabel: 'വിവാഹ മുഹൂർത്തം',
  title: 'The Wedding Ceremony',
  subtitle: 'Sacred Kerala Hindu Muhurtham & Thalikettu',
  dateLabel: 'Monday, 28 Dec 2026',
  timeLabel: '9:00 AM – 10:00 AM',
  venueName: 'Kurumbakkavu Temple',
  venueAddress: 'Poickattussery, Mekkad–Chengamanad Rd, Nedumbassery, Kerala 683585',
  mapsUrl: 'https://maps.app.goo.gl/2g6GgMJ2M3m8EhxcA',
  appleMapsUrl: 'https://maps.apple/p/u2b~GHfFLbjTj_',
  imageSrc: '/images/venue-temple.jpg',
  imageAlt: 'Kurumbakkavu Temple wedding venue illustration — tap to open Google Maps',
  startIsoLocal: '20261228T090000',
  endIsoLocal: '20261228T100000',
  calendarTitle: 'Wedding Ceremony — Aravind T V & Sreelakshmi T S',
  calendarDetails:
    'Kerala Hindu Marriage Muhurtham (9:00 AM – 10:00 AM) at Kurumbakkavu Temple, Nedumbassery, followed by celebrations at V. M. G. Hall (10:30 AM – 2:30 PM). Google Maps: https://maps.app.goo.gl/2g6GgMJ2M3m8EhxcA | Apple Maps: https://maps.apple/p/u2b~GHfFLbjTj_',
  accentTheme: 'day',
};

export const MARRIAGE_EVENT: EventInfo = {
  id: 'marriage',
  badge: 'Wedding Auditorium',
  malayalamLabel: 'വിവാഹ വേദി',
  title: 'Wedding Celebrations',
  subtitle: 'Post-ceremony gathering & warm blessings',
  dateLabel: 'Monday, 28 Dec 2026',
  timeLabel: '10:30 AM – 2:30 PM',
  venueName: 'V. M. G. Hall',
  venueAddress: 'Mekkad, Angamaly · Nedumbassery, Ernakulam, Kerala 683585',
  mapsUrl: 'https://maps.app.goo.gl/hizZrzdsc2d1tNJT7',
  appleMapsUrl: 'https://maps.apple/p/K2wGfcbu5.bFzK',
  imageSrc: '/images/venue-marriage.jpg',
  imageAlt: 'V. M. G. Hall wedding auditorium illustration — tap to open Google Maps',
  startIsoLocal: '20261228T103000',
  endIsoLocal: '20261228T143000',
  calendarTitle: 'Wedding Celebrations at V. M. G. Hall — Aravind T V & Sreelakshmi T S',
  calendarDetails:
    'Wedding gathering & celebrations (10:30 AM – 2:30 PM) at V. M. G. Hall, Mekkad, Angamaly. Google Maps: https://maps.app.goo.gl/hizZrzdsc2d1tNJT7 | Apple Maps: https://maps.apple/p/K2wGfcbu5.bFzK',
  accentTheme: 'day',
};

export const RECEPTION_EVENT: EventInfo = {
  id: 'reception',
  badge: 'Evening Celebration',
  malayalamLabel: 'വിവാഹ സൽക്കാരം',
  title: 'Wedding Reception',
  subtitle: 'An evening of music, warmth & blessings',
  dateLabel: 'Monday, 28 Dec 2026',
  timeLabel: '5:30 PM – 8:30 PM',
  venueName: 'A.G.M.K Hall',
  venueAddress: 'Chengamanad, Ernakulam, Kerala 683578',
  mapsUrl: 'https://maps.app.goo.gl/Bsfum7ZBSFciWSze9',
  appleMapsUrl: 'https://maps.apple/p/XbCQLb7WsMBEM.z',
  imageSrc: '/images/venue-reception.jpg',
  imageAlt: 'A.G.M.K Hall reception venue illustration — tap to open Google Maps',
  startIsoLocal: '20261228T173000',
  endIsoLocal: '20261228T203000',
  calendarTitle: 'Wedding Reception — Aravind T V & Sreelakshmi T S',
  calendarDetails:
    'Evening Wedding Reception (5:30 PM – 8:30 PM) at A.G.M.K Hall, Chengamanad. Google Maps: https://maps.app.goo.gl/Bsfum7ZBSFciWSze9 | Apple Maps: https://maps.apple/p/XbCQLb7WsMBEM.z',
  accentTheme: 'evening',
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'couple-paddy',
    src: '/images/couple-save-date-paddy.jpg',
    alt: 'Aravind T V and Sreelakshmi T S holding hands in a green Kerala paddy field',
    title: 'Walk With Me',
    caption: 'Hand in hand amidst Kerala’s emerald paddy fields.',
    tag: 'Save the Date',
    objectPosition: 'center 22%',
  },
  {
    id: 'couple-wall',
    src: '/images/couple-save-date-wall.jpg',
    alt: 'Aravind T V and Sreelakshmi T S seated on a stone wall smiling at each other',
    title: 'Shared Smiles',
    caption: 'Simple moments, warm laughter, and a lifetime ahead.',
    tag: 'Save the Date',
    objectPosition: 'center 22%',
  },
  {
    id: 'couple-embrace',
    src: '/images/couple-save-date-embrace.jpg',
    alt: 'Sreelakshmi T S leaning affectionately over Aravind T V in traditional Kerala attire',
    title: 'Always Yours',
    caption: 'Wrapped in warmth, love, and festive grace.',
    tag: 'Save the Date',
    objectPosition: 'center 16%',
  },
  {
    id: 'couple-lift',
    src: '/images/couple-save-date-lift.jpg',
    alt: 'Aravind T V and Sreelakshmi T S smiling closely outdoors against the sky',
    title: 'Pure Joy',
    caption: 'Counting down the days to 28 December 2026.',
    tag: 'Save the Date',
    objectPosition: 'center 18%',
  },
  {
    id: 'couple-gaze',
    src: '/images/couple-palms-gaze.jpg',
    alt: 'Aravind T V and Sreelakshmi T S smiling warmly at each other amidst lush Kerala foliage',
    title: 'Written in Every Glance',
    caption: 'Quiet smiles and warm afternoon light before the big day.',
    tag: 'The Couple',
    objectPosition: 'center 25%',
  },
  {
    id: 'couple-hands',
    src: '/images/couple-palms-hands.jpg',
    alt: 'Aravind T V standing behind Sreelakshmi T S holding hands amidst Kerala palms',
    title: 'Hand in Hand',
    caption: 'Walking into forever together with the blessings of our families.',
    tag: 'Together',
    objectPosition: 'center 18%',
  },
  {
    id: 'couple-retro-90s',
    src: '/images/couple-retro-90s.jpg',
    alt: 'Retro 90s film portrait of Aravind T V in a colourblock windbreaker and Sreelakshmi T S in a patterned dress',
    title: 'Retro Classic',
    caption: 'Old-school 90s charm, playful smiles, and a lifelong promise.',
    tag: '90s Vibe',
    objectPosition: 'center 15%',
  },
  {
    id: 'couple-kids',
    src: '/images/couple-kids.jpg',
    alt: 'Childhood portrait poster reading These kids are GETTING MARRIED!',
    title: 'From Little Dreams',
    caption: 'These kids are getting married on 28 December 2026!',
    tag: 'Then & Now',
    objectPosition: 'center top',
    objectFit: 'contain',
  },
];

export function isReceptionRoute(pathname: string): boolean {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }
  const normalized = decoded.toLowerCase().replace(/\/+$/, '') || '/';
  return normalized === '/w&r' || normalized === '/wr' || normalized === '/w-r';
}

export function buildGoogleCalendarUrl(event: EventInfo): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.calendarTitle,
    dates: `${event.startIsoLocal}/${event.endIsoLocal}`,
    ctz: 'Asia/Kolkata',
    details: event.calendarDetails,
    location: `${event.venueName}, ${event.venueAddress}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(event: EventInfo): void {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AravindWedsSreelakshmi//WeddingInvite//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}-20261228@aravindwedssreelakshmi.in`,
    `DTSTART;TZID=Asia/Kolkata:${event.startIsoLocal}`,
    `DTEND;TZID=Asia/Kolkata:${event.endIsoLocal}`,
    `SUMMARY:${event.calendarTitle}`,
    `DESCRIPTION:${event.calendarDetails}`,
    `LOCATION:${event.venueName}, ${event.venueAddress}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-aravind-sreelakshmi.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
