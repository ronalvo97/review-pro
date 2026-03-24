import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "What is the Casimir effect and how does it create thrust?",
    answer:
      "The Casimir effect is a well-established quantum phenomenon where conducting surfaces in a vacuum experience a measurable force due to restricted vacuum fluctuations between them. Regulus uses engineered fractal geometry to create a spatial gradient in this force, producing a net directional thrust without expelling any propellant mass.",
  },
  {
    question: "Why seven outputs from one chip?",
    answer:
      "The same reactive field that generates thrust also produces six other outputs as natural consequences of the underlying physics. These include electricity harvesting, coherent EM radiation, thermal management, precision sensing, geometry-encoded computation, and at sufficient field densities, measurable spacetime effects. They are not separate mechanisms bolted on. They are seven simultaneous consequences of the same vacuum coupling architecture.",
  },
  {
    question: "What is a Menger sponge and why use it?",
    answer:
      "A Menger sponge is a well-known mathematical fractal constructed by recursively removing material from a solid cube. Each recursion level dramatically increases surface area while maintaining self-similar geometry across multiple scales. This creates a hierarchy of cavity sizes that couple to vacuum fluctuations across a broad frequency spectrum. The geometry is the engine.",
  },
  {
    question: "How is this different from the EmDrive?",
    answer:
      "The EmDrive claimed thrust from a sealed microwave cavity with no clear physical mechanism. Regulus operates on well-established Casimir physics, experimentally verified since 1997. The force between conducting surfaces is not controversial. The innovation is in the engineering architecture that converts a symmetric phenomenon into a net directional output.",
  },
  {
    question: "What does endothermic propulsion mean?",
    answer:
      "In certain Regulus architectures, thermal energy in the crystal lattice is converted directly into directed mechanical motion. The chip temperature decreases during operation. Thermal energy becomes kinetic energy. This is thermodynamically consistent and practically revolutionary: waste heat becomes fuel.",
  },
  {
    question: "How do you validate before building hardware?",
    answer:
      "VoidSim is a comprehensive physics simulation platform that runs dozens of independent modules against every chip design. It predicts all known systematic error sources and compares their magnitude against predicted outputs before any test hardware is built. The philosophy: if you cannot predict the artifacts, you cannot trust the signal.",
  },
  {
    question: "What is a Chimera chip?",
    answer:
      "A Chimera chip combines different fractal geometries and materials within a single die, with each zone optimized for a specific function in the output chain. The fractal geometry handles frequency multiplication. The material handles vacuum coupling. These are independent design axes. Mixing them deliberately creates capabilities no single geometry or material achieves alone.",
  },
  {
    question: "What is the current development status?",
    answer:
      "Regulus I is fabrication-ready with all seven outputs validated in simulation. Regulus II is in active development with next-generation materials and geometry. Regulus III remains restricted due to operating parameters approaching extreme physical regimes. VoidSim validates all three architectures across all output channels.",
  },
  {
    question: "What is the efficiency argument?",
    answer:
      "The input is electrical power. The output is mechanical momentum. The source of that momentum is the quantum vacuum itself, not a consumable. You are not converting fuel into thrust. You are using electrical energy to extract work from a reservoir that is everywhere and does not deplete. No chemical or ion propulsion system can make this argument.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-3xl">
      {faqData.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="border-b border-regulus-copper/15"
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex w-full items-center justify-between py-5 text-left font-share-tech text-sm text-regulus-text transition-colors hover:text-regulus-gold"
          >
            <span className="pr-4">{item.question}</span>
            <ChevronDown
              className={`h-4 w-4 flex-shrink-0 text-regulus-copper transition-transform duration-300 ${
                openIndex === i ? "rotate-180 text-regulus-gold" : ""
              }`}
            />
          </button>
          <AnimatePresence>
            {openIndex === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="pb-5 font-share-tech text-sm leading-relaxed text-regulus-text-dim">
                  {item.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
};

export default FAQSection;
