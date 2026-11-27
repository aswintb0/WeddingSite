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
}

export const COUPLE = {
  groom: 'Aravind T V',
  bride: 'Sreelakshmi',
  dateFull: 'Monday, 28 December 2026',
  dateShort: '28 · 12 · 2026',
  muhurthamIso: '2026-12-28T12:00:00+05:30',
  domain: 'aravindwedssreelakshmi.in',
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
  mapsUrl: 'https://share.google/M6Antjmku5zcshLRa',
  imageSrc: '/images/venue-marriage.jpg',
  imageAlt: 'V. M. G. Hall wedding venue illustration — tap to open Google Maps',
  startIsoLocal: '20261228T120000',
  endIsoLocal: '20261228T123000',
  calendarTitle: 'Wedding of Aravind T V & Sreelakshmi',
  calendarDetails:
    'Kerala Hindu Marriage Muhurtham (12:00 PM – 12:30 PM) at V. M. G. Hall, Mekkad, Angamaly. Maps: https://share.google/M6Antjmku5zcshLRa',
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
  mapsUrl: 'https://share.google/55ZxrrVyvLtsNuWUC',
  imageSrc: '/images/venue-reception.jpg',
  imageAlt: 'A.G.M.K Hall reception venue illustration — tap to open Google Maps',
  startIsoLocal: '20261228T173000',
  endIsoLocal: '20261228T203000',
  calendarTitle: 'Wedding Reception — Aravind T V & Sreelakshmi',
  calendarDetails:
    'Evening Wedding Reception (5:30 PM – 8:30 PM) at A.G.M.K Hall, Chengamanad. Maps: https://share.google/55ZxrrVyvLtsNuWUC',
  accentTheme: 'evening',
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'couple',
    src: '/images/couple-hero.jpg',
    alt: 'Aravind T V and Sreelakshmi smiling together in traditional attire',
    title: 'Together Forever',
    caption: 'Aravind & Sreelakshmi — two hearts, one timeless Kerala journey.',
    tag: 'The Couple',
    objectPosition: 'center 25%',
  },
  {
    id: 'groom-suit',
    src: '/images/aravind-suit.jpg',
    alt: 'Aravind T V dressed in a plum Bandhgala formal suit',
    title: 'Dressed for the Occasion',
    caption: 'Ready to trade casual days for wedding vows & celebrations.',
    tag: 'The Groom',
    objectPosition: 'center 18%',
  },
  {
    id: 'groom-candid',
    src: '/images/aravind-candid.jpg',
    alt: 'Candid photo of Aravind T V checking his phone at a cafe',
    title: 'Coordinating Every Detail',
    caption: 'Probably double-checking the playlist and guest list!',
    tag: 'Candid',
    objectPosition: 'center 25%',
  },
  {
    id: 'groom-akatsuki',
    src: '/images/aravind-akatsuki.jpg',
    alt: 'Playful portrait of Aravind in an Akatsuki cloak on a throne',
    title: 'Before the Knot Is Tied',
    caption: 'Every shinobi eventually finds his peace — next chapter begins 28 Dec.',
    tag: 'Fun Side',
    objectPosition: 'center 20%',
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
