import { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { COUPLE } from '../data/wedding';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  locked: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(COUPLE.muhurthamIso).getTime();
  const diff = target - Date.now();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, locked: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, locked: false };
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (timeLeft.locked) {
    return (
      <div className="max-w-md mx-auto rounded-2xl border border-[#B68A3E]/40 bg-gradient-to-b from-[#5C1620] to-[#430F17] px-6 py-5 text-center text-[#FAF6EE] shadow-lg">
        <div className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E8C57B]/40 bg-[#FAF6EE]/10 px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#F7DFB0]">
          <Lock className="w-4 h-4 text-[#E8C57B]" />
          <span>LOCKED FOR LIFETIME</span>
        </div>
        <p className="mt-3 font-serif-display text-xl sm:text-2xl font-semibold text-white">
          Officially Off the Market!
        </p>
        <p className="mt-1 text-xs sm:text-sm text-[#F3E4CC]/85">
          Deal sealed on 28 Dec 2026 · Zero return policy · No refunds or exchanges!
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <>
      <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6223] font-semibold mb-4">
        Counting Down to the Auspicious Muhurtham
      </p>
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
        {units.map((u) => (
          <div
            key={u.label}
            className="card-editorial rounded-2xl px-2 py-3 sm:py-4 text-center"
          >
            <div className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#5C1620] leading-none tabular-nums">
              {String(u.value).padStart(2, '0')}
            </div>
            <div className="mt-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#7A635A] font-medium">
              {u.label}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
