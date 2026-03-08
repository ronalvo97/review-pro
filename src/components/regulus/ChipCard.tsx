import { motion } from "framer-motion";

interface ChipCardProps {
  name: string;
  subtitle: string;
  description: string;
  specs: { label: string; value: string }[];
  status: "fab" | "dev" | "restricted";
  statusLabel: string;
  index: number;
}

const statusStyles = {
  fab: "border-l-regulus-gold text-regulus-gold bg-regulus-gold/5",
  dev: "border-l-regulus-copper text-regulus-copper-trace bg-regulus-copper/5",
  restricted: "border-l-regulus-resist text-red-400 bg-regulus-resist/5",
};

const ChipCard = ({ name, subtitle, description, specs, status, statusLabel, index }: ChipCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8, boxShadow: "0 15px 40px rgba(255, 215, 0, 0.1)" }}
      className="group relative overflow-hidden border border-regulus-copper/30 bg-[rgba(15,15,15,0.7)] p-8 backdrop-blur-[15px] transition-colors duration-400 hover:border-regulus-gold"
      style={{ borderRadius: "2px" }}
    >
      {/* Solder pad corners */}
      <div className="absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-regulus-copper transition-all duration-300 group-hover:h-5 group-hover:w-5 group-hover:border-regulus-gold" />
      <div className="absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-regulus-copper transition-all duration-300 group-hover:h-5 group-hover:w-5 group-hover:border-regulus-gold" />

      <h3 className="mb-1 font-orbitron text-2xl text-regulus-gold">{name}</h3>
      <div className="mb-5 font-share-tech text-sm tracking-[0.1em] text-regulus-copper-trace">{subtitle}</div>
      <p className="mb-6 font-share-tech text-sm leading-relaxed text-regulus-text-dim">{description}</p>

      <div className="space-y-0">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="flex justify-between border-b border-regulus-copper/15 py-2.5 font-share-tech text-sm"
          >
            <span className="text-regulus-text-dim">{spec.label}</span>
            <span className="font-bold text-regulus-gold">{spec.value}</span>
          </div>
        ))}
      </div>

      <div
        className={`mt-5 border-l-[3px] px-4 py-2.5 font-share-tech text-sm font-bold tracking-[0.08em] ${statusStyles[status]}`}
      >
        {statusLabel}
      </div>
    </motion.div>
  );
};

export default ChipCard;
