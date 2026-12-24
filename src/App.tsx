import { useState } from 'react';
import {
  Calendar,
  Check,
  Copy,
  Heart,
  HeartHandshake,
  MapPin,
  Share2,
  Sparkles,
} from 'lucide-react';
import {
  COUPLE,
  MARRIAGE_EVENT,
  RECEPTION_EVENT,
  TEMPLE_EVENT,
  isReceptionRoute,
  isWishesRoute,
} from './data/wedding';
import { BackgroundMusic } from './components/BackgroundMusic';
import { Countdown } from './components/Countdown';
import { FloatingPetals } from './components/FloatingPetals';
import { Gallery } from './components/Gallery';
import {
  FloralCorner,
  NilavilakkuMotif,
  OrnateDivider,
} from './components/KeralaMotifs';
import { MobileDock } from './components/MobileDock';
import { SendWishes } from './components/SendWishes';
import { VenueCard } from './components/VenueCard';
import { WishesPage } from './components/WishesPage';

export function App() {
  if (isWishesRoute(window.location.pathname)) {
    return <WishesPage />;
  }

  const showReception = isReceptionRoute(window.location.pathname);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleShare = async () => {
    const shareText = showReception
      ? `You are warmly invited to the Wedding & Reception of ${COUPLE.groom} & ${COUPLE.bride} on ${COUPLE.dateFull}.`
      : `You are warmly invited to the Wedding of ${COUPLE.groom} & ${COUPLE.bride} on ${COUPLE.dateFull}.`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${COUPLE.groom} & ${COUPLE.bride} — Wedding Invitation`,
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to copy
      }
    }
    await handleCopyLink();
  };

  return (
    <div className="relative min-h-screen flex flex-col pb-24 md:pb-0">
      <FloatingPetals />
      <BackgroundMusic />

      {/* Traditional Kerala Kasavu Top Border */}
      <div className="kasavu-border-top w-full sticky top-0 z-30" />

      {/* Subtle Top Bar */}
      <header className="relative z-20 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-5 pb-2 flex items-center justify-between">
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#5C1620]"
        >
          <span className="h-2 w-2 rounded-full bg-[#B68A3E]" />
          <span>A &amp; S</span>
        </a>

        <div className="hidden sm:flex items-center gap-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#6E574E]">
          <a href="#events" className="hover:text-[#5C1620] transition-colors">
            {showReception ? 'Ceremonies' : 'Muhurtham'}
          </a>
          <a href="#moments" className="hover:text-[#5C1620] transition-colors">
            Moments
          </a>
          <a href="#wishes" className="hover:text-[#5C1620] transition-colors">
            Send Wishes
          </a>
          <a href="#blessings" className="hover:text-[#5C1620] transition-colors">
            Share Invite
          </a>
        </div>

        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C6223]">
          {COUPLE.dateShort}
        </span>
      </header>

      <main id="top" className="relative z-10 flex-1">
        {/* HERO SECTION */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-12 sm:pt-8 sm:pb-16">
          <div className="relative card-editorial rounded-[2rem] px-5 py-8 sm:px-10 sm:py-12 overflow-hidden">
            {/* Decorative Corners */}
            <FloralCorner className="w-16 h-16 sm:w-20 sm:h-20 absolute top-2 left-2 pointer-events-none opacity-80" />
            <FloralCorner className="w-16 h-16 sm:w-20 sm:h-20 absolute top-2 right-2 -scale-x-100 pointer-events-none opacity-80" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Editorial Couple Typography */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <div className="inline-flex items-center justify-center lg:justify-start gap-3 mb-4">
                  <NilavilakkuMotif className="w-7 h-10 shrink-0" />
                  <p className="font-malayalam text-sm sm:text-base font-semibold text-[#5C1620] tracking-wide">
                    || ശുഭവിവാഹം ||
                  </p>
                  <NilavilakkuMotif className="w-7 h-10 shrink-0" />
                </div>

                <h1 className="font-serif-display text-4xl sm:text-5xl xl:text-[58px] font-semibold text-[#261C1A] leading-[1.08] tracking-tight">
                  <span className="inline-block whitespace-nowrap">{COUPLE.groom}</span>
                  <span className="block font-normal italic text-[#B68A3E] my-0.5 text-2xl sm:text-4xl">
                    &amp;
                  </span>
                  <span className="inline-block whitespace-nowrap">{COUPLE.bride}</span>
                </h1>

                <p className="mt-4 text-sm sm:text-base text-[#5E4941] max-w-lg mx-auto lg:mx-0 leading-relaxed">
                  Together with our families, we joyfully invite you and your loved ones
                  to grace our wedding ceremony with your presence and blessings.
                </p>

                {/* Date & Quick Venue Summary Pill */}
                <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#5C1620] px-4 py-2 text-xs sm:text-sm font-semibold text-[#FAF6EE] shadow-sm">
                    <Calendar className="w-3.5 h-3.5 text-[#E8C57B]" />
                    {COUPLE.dateFull}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B68A3E]/40 bg-[#FAF6EE] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#5C1620]">
                    <MapPin className="w-3.5 h-3.5 text-[#B68A3E]" />
                    Ernakulam, Kerala
                  </span>
                </div>

                {/* Primary Hero CTAs */}
                <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
                  <a
                    href="#events"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#261C1A] px-6 py-3.5 text-sm font-semibold text-[#FAF6EE] shadow-md transition-all hover:bg-[#3B2C29] active:scale-[0.99]"
                  >
                    <Sparkles className="w-4 h-4 text-[#D9B56F]" />
                    <span>{showReception ? 'Events & Venues' : 'Ceremony & Directions'}</span>
                  </a>
                  <a
                    href="#moments"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#B68A3E]/45 bg-[#FFFDF9] px-6 py-3.5 text-sm font-semibold text-[#5C1620] transition-colors hover:bg-[#F5ECD9]"
                  >
                    <span>View Portraits</span>
                  </a>
                </div>
              </div>

              {/* Hero Couple Arch Portrait */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[330px] sm:max-w-[360px]">
                  {/* Offset Gold Frame */}
                  <div
                    className="absolute -inset-2.5 rounded-t-[160px] rounded-b-[28px] border border-[#B68A3E]/45 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative overflow-hidden rounded-t-[150px] rounded-b-[22px] border-2 border-[#D9B56F]/60 shadow-xl bg-[#EADEC8] aspect-[3/4]">
                    <img
                      src={COUPLE.heroPortrait}
                      alt="Aravind T V and Sreelakshmi T S"
                      fetchPriority="high"
                      decoding="sync"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Countdown Strip & Quick Send Wishes CTA inside Hero */}
            <div className="mt-10 pt-8 border-t border-[#B68A3E]/20 text-center">
              <Countdown />
              <div className="mt-6">
                <a
                  href="#wishes"
                  onClick={() => {
                    window.setTimeout(() => {
                      document.getElementById('wish-message')?.focus({ preventScroll: true });
                    }, 500);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B68A3E]/45 bg-[#FFFDF9] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#5C1620] shadow-sm transition-all hover:bg-[#5C1620] hover:text-[#FAF6EE]"
                >
                  <HeartHandshake className="w-4 h-4" />
                  <span>Send Your Wishes</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* EVENTS & CLICKABLE VENUE MAPS SECTION */}
        <section
          id="events"
          className={`${showReception ? 'max-w-6xl' : 'max-w-5xl'} mx-auto px-4 sm:px-6 py-8 sm:py-12`}
        >
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B68A3E]/35 bg-[#FFFDF9] px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#8C6223] font-semibold">
              <MapPin className="w-3 h-3" />
              {showReception ? 'Wedding & Reception Venues' : 'Wedding Venues & Timings'}
            </span>
            <h2 className="mt-3 font-serif-display text-3xl sm:text-5xl font-semibold text-[#261C1A]">
              {showReception ? 'Celebrations of the Day' : 'Schedule & Venues'}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#6E574E]">
              Tap any venue photo or use Google Maps &amp; Apple Maps below for directions.
            </p>
          </div>

          {/* Celebration Day Timeline Strip */}
          <div
            className={`mt-8 ${
              showReception ? 'max-w-4xl' : 'max-w-2xl'
            } mx-auto rounded-2xl border border-[#B68A3E]/30 bg-[#FFFDF9]/90 px-5 py-4 sm:px-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 md:gap-3.5 text-left shadow-sm`}
          >
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#5C1620] text-xs font-bold text-[#FAF6EE]">
                01
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#5C1620]">
                  9:00 – 10:00 AM
                </p>
                <p className="text-xs text-[#6E574E]">Muhurtham · Kurumbakkavu Temple</p>
              </div>
            </div>

            <span className="hidden md:block h-px flex-1 bg-[#B68A3E]/35 mx-1" />

            <div className="flex items-center gap-3.5 border-t border-[#B68A3E]/15 pt-3 md:border-t-0 md:pt-0">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8C6223] text-xs font-bold text-[#FAF6EE]">
                02
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#5C1620]">
                  10:30 AM – 2:30 PM
                </p>
                <p className="text-xs text-[#6E574E]">Celebrations · V. M. G. Hall</p>
              </div>
            </div>

            {showReception && (
              <>
                <span className="hidden md:block h-px flex-1 bg-[#B68A3E]/35 mx-1" />

                <div className="flex items-center gap-3.5 border-t border-[#B68A3E]/15 pt-3 md:border-t-0 md:pt-0">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#261C1A] text-xs font-bold text-[#F6DFB0]">
                    03
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#261C1A]">
                      6:00 – 8:30 PM
                    </p>
                    <p className="text-xs text-[#6E574E]">Reception · A.G.M.K Hall</p>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Venue Cards */}
          <div
            className={`mt-8 grid gap-6 sm:gap-7 ${
              showReception
                ? 'grid-cols-1 lg:grid-cols-3'
                : 'grid-cols-1 lg:grid-cols-2'
            }`}
          >
            <VenueCard event={TEMPLE_EVENT} />
            <VenueCard event={MARRIAGE_EVENT} />
            {showReception && <VenueCard event={RECEPTION_EVENT} />}
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <OrnateDivider label="With Love & Warmth" />
        </div>

        {/* GALLERY SECTION */}
        <Gallery />

        {/* SEND WISHES SECTION */}
        <SendWishes />

        {/* BLESSINGS & SHARE FOOTER */}
        <section id="blessings" className="max-w-3xl mx-auto px-4 sm:px-6 pt-4 pb-14">
          <div className="card-editorial rounded-3xl p-6 sm:p-10 text-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#5C1620]/10 text-[#5C1620] mb-4">
              <Heart className="w-5 h-5 fill-[#5C1620]/20" />
            </div>
            <p className="font-malayalam text-sm sm:text-base font-medium text-[#5C1620]">
              ഏവരെയും സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു
            </p>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#261C1A]">
              Your Presence Is Our Greatest Blessing
            </h2>
            <p className="mt-2.5 text-sm text-[#6E574E] max-w-md mx-auto leading-relaxed">
              We look forward to celebrating this milestone with you on Monday, 28 December 2026.
              Save or share this invitation with family.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleShare}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#5C1620] px-6 py-3 text-sm font-semibold text-[#FAF6EE] shadow-sm transition-colors hover:bg-[#491018] cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Invitation</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#B68A3E]/45 bg-[#FFFDF9] px-5 py-3 text-sm font-semibold text-[#261C1A] transition-colors hover:bg-[#F5ECD9] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#243B2E]" />
                    <span>Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#8C6223]" />
                    <span>Copy Invite Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-[#B68A3E]/20 bg-[#F5EFE2]/70 py-6 text-center text-xs text-[#7A635A]">
        <p className="font-serif-display text-base text-[#5C1620] font-semibold">
          {COUPLE.groom} &amp; {COUPLE.bride}
        </p>
        <p className="mt-1">28 December 2026 · {COUPLE.domain}</p>
      </footer>

      <MobileDock showReception={showReception} />
    </div>
  );
}

export default App;
