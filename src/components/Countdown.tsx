import { useEffect, useState } from 'react';
import { COUPLE } from '../data/wedding';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  status: 'upcoming' | 'today' | 'completed';
}

function getTimeLeft(): TimeLeft {
  const target = new Date(COUPLE.muhurthamIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    const endOfWeddingDay = new Date('2026-12-28T23:59:59+05:30').getTime();
    if (now <= endOfWeddingDay) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, status: 'today' };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0, status: 'completed' };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, status: 'upcoming' };
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (timeLeft.status === 'today') {
    return (
      <div className="inline-flex items-center gap-2 rounded-full bg-[#5C1620] px-5 py-2.5 text-sm font-medium text-[#FAF6EE] shadow-md">
        <span className="h-2 w-2 rounded-full bg-[#F5B841] animate-pulse" />
        Today is the Auspicious Wedding Day!
      </div>
    );
  }

  if (timeLeft.status === 'completed') {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-[#B68A3E]/40 bg-[#FFFDF9] px-5 py-2 text-sm font-medium text-[#5C1620]">
        Married on 28 December 2026 · With Gratitude &amp; Love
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
  );
}
