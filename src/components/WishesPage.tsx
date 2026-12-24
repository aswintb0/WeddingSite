import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Heart, RefreshCw, Sparkles } from 'lucide-react';
import { COUPLE } from '../data/wedding';
import { NilavilakkuMotif, OrnateDivider } from './KeralaMotifs';

interface WishItem {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

function formatWishDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function WishesPage() {
  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [configured, setConfigured] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadWishes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/wishes', { cache: 'no-store' });
      const data = (await res.json()) as {
        configured?: boolean;
        wishes?: WishItem[];
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || 'Could not load wishes.');
        return;
      }
      setConfigured(data.configured !== false);
      setWishes(Array.isArray(data.wishes) ? data.wishes : []);
    } catch {
      setError('Could not connect to wishes service.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadWishes();
  }, [loadWishes]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE]">
      <div className="kasavu-border-top w-full sticky top-0 z-30" />

      <header className="max-w-4xl w-full mx-auto px-4 sm:px-6 pt-5 pb-3 flex items-center justify-between">
        <a
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5C1620] hover:text-[#261C1A]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Invite</span>
        </a>

        <button
          type="button"
          onClick={() => void loadWishes()}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#B68A3E]/40 bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-semibold text-[#5C1620] hover:bg-[#F5ECD9] disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <NilavilakkuMotif className="w-6 h-9" />
            <p className="font-malayalam text-sm font-semibold text-[#5C1620]">
              || സ്നേഹാശംസകൾ ||
            </p>
            <NilavilakkuMotif className="w-6 h-9" />
          </div>

          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#261C1A]">
            Wishes for {COUPLE.groom} &amp; {COUPLE.bride}
          </h1>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#B68A3E]/35 bg-[#FFFDF9] px-4 py-1.5 text-xs font-semibold text-[#5C1620]">
            <Sparkles className="w-3.5 h-3.5 text-[#B68A3E]" />
            <span>
              {loading
                ? 'Loading wishes...'
                : `${wishes.length} ${wishes.length === 1 ? 'Wish' : 'Wishes'} Received`}
            </span>
          </div>
        </div>

        <OrnateDivider />

        {!configured && !loading && (
          <div className="card-editorial rounded-3xl p-6 text-center max-w-xl mx-auto">
            <h2 className="font-serif-display text-2xl font-semibold text-[#5C1620]">
              Storage Not Connected Yet
            </h2>
            <p className="mt-2 text-sm text-[#6E574E] leading-relaxed">
              In your Vercel project dashboard, open <strong>Storage → Create Database → Upstash Redis</strong> and link it to this project so family wishes are saved and displayed here.
            </p>
          </div>
        )}

        {error && (
          <div className="card-editorial rounded-2xl p-5 text-center text-sm text-[#5C1620] max-w-xl mx-auto">
            {error}
          </div>
        )}

        {configured && !loading && !error && wishes.length === 0 && (
          <div className="card-editorial rounded-3xl p-8 text-center max-w-lg mx-auto">
            <Heart className="w-8 h-8 text-[#B68A3E] mx-auto mb-3" />
            <h2 className="font-serif-display text-2xl font-semibold text-[#261C1A]">
              No Wishes Yet
            </h2>
            <p className="mt-1.5 text-sm text-[#6E574E]">
              Wishes sent from the invitation page will appear here automatically.
            </p>
          </div>
        )}

        {wishes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {wishes.map((wish) => (
              <article
                key={wish.id}
                className="card-editorial rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-serif-display text-xl font-semibold text-[#5C1620]">
                      <Heart className="w-3.5 h-3.5 fill-[#5C1620]/20 text-[#5C1620] shrink-0" />
                      <span>{wish.name || 'Well Wisher'}</span>
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm text-[#261C1A] leading-relaxed whitespace-pre-line">
                    {wish.message}
                  </p>
                </div>

                <p className="mt-4 pt-3 border-t border-[#B68A3E]/15 text-[11px] text-[#8A746B]">
                  {formatWishDate(wish.createdAt)}
                </p>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
