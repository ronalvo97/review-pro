import { motion } from "framer-motion";

interface StatCardProps {
  value: string;
  label: string;
  delay?: number;
}

const StatCard = ({ value, label, delay = 0 }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="surface-card glow-shadow group rounded-2xl p-6 text-center transition-all duration-300 hover:border-regulus-gold/20 hover:shadow-[0_0_30px_hsl(var(--regulus-gold)/0.08)]"
    >
      <div className="gradient-text text-3xl font-bold transition-all duration-300 group-hover:bg-[linear-gradient(135deg,hsl(var(--regulus-gold)),hsl(var(--regulus-gold-bright)))] group-hover:bg-clip-text md:text-4xl">
        {value}
      </div>
      <div className="mt-2 text-sm font-medium text-muted-foreground">{label}</div>
    </motion.div>
  );
};

export default StatCard;
