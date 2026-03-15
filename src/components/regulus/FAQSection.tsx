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
      "The Casimir effect is a measurable quantum phenomenon where two conducting plates in a vacuum experience an attractive force due to the restriction of quantum vacuum fluctuations between them. The force scales inversely with the fourth power of gap distance - at 100nm gaps, the pressure reaches ~1 Pascal. By creating a spatial gradient in this force using fractal geometry (denser fractals at the center, sparser at the edges), a net directional force emerges without expelling any propellant mass.",
  },
  {
    question: "Why three outputs from one chip?",
    answer:
      "The same LC reactive field that generates thrust also does two other things naturally. First, the oscillating boundary conditions of the fractal cavity satisfy the criteria for the dynamical Casimir effect (DCE), which converts virtual photons into real ones - harvestable as DC power. Second, the cavity resonance emits coherent electromagnetic radiation at its natural frequency (THz for Regulus I, GHz steerable for Regulus II). Thrust, electricity, and EM radiation are not separate mechanisms bolted on - they are three consequences of the same vacuum coupling physics. The chip does not choose one output. It produces all three simultaneously.",
  },
  {
    question: "What is a Menger sponge and why use it?",
    answer:
      "A Menger sponge is a fractal constructed by recursively removing the center cube and face-center cubes from a solid cube, then repeating on each remaining sub-cube. Each recursion level multiplies the active surface area by 4x while maintaining self-similar geometry. This fractal subdivision creates a hierarchy of cavity sizes - from microns down to nanometers - each resonating at different frequencies. The result is broadband coupling to quantum vacuum fluctuations across a wide frequency spectrum.",
  },
  {
    question: "How is this different from the EmDrive?",
    answer:
      "The EmDrive claimed thrust from a sealed microwave cavity with no clear physical mechanism. Regulus operates on well-established Casimir physics (experimentally verified since 1997). The force between conducting plates is not controversial - the innovation is using fractal geometry and gradient refractive index to create a net directional force from an otherwise symmetric phenomenon. Every parameter in VoidSim traces back to peer-reviewed equations, not empirical curve-fitting.",
  },
  {
    question: "What does 'endothermic' propulsion mean?",
    answer:
      "In Regulus II, phonon-photon coupling converts thermal vibrations (heat) in the crystal lattice directly into directed mechanical motion. The chip literally gets colder as it accelerates - thermal energy becomes kinetic energy. This is thermodynamically consistent (entropy increases in the total system) but practically revolutionary: waste heat becomes fuel.",
  },
  {
    question: "What is the current development status?",
    answer:
      "Regulus I (180nm BCD silicon) is fabrication-ready with all three outputs validated in VoidSim (58,700+ LOC, 172 tests, 35 modules, zero mock data). Regulus II (14nm NIL on Si3N4) is in active development. Regulus III (5nm ALD on LiNbO3) remains restricted due to operating parameters approaching the Schwinger limit. VoidSim validates all three architectures across all output channels.",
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
