import { Building2, CalendarHeart, Camera, MapPin, Sparkles } from 'lucide-react';

interface MobileDockProps {
  showReception: boolean;
}

export function MobileDock({ showReception }: MobileDockProps) {
  return (
    <nav
      aria-label="Quick section navigation"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 md:hidden w-[calc(100%-1.5rem)] max-w-md"
    >
      <div className="flex items-center justify-around rounded-full border border-[#B68A3E]/35 bg-[#FFFDF9]/92 px-1.5 py-2 shadow-[0_12px_32px_-8px_rgba(38,28,26,0.28)] backdrop-blur-md">
        <a
          href="#temple"
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-[10px] font-semibold text-[#5C1620] hover:text-[#261C1A]"
        >
          <CalendarHeart className="w-4 h-4" />
          <span>Temple</span>
        </a>

        <a
          href="#marriage"
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-[10px] font-semibold text-[#5C1620] hover:text-[#261C1A]"
        >
          <Building2 className="w-4 h-4" />
          <span>VMG Hall</span>
        </a>

        {showReception && (
          <a
            href="#reception"
            className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-[10px] font-semibold text-[#5C1620] hover:text-[#261C1A]"
          >
            <Sparkles className="w-4 h-4" />
            <span>Reception</span>
          </a>
        )}

        <a
          href="#moments"
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-[10px] font-semibold text-[#6E574E] hover:text-[#5C1620]"
        >
          <Camera className="w-4 h-4" />
          <span>Moments</span>
        </a>

        <a
          href="#blessings"
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-[10px] font-semibold text-[#6E574E] hover:text-[#5C1620]"
        >
          <MapPin className="w-4 h-4" />
          <span>Share</span>
        </a>
      </div>
    </nav>
  );
}
