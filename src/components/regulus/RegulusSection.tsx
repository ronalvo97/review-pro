import { motion } from "framer-motion";
import { ReactNode } from "react";

interface RegulusSectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  glass?: boolean;
}

const RegulusSection = ({ children, id, className = "", glass = true }: RegulusSectionProps) => {
  return (
    <section id={id} className={`relative z-10 px-5 py-20 md:py-24 ${className}`}>
      <div className="mx-auto max-w-[1300px]">
        {glass ? (
          <div className="glass-panel p-10 md:p-16">{children}</div>
        ) : (
          children
        )}
      </div>
    </section>
  );
};

export const SectionTitle = ({ children }: { children: ReactNode }) => (
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="relative mb-14 text-center font-orbitron text-3xl tracking-[0.12em] text-regulus-gold md:text-4xl"
  >
    {children}
    <span className="mx-auto mt-5 block h-0.5 w-16 bg-regulus-copper" />
  </motion.h2>
);

export default RegulusSection;
