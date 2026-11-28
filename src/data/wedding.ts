export interface EventInfo {
  id: 'marriage' | 'reception';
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
  muhurthamIso: '2026-12-28T12:00:00+05:30',
  domain: 'aravindwedssreelakshmi.in',
  heroPortrait: '/images/couple-palms-gaze.jpg',
  audioSrc: '/audio/wedding-song.mp3',
};

export const MARRIAGE_EVENT: EventInfo = {
  id: 'marriage',
  badge: 'Shubha Muhurtham',
  malayalamLabel: 'വിവാഹ മുഹൂർത്തം',
  title: 'The Wedding Ceremony',
  subtitle: 'Sacred Kerala Hindu Muhurtham & Thalikettu',
  dateLabel: 'Monday, 28 Dec 2026',
  timeLabel: '12:00 PM – 12:30 PM',
  venueName: 'V. M. G. Hall',
  venueAddress: 'Mekkad, Angamaly · Nedumbassery, Ernakulam, Kerala 683585',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.1599523,76.3598598',
  appleMapsUrl: 'https://maps.apple/p/K2wGfcbu5.bFzK',
  imageSrc: '/images/venue-marriage.jpg',
  imageAlt: 'V. M. G. Hall wedding venue illustration — tap to open Google Maps',
  startIsoLocal: '20261228T120000',
  endIsoLocal: '20261228T123000',
  calendarTitle: 'Wedding of Aravind T V & Sreelakshmi T S',
  calendarDetails:
    'Kerala Hindu Marriage Muhurtham (12:00 PM – 12:30 PM) at V. M. G. Hall, Mekkad, Angamaly. Google Maps: https://www.google.com/maps/search/?api=1&query=10.1599523,76.3598598 | Apple Maps: https://maps.apple/p/K2wGfcbu5.bFzK',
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
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.162312,76.352797',
  appleMapsUrl: 'https://maps.apple/p/XbCQLb7WsMBEM.z',
  imageSrc: '/images/venue-reception.jpg',
  imageAlt: 'A.G.M.K Hall reception venue illustration — tap to open Google Maps',
  startIsoLocal: '20261228T173000',
  endIsoLocal: '20261228T203000',
  calendarTitle: 'Wedding Reception — Aravind T V & Sreelakshmi T S',
  calendarDetails:
    'Evening Wedding Reception (5:30 PM – 8:30 PM) at A.G.M.K Hall, Chengamanad. Google Maps: https://www.google.com/maps/search/?api=1&query=10.162312,76.352797 | Apple Maps: https://maps.apple/p/XbCQLb7WsMBEM.z',
  accentTheme: 'evening',
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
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
    id: 'couple-kids',
    src: '/images/couple-kids.jpg',
    alt: 'Childhood portrait poster reading These kids are GETTING MARRIED!',
    title: 'From Little Dreams',
    caption: 'These kids are getting married on 28 December 2026!',
    tag: 'Then & Now',
    objectPosition: 'center top',
    objectFit: 'contain',
  },
  {
    id: 'couple-traditional',
    src: '/images/couple-hero.jpg',
    alt: 'Aravind T V and Sreelakshmi T S smiling together in traditional Kerala attire',
    title: 'Together Forever',
    caption: 'Two hearts, one timeless Kerala journey.',
    tag: 'Moments',
    objectPosition: 'center 25%',
  },
  {
    id: 'groom-suit',
    src: '/images/aravind-suit.jpg',
    alt: 'Aravind T V dressed in a plum Bandhgala formal suit',
    title: 'Dressed for the Occasion',
    caption: 'Suiting up for wedding vows and evening celebrations.',
    tag: 'The Groom',
    objectPosition: 'center 18%',
  },
  {
    id: 'groom-candid',
    src: '/images/aravind-candid.jpg',
    alt: 'Candid photo of Aravind T V checking his phone at a cafe',
    title: 'Coordinating Every Detail',
    caption: 'Double-checking the guest list and wedding music.',
    tag: 'Candid',
    objectPosition: 'center 25%',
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
