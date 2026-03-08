import { motion } from "framer-motion";

interface AppTileProps {
  tier: string;
  name: string;
  description: string;
  metric: string;
  index: number;
}

const AppTile = ({ tier, name, description, metric, index }: AppTileProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ x: 8, borderColor: "hsl(38 76% 38%)" }}
      className="group relative overflow-hidden border border-regulus-copper/20 bg-[rgba(15,15,15,0.6)] p-8 backdrop-blur-[12px] transition-all duration-300"
    >
      {/* Gold bar on hover */}
      <div className="absolute left-0 top-0 h-0 w-[3px] bg-regulus-gold transition-all duration-400 group-hover:h-full" />

      <div className="mb-2 font-orbitron text-[0.7em] tracking-[0.15em] text-regulus-copper">
        {tier}
      </div>
      <div className="mb-3 font-orbitron text-lg text-regulus-gold">{name}</div>
      <p className="mb-4 font-share-tech text-sm leading-relaxed text-regulus-text-dim">
        {description}
      </p>
      <div className="font-share-tech text-xs tracking-[0.05em] text-regulus-copper-trace">
        {metric}
      </div>
    </motion.div>
  );
};

export default AppTile;
