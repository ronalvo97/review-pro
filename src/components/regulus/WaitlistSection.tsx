import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { submitWaitlist } from "@/lib/waitlist";

const WaitlistSection = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || loading) return;
    setLoading(true);
    try {
      await submitWaitlist(email, "regulus");
      toast.success("You're on the list. We'll notify you when Regulus I tapes out.", {
        style: { background: "#111", color: "#FFD700", border: "1px solid rgba(255,215,0,0.2)" },
      });
      setEmail("");
    } catch {
      toast.error("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mx-auto max-w-lg text-center"
    >
      <h3 className="mb-3 font-orbitron text-lg tracking-[0.1em] text-regulus-gold">
        JOIN THE WAITLIST
      </h3>
      <p className="mb-8 font-share-tech text-xs text-regulus-text-dim">
        Get notified when Regulus I reaches foundry tape-out.
      </p>

      <form onSubmit={handleSubmit} className="flex gap-0">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="engineer@spacecraft.dev"
          required
          className="flex-1 border border-regulus-copper/30 border-r-0 bg-black/60 px-4 py-3 font-share-tech text-sm text-regulus-gold placeholder:text-regulus-text-dim/40 focus:border-regulus-gold focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 border border-regulus-gold-dim bg-regulus-gold/[0.08] px-6 py-3 font-orbitron text-xs font-bold tracking-[0.1em] text-regulus-gold transition-all duration-300 hover:bg-regulus-gold hover:text-regulus-surface disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
          NOTIFY
        </button>
      </form>
    </motion.div>
  );
};

export default WaitlistSection;
