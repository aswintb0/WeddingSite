import { useState } from 'react';
import { CheckCircle2, HeartHandshake, Send } from 'lucide-react';
import { COUPLE } from '../data/wedding';

export function SendWishes() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = message.trim();
    if (!trimmedMessage) {
      setError('Please write a short blessing or wish first.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          message: trimmedMessage,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not send your wish right now. Please try again.');
        return;
      }

      setSent(true);
      setName('');
      setMessage('');
    } catch {
      setError('Network error while sending your wish. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="wishes" className="max-w-3xl mx-auto px-4 sm:px-6 pt-4 pb-8">
      <div className="card-editorial rounded-3xl p-6 sm:p-10">
        <div className="text-center max-w-md mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B68A3E]/35 bg-[#FFFDF9] px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#8C6223] font-semibold">
            <HeartHandshake className="w-3.5 h-3.5" />
            Blessings &amp; Wishes
          </span>
          <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-semibold text-[#261C1A]">
            Send Your Wishes
          </h2>
          <p className="mt-2 text-sm text-[#6E574E]">
            Leave a heartfelt blessing for {COUPLE.groom} &amp; {COUPLE.bride}. Your name is optional.
          </p>
        </div>

        {sent ? (
          <div className="mt-7 rounded-2xl border border-[#243B2E]/25 bg-[#F4F8F4] px-5 py-7 text-center">
            <CheckCircle2 className="w-9 h-9 text-[#243B2E] mx-auto" />
            <h3 className="mt-3 font-serif-display text-2xl font-semibold text-[#261C1A]">
              Your wish is sent!
            </h3>
            <p className="mt-1.5 text-sm text-[#4F5D52]">
              Thank you for showering {COUPLE.groom} &amp; {COUPLE.bride} with your love and blessings.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-5 inline-flex items-center justify-center rounded-xl border border-[#B68A3E]/45 bg-[#FFFDF9] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#5C1620] transition-colors hover:bg-[#F5ECD9] cursor-pointer"
            >
              Send Another Wish
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 space-y-4 max-w-xl mx-auto">
            <div>
              <label
                htmlFor="wish-name"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6223] mb-1.5"
              >
                Your Name <span className="normal-case font-normal text-[#7A635A]">(Optional)</span>
              </label>
              <input
                id="wish-name"
                type="text"
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Leave blank to send as Well Wisher"
                className="w-full rounded-xl border border-[#B68A3E]/35 bg-[#FFFDF9] px-4 py-3 text-sm text-[#261C1A] placeholder:text-[#9A857C] focus:border-[#5C1620] focus:outline-none focus:ring-2 focus:ring-[#5C1620]/15"
              />
            </div>

            <div>
              <label
                htmlFor="wish-message"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6223] mb-1.5"
              >
                Your Wish
              </label>
              <textarea
                id="wish-message"
                required
                rows={4}
                maxLength={500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Write your blessings or wishes for ${COUPLE.groom} & ${COUPLE.bride}...`}
                className="w-full rounded-xl border border-[#B68A3E]/35 bg-[#FFFDF9] px-4 py-3 text-sm text-[#261C1A] placeholder:text-[#9A857C] focus:border-[#5C1620] focus:outline-none focus:ring-2 focus:ring-[#5C1620]/15 resize-y"
              />
              <p className="mt-1 text-right text-[11px] text-[#8A746B]">
                {message.length}/500
              </p>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-[#5C1620]/25 bg-[#5C1620]/5 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#5C1620]"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#5C1620] px-6 py-3.5 text-sm font-semibold text-[#FAF6EE] shadow-sm transition-all hover:bg-[#491018] disabled:opacity-60 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Sending Wish...' : 'Send Wish'}</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
