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
      className="surface-card glow-shadow rounded-2xl p-6 text-center"
    >
      <div className="gradient-text text-3xl font-bold md:text-4xl">{value}</div>
      <div className="mt-2 text-sm font-medium text-muted-foreground">{label}</div>
    </motion.div>
  );
};

export default StatCard;
