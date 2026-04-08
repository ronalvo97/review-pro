import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";
import { toast } from "sonner";
import { submitWaitlist } from "@/lib/waitlist";

/**
 * Floating waitlist CTA that appears after 50% scroll depth.
 * Dismissable. Shows once per session.
 */
export default function FloatingWaitlistCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (dismissed || submitted) return;

    const alreadyDismissed = sessionStorage.getItem("waitlist-cta-dismissed");
    if (alreadyDismissed) {
      setDismissed(true);
      return;
    }

    const onScroll = () => {
      const scrollPct =
        window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      setVisible(scrollPct > 0.5);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dismissed, submitted]);

  const handleDismiss = () => {
    setDismissed(true);
    sessionStorage.setItem("waitlist-cta-dismissed", "1");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || loading) return;
    setLoading(true);
    try {
      await submitWaitlist(email, "floating-cta");
      toast.success("You're on the list.", {
        style: { background: "#111", color: "#FFD700", border: "1px solid rgba(255,215,0,0.2)" },
      });
      setSubmitted(true);
      sessionStorage.setItem("waitlist-cta-dismissed", "1");
    } catch {
      toast.error("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (dismissed || submitted) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-4 right-4 z-[90] w-[320px] border border-regulus-gold/20 bg-[rgba(10,10,10,0.95)] p-4 shadow-[0_0_40px_rgba(255,215,0,0.08)] backdrop-blur-xl sm:bottom-6 sm:right-6"
        >
          <button
            onClick={handleDismiss}
            className="absolute right-2 top-2 text-regulus-text-dim/50 transition-colors hover:text-regulus-text"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          <div className="mb-2 font-orbitron text-[0.6rem] font-bold uppercase tracking-[0.15em] text-regulus-gold">
            Get Early Access
          </div>
          <p className="mb-3 text-[0.65rem] leading-relaxed text-regulus-text-dim">
            Be first to know when we reach tape-out or open simulation access.
          </p>

          <form onSubmit={handleSubmit} className="flex gap-0">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              className="flex-1 border border-regulus-copper/30 bg-[rgba(0,0,0,0.6)] px-3 py-2 font-share-tech text-xs text-regulus-gold placeholder:text-regulus-text-dim/40 focus:border-regulus-gold focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-1.5 border border-l-0 border-regulus-gold-dim bg-regulus-gold/[0.08] px-3 py-2 font-orbitron text-[0.55rem] font-bold tracking-[0.1em] text-regulus-gold transition-all hover:bg-regulus-gold hover:text-regulus-surface disabled:opacity-50"
            >
              <Send className="h-3 w-3" />
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
