import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { submitWaitlist } from "@/lib/waitlist";

const WaitlistForm = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || loading) return;
    setLoading(true);
    try {
      await submitWaitlist(email, "landing", name);
      toast.success("You're on the list. We'll be in touch.", {
        style: { background: "#111", color: "#FFD700", border: "1px solid rgba(255,215,0,0.2)" },
      });
      setEmail("");
      setName("");
    } catch {
      toast.error("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.section
      id="waitlist"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative z-10 px-5 py-20 md:py-28"
    >
      <div className="mx-auto max-w-lg text-center">
        <h2 className="mb-3 font-orbitron text-xl tracking-[0.12em] text-regulus-gold md:text-2xl">
          STAY IN THE LOOP
        </h2>
        <span className="mx-auto block h-0.5 w-10 bg-regulus-copper" />
        <p className="mx-auto mt-4 mb-8 max-w-md text-sm text-regulus-text-dim">
          Get notified when we reach foundry tape-out, publish new simulation results,
          or open early access.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:gap-0">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name (optional)"
            className="border border-regulus-copper/30 bg-[rgba(0,0,0,0.6)] px-4 py-3 font-share-tech text-sm text-regulus-gold placeholder:text-regulus-text-dim/40 focus:border-regulus-gold focus:outline-none sm:border-r-0 sm:w-36"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="engineer@spacecraft.dev"
            required
            className="flex-1 border border-regulus-copper/30 bg-[rgba(0,0,0,0.6)] px-4 py-3 font-share-tech text-sm text-regulus-gold placeholder:text-regulus-text-dim/40 focus:border-regulus-gold focus:outline-none sm:border-r-0"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 border border-regulus-gold-dim bg-regulus-gold/[0.08] px-6 py-3 font-orbitron text-xs font-bold tracking-[0.1em] text-regulus-gold transition-all duration-300 hover:bg-regulus-gold hover:text-regulus-surface disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
            NOTIFY
          </button>
        </form>

        <p className="mt-4 text-[0.6rem] tracking-wider text-regulus-text-dim/30">
          NO SPAM · UNSUBSCRIBE ANYTIME
        </p>
      </div>
    </motion.section>
  );
};

export default WaitlistForm;
