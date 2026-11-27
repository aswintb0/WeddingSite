import { CalendarHeart, Camera, MapPin, Sparkles } from 'lucide-react';

interface MobileDockProps {
  showReception: boolean;
}

export function MobileDock({ showReception }: MobileDockProps) {
  return (
    <nav
      aria-label="Quick section navigation"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 md:hidden w-[calc(100%-2rem)] max-w-sm"
    >
      <div className="flex items-center justify-around rounded-full border border-[#B68A3E]/35 bg-[#FFFDF9]/92 px-2 py-2 shadow-[0_12px_32px_-8px_rgba(38,28,26,0.28)] backdrop-blur-md">
        <a
          href="#marriage"
          className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-semibold text-[#5C1620] hover:text-[#261C1A]"
        >
          <CalendarHeart className="w-4 h-4" />
          <span>Muhurtham</span>
        </a>

        {showReception && (
          <a
            href="#reception"
            className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-semibold text-[#5C1620] hover:text-[#261C1A]"
          >
            <Sparkles className="w-4 h-4" />
            <span>Reception</span>
          </a>
        )}

        <a
          href="#moments"
          className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-semibold text-[#6E574E] hover:text-[#5C1620]"
        >
          <Camera className="w-4 h-4" />
          <span>Moments</span>
        </a>

        <a
          href="#blessings"
          className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-semibold text-[#6E574E] hover:text-[#5C1620]"
        >
          <MapPin className="w-4 h-4" />
          <span>Share</span>
        </a>
      </div>
    </nav>
  );
}
