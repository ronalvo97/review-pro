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
    question: "Why seven outputs from one chip?",
    answer:
      "The same LC reactive field that generates thrust also produces six other outputs naturally. DCE harvests real photons from virtual ones (electricity). Cavity resonance emits coherent EM radiation. Phononic thermal diodes enable endothermic cooling. The Casimir d^-4 sensitivity creates a vacuum gradient sensor. The fractal geometry encodes computation via resonance (matter computing). And at sufficient field densities, the local metric tensor is perturbed measurably. These are not separate mechanisms bolted on - they are seven consequences of the same vacuum coupling physics. The chip does not choose one output. It produces all seven simultaneously.",
  },
  {
    question: "What is a Menger sponge and why use it?",
    answer:
      "A Menger sponge is a fractal constructed by recursively removing the center cube and face-center cubes from a solid cube, then repeating on each remaining sub-cube. Each recursion level multiplies the active surface area by (20/9)x while maintaining self-similar geometry. This fractal subdivision creates a hierarchy of cavity sizes - from microns down to nanometers - each resonating at different frequencies. The result is broadband coupling to quantum vacuum fluctuations across a wide frequency spectrum.",
  },
  {
    question: "How is this different from the EmDrive?",
    answer:
      "The EmDrive claimed thrust from a sealed microwave cavity with no clear physical mechanism. Regulus operates on well-established Casimir physics (experimentally verified since 1997). The force between conducting plates is not controversial - the innovation is using fractal geometry and gradient refractive index to create a net directional force from an otherwise symmetric phenomenon. Every parameter in VoidSim traces back to peer-reviewed equations, not empirical curve-fitting.",
  },
  {
    question: "What does endothermic propulsion mean?",
    answer:
      "In Regulus II, phonon-photon coupling converts thermal vibrations (heat) in the crystal lattice directly into directed mechanical motion. The chip literally gets colder as it accelerates - thermal energy becomes kinetic energy. This is thermodynamically consistent (entropy increases in the total system) but practically revolutionary: waste heat becomes fuel.",
  },
  {
    question: "How do you validate before building hardware?",
    answer:
      "VoidSim runs 39 independent physics modules against every chip design. 272 tests pass with zero failures. The fleet of 12 GDS chip variants averages 2.3 module failures per chip - down from 9.3 before the physics pipeline overhaul. 6 of 12 chips exceed Q > 1000 (the vacuum coupling threshold). A dedicated measurement artifacts module (mod_34) predicts all 7 known systematic error sources (thermal expansion, outgassing, radiometric forces, EM coupling, electrostatic attraction, seismic, magnetic Lorentz) and compares their magnitude against predicted thrust before any test stand is built.",
  },
  {
    question: "What is a Chimera chip?",
    answer:
      "Different zones of a single die can use different fractal geometries and different materials - each zone optimized for a specific step in the thrust chain. A Menger sponge center for EM frequency multiplication surrounded by a gyroid ring for acoustic phonon cooling. Or Apollonian circles packed inside Menger voids for 7 effective recursion levels without a 7-deep metal stack. The fractal geometry is the frequency multiplier. The material is the vacuum coupling transducer. These are independent axes. Mixing them deliberately creates capabilities no single geometry or material can achieve alone.",
  },
  {
    question: "What is the current development status?",
    answer:
      "Regulus I (180nm BCD silicon, codename DARK-STAR) is fabrication-ready with all seven outputs validated in VoidSim (82,000+ LOC, 272 tests, 39 modules, 9 generators, zero mock data). Regulus II (14nm NIL on Si3N4, codename DARK-TIDE) is in active development. Regulus III (5nm ALD on LiNbO3, codename STAR-BREAKER) remains restricted due to operating parameters approaching the Schwinger limit. VoidSim validates all three architectures across all output channels.",
  },
  {
    question: "What is the efficiency argument?",
    answer:
      "The input is electrical power. The output is mechanical momentum. The source of that momentum is the quantum vacuum itself - not a consumable. You are not converting fuel into thrust. You are using electrical energy to unlock thrust from a reservoir that is infinite, everywhere, and free. Ion drives convert xenon into exhaust. Regulus converts geometry into resonance and extracts work from the vacuum. The input shrinks. The source never depletes. This is an efficiency argument no chemical or ion propulsion system can ever make.",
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
