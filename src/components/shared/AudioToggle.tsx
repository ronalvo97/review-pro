import { Volume2, VolumeX } from "lucide-react";
import { useAmbientAudio } from "@/hooks/useAmbientAudio";
import { motion } from "framer-motion";

const AudioToggle = () => {
  const { enabled, toggle } = useAmbientAudio();

  return (
    <button
      onClick={toggle}
      aria-label={enabled ? "Mute ambient audio" : "Enable ambient audio"}
      title={enabled ? "Mute ambient audio" : "Enable ambient audio"}
      aria-pressed={enabled}
      className="group relative flex h-7 w-7 items-center justify-center rounded-full border border-regulus-silver-dim/20 bg-transparent transition-all duration-300 hover:border-regulus-gold/40 hover:bg-regulus-gold/5"
    >
      {enabled ? (
        <Volume2 className="h-3 w-3 text-regulus-gold transition-colors" />
      ) : (
        <VolumeX className="h-3 w-3 text-regulus-text-dim transition-colors group-hover:text-regulus-silver" />
      )}
      {enabled && (
        <motion.span
          className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-regulus-gold"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </button>
  );
};

export default AudioToggle;
