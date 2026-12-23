import { CalendarPlus, Clock, Compass, ExternalLink, MapPin, Navigation } from 'lucide-react';
import {
  type EventInfo,
  buildGoogleCalendarUrl,
  downloadIcsFile,
} from '../data/wedding';

interface VenueCardProps {
  event: EventInfo;
}

export function VenueCard({ event }: VenueCardProps) {
  const isEvening = event.accentTheme === 'evening';

  return (
    <article
      id={event.id}
      className="card-editorial rounded-3xl overflow-hidden flex flex-col transition-transform duration-300"
    >
      {/* Clickable Location Photo -> Opens Google Maps */}
      <a
        href={event.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${event.venueName} location in Google Maps`}
        className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#EFE6D5]"
      >
        <img
          src={event.imageSrc}
          alt={event.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            isEvening
              ? 'bg-gradient-to-t from-[#1E1420]/80 via-[#1E1420]/20 to-transparent'
              : 'bg-gradient-to-t from-[#261C1A]/75 via-[#261C1A]/15 to-transparent'
          }`}
        />

        {/* Top Badge */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md ${
              isEvening
                ? 'bg-[#2C1824]/85 text-[#F6DFB0] border border-[#D9B56F]/35'
                : 'bg-[#FAF6EE]/92 text-[#5C1620] border border-[#B68A3E]/35'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99B38]" />
            {event.badge}
          </span>
        </div>

        {/* Floating Tap-to-Navigate Pin Pill */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-3">
          <div>
            <p className="font-malayalam text-xs text-[#F5E4C3]/95 mb-0.5">
              {event.malayalamLabel}
            </p>
            <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-white leading-tight drop-shadow-sm">
              {event.venueName}
            </h3>
          </div>

          <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#5C1620] shadow-lg transition-all duration-200 group-hover:bg-[#5C1620] group-hover:text-white">
            <Navigation className="w-3.5 h-3.5" />
            <span>Open Maps</span>
            <ExternalLink className="w-3 h-3 opacity-75" />
          </span>
        </div>
      </a>

      {/* Event Details Body */}
      <div className="p-5 sm:p-7 flex-1 flex flex-col">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h4 className="font-serif-display text-2xl sm:text-[28px] font-semibold text-[#261C1A] leading-tight">
              {event.title}
            </h4>
            <p className="mt-1 text-sm text-[#6E574E]">{event.subtitle}</p>
          </div>
        </div>

        <div className="kasavu-hairline my-4" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
          <div className="flex items-start gap-3 rounded-2xl bg-[#F7F1E5]/80 px-3.5 py-3 border border-[#B68A3E]/15">
            <Clock className="w-4 h-4 text-[#5C1620] shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#8C6223] font-semibold">
                Date &amp; Timing
              </p>
              <p className="mt-0.5 font-semibold text-[#261C1A]">{event.dateLabel}</p>
              <p className="text-[#5C1620] font-semibold">{event.timeLabel}</p>
            </div>
          </div>

          <a
            href={event.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 rounded-2xl bg-[#F7F1E5]/80 px-3.5 py-3 border border-[#B68A3E]/15 transition-colors hover:border-[#B68A3E]/50 hover:bg-[#F3EBD9]"
          >
            <MapPin className="w-4 h-4 text-[#5C1620] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#8C6223] font-semibold">
                Venue · Tap for Directions
              </p>
              <p className="mt-0.5 font-semibold text-[#261C1A] truncate">{event.venueName}</p>
              <p className="text-xs text-[#6E574E] leading-relaxed">{event.venueAddress}</p>
            </div>
          </a>
        </div>

        {/* Directions & Calendar Actions */}
        <div className="mt-auto pt-5 flex flex-col gap-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#5C1620] px-3 py-3 text-xs sm:text-sm font-semibold text-[#FAF6EE] shadow-sm transition-all hover:bg-[#491018] active:scale-[0.99]"
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Google Maps</span>
            </a>

            <a
              href={event.appleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#261C1A] px-3 py-3 text-xs sm:text-sm font-semibold text-[#FAF6EE] shadow-sm transition-all hover:bg-[#3A2B28] active:scale-[0.99]"
            >
              <Compass className="w-4 h-4 shrink-0 text-[#D9B56F]" />
              <span>Apple Maps</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={buildGoogleCalendarUrl(event)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#B68A3E]/45 bg-[#FFFDF9] px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#5C1620] transition-colors hover:bg-[#F5ECD9]"
            >
              <CalendarPlus className="w-4 h-4 shrink-0" />
              <span>Google Cal</span>
            </a>

            <button
              type="button"
              onClick={() => downloadIcsFile(event)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#B68A3E]/45 bg-[#FFFDF9] px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#261C1A] transition-colors hover:bg-[#F5ECD9] cursor-pointer"
              title="Download calendar file for Apple / Outlook Calendar"
            >
              <span>Apple / .ics</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
