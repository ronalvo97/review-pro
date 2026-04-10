import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Zap } from "lucide-react";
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
          initial={{ y: 120, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 120, opacity: 0, scale: 0.9 }}
          transition={{ type: "spring", damping: 20, stiffness: 250 }}
          className="fixed bottom-4 left-4 right-4 z-[90] mx-auto max-w-lg border border-regulus-gold/30 bg-[rgba(8,8,8,0.97)] p-6 shadow-[0_0_60px_rgba(255,215,0,0.12)] backdrop-blur-xl sm:bottom-8 sm:left-auto sm:right-8 sm:p-8"
        >
          <button
            onClick={handleDismiss}
            className="absolute right-3 top-3 rounded-full p-1 text-regulus-text-dim/50 transition-colors hover:bg-regulus-gold/10 hover:text-regulus-text"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Glow accent line */}
          <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-transparent via-regulus-gold/60 to-transparent" />

          <div className="mb-2 flex items-center gap-2">
            <Zap className="h-4 w-4 text-regulus-gold" />
            <span className="font-orbitron text-sm font-bold uppercase tracking-[0.15em] text-regulus-gold sm:text-base">
              Get Early Access
            </span>
          </div>
          <p className="mb-5 text-xs leading-relaxed text-regulus-text-dim sm:text-sm">
            Be first to know when we reach tape-out or open simulation access. 
            No spam. Engineering updates only.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:gap-0">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              className="flex-1 border border-regulus-copper/30 bg-[rgba(0,0,0,0.6)] px-4 py-3 font-share-tech text-sm text-regulus-gold placeholder:text-regulus-text-dim/40 focus:border-regulus-gold focus:outline-none sm:border-r-0"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 border border-regulus-gold-dim bg-regulus-gold/[0.08] px-5 py-3 font-orbitron text-xs font-bold tracking-[0.1em] text-regulus-gold transition-all hover:bg-regulus-gold hover:text-regulus-surface disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              <span>NOTIFY ME</span>
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
