import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ChipCardProps {
  name: string;
  subtitle: string;
  description: string;
  specs: { label: string; value: string }[];
  status: "fab" | "dev" | "restricted";
  statusLabel: string;
  index: number;
  image?: string;
}

const statusStyles = {
  fab: "border-l-regulus-gold text-regulus-gold bg-regulus-gold/5",
  dev: "border-l-regulus-copper text-regulus-copper-trace bg-regulus-copper/5",
  restricted: "border-l-regulus-resist text-red-400 bg-regulus-resist/5",
};

const ChipCard = ({ name, subtitle, description, specs, status, statusLabel, index, image }: ChipCardProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.15 }}
        whileHover={{ y: -8, boxShadow: "0 15px 40px rgba(255, 215, 0, 0.1)" }}
        onClick={() => setExpanded(true)}
        className="group relative cursor-pointer overflow-hidden border border-regulus-copper/30 bg-[rgba(15,15,15,0.7)] backdrop-blur-[15px] transition-colors duration-400 hover:border-regulus-gold silver-edge"
        style={{ borderRadius: "2px" }}
      >
        {/* Solder pad corners */}
        <div className="absolute left-2 top-2 z-10 h-3 w-3 border-l-2 border-t-2 border-regulus-copper transition-all duration-300 group-hover:h-5 group-hover:w-5 group-hover:border-regulus-gold" />
        <div className="absolute bottom-2 right-2 z-10 h-3 w-3 border-b-2 border-r-2 border-regulus-copper transition-all duration-300 group-hover:h-5 group-hover:w-5 group-hover:border-regulus-gold" />

        {/* Chip image */}
        {image && (
          <div className="overflow-hidden border-b border-regulus-copper/15">
            <img
              src={image}
              alt={`${name} architecture`}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        )}

        <div className="p-8">
          <h3 className="mb-1 font-orbitron text-2xl text-regulus-gold">{name}</h3>
          <div className="mb-5 font-share-tech text-sm tracking-[0.1em] text-regulus-copper-trace">{subtitle}</div>
          <p className="mb-6 line-clamp-3 font-share-tech text-sm leading-relaxed text-regulus-text-dim">{description}</p>

          <div className="space-y-0">
            {specs.slice(0, 3).map((spec) => (
              <div
                key={spec.label}
                className="flex justify-between border-b border-regulus-copper/15 py-2.5 font-share-tech text-sm"
              >
                <span className="text-regulus-text-dim">{spec.label}</span>
                <span className="font-bold text-regulus-gold">{spec.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 text-center font-share-tech text-[0.65em] tracking-[0.15em] text-regulus-text-dim/50">
            TAP TO EXPAND
          </div>

          <div
            className={`mt-4 border-l-[3px] px-4 py-2.5 font-share-tech text-sm font-bold tracking-[0.08em] ${statusStyles[status]}`}
          >
            {statusLabel}
          </div>
        </div>
      </motion.div>

      {/* Expanded modal */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm"
            onClick={() => setExpanded(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-regulus-gold/20 bg-[rgba(10,10,10,0.95)] backdrop-blur-xl"
            >
              <button
                onClick={() => setExpanded(false)}
                className="absolute right-4 top-4 z-10 text-regulus-text-dim transition-colors hover:text-regulus-gold"
              >
                <X className="h-5 w-5" />
              </button>

              {image && (
                <img
                  src={image}
                  alt={`${name} architecture detail`}
                  className="w-full object-cover"
                  style={{ maxHeight: "300px" }}
                />
              )}

              <div className="p-8 md:p-10">
                <h3 className="mb-1 font-orbitron text-3xl text-regulus-gold">{name}</h3>
                <div className="mb-6 font-share-tech text-sm tracking-[0.1em] text-regulus-copper-trace">
                  {subtitle}
                </div>

                <p className="mb-8 font-share-tech text-sm leading-relaxed text-regulus-text-dim">
                  {description}
                </p>

                <div className="mb-6">
                  <div className="mb-3 font-orbitron text-xs tracking-[0.15em] text-regulus-copper">
                    SPECIFICATIONS
                  </div>
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex justify-between border-b border-regulus-copper/15 py-3 font-share-tech text-sm"
                    >
                      <span className="text-regulus-text-dim">{spec.label}</span>
                      <span className="font-bold text-regulus-gold">{spec.value}</span>
                    </div>
                  ))}
                </div>

                <div
                  className={`border-l-[3px] px-4 py-3 font-share-tech text-sm font-bold tracking-[0.08em] ${statusStyles[status]}`}
                >
                  {statusLabel}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChipCard;
