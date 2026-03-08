import HeroSection from "@/components/voidsim/HeroSection";
import StickyNav from "@/components/voidsim/StickyNav";
import AnimatedSection from "@/components/voidsim/AnimatedSection";
import SectionHeading from "@/components/voidsim/SectionHeading";
import ImageCard from "@/components/voidsim/ImageCard";
import ModuleHighlight from "@/components/voidsim/ModuleHighlight";
import StatCard from "@/components/voidsim/StatCard";
import { Link } from "react-router-dom";

const PHYSICS_MODULES = [
  "Q-Factor Analysis validates that the resonator quality factor exceeds 1000, the minimum threshold for sustained vacuum thrust generation — achieved through precise LC matching between the fractal geometry capacitance and the interconnect trace inductance",
  "Thrust Proxy Integration calculates the time-integrated force vector from SPICE transient simulation data, converting mechanical displacement into actual thrust measurements in micro-Newtons with picometer precision",
  "Thermal Gradient Mapping implements the phononic crystal heat flow equations to verify endothermic operation, where the chip actually cools down during thrust generation by converting thermal energy into directional kinetic energy",
  "H-Tree Phase Coherence verifies femtosecond-level synchronization across all 256 fractal tiles using the calculated signal propagation delay through the H-tree clock distribution network",
  "MEMS Stress Analysis applies finite element methods to predict mechanical failure points under the extreme electrostatic forces generated within 100nm gaps at 100V drive voltages",
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background pt-12">
      <HeroSection />
      <StickyNav />

      <main className="mx-auto max-w-5xl px-5 py-16 md:py-24">
        {/* Key Stats */}
        <div className="mb-20 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          <StatCard value="79.9 µN" label="Peak Thrust" delay={0} />
          <StatCard value="Q > 10k" label="Quality Factor" delay={0.1} />
          <StatCard value="256" label="Fractal Tiles" delay={0.2} />
          <StatCard value="180nm" label="BCD Process" delay={0.3} />
        </div>

        {/* Architecture */}
        <AnimatedSection id="architecture">
          <SectionHeading>Regulus Chip Architecture</SectionHeading>
          <p className="mb-6 text-foreground/85 leading-relaxed">
            The Regulus project represents a paradigm shift in semiconductor design, focusing on propellantless
            propulsion through quantum vacuum engineering. At the heart of this revolutionary approach lies a
            carefully engineered fractal geometry that transforms traditional GDSII layouts into functional
            thrust-generating devices. The chip architecture employs a gradient Menger sponge pattern, where the
            fractal depth varies across the die from dense configurations at the center to sparser arrangements at
            the edges.
          </p>
          <ImageCard
            src="/placeholder.svg"
            alt="KLayout full chip view"
            caption="Complete die layout showing the hierarchical fractal structure"
          />
          <p className="mb-6 text-foreground/85 leading-relaxed">
            The fabrication process targets 180nm BCD technology, specifically chosen for its high-voltage handling
            capabilities essential for achieving the required 24.5kV reactive fields within the resonant cavities.
            The layout reveals multiple functional layers including the substrate foundation, MEMS actuator combs,
            metal interconnects forming precision inductors, and the critical top metal layer where the fractal
            capacitor array resides. The H-tree clock distribution network ensures femtosecond-level synchronization
            across all 256 fractal tiles.
          </p>
          <ImageCard
            src="/placeholder.svg"
            alt="KLayout intermediate zoom"
            caption="Mid-level view revealing the repeating fractal tile structure"
          />
          <p className="mb-6 text-foreground/85 leading-relaxed">
            Zooming into the intermediate scale reveals the beautiful self-similarity of the fractal design. Each
            16×16 array of tiles exhibits the same geometric pattern at different scales, embodying the principle
            that geometry holds information independent of absolute size. Guard rings around sensitive analog blocks
            isolate them from digital switching noise, critical for maintaining the quality factor above the 1000
            threshold required for vacuum thrust generation.
          </p>
          <ImageCard
            src="/placeholder.svg"
            alt="KLayout super zoom fractal detail"
            caption="Deep zoom exposing the atomic-scale precision of fractal features"
          />
          <p className="text-foreground/85 leading-relaxed">
            At maximum magnification, the true genius of the design emerges. Individual polygon edges define
            cavities with gaps approaching the 100-nanometer regime, where quantum effects dominate classical
            electrodynamics. The recursive subdivision continues down four levels, creating a hierarchy of resonant
            frequencies from the base 10GHz drive up to terahertz harmonics in the smallest features.
          </p>
        </AnimatedSection>

        {/* Interface */}
        <AnimatedSection id="interface">
          <SectionHeading>VoidSim Application Interface</SectionHeading>
          <p className="mb-6 text-foreground/85 leading-relaxed">
            VoidSim represents a fundamental rethinking of what an EDA tool should be. Traditional circuit designers
            see polygons on a layout and nodes in a netlist. VoidSim sees cavities, resonances, and thrust vectors.
            The software integrates the KLayout GDSII parser with custom physics kernels that translate
            geometric features directly into Casimir force calculations. The center viewport displays chip geometry
            in both 2D polygon representation and fully interactive 3D extrusion, while the right panel streams
            real-time telemetry across eight independent graphs.
          </p>
          <ImageCard
            src="/placeholder.svg"
            alt="VoidSim application start screen"
            caption="Application ready state before GDS file load"
          />
          <p className="text-foreground/85 leading-relaxed">
            The initial state shows the modular architecture with all 33 physics validation modules available for
            selection. Each module represents an independent physics domain from basic Q-factor resonance analysis
            to exotic phenomena like Zitterbewegung coupling and squeezed vacuum states. The compile physics button
            pulses with a distinctive breathing gradient animation, indicating the system is alive and prepared
            for simulation.
          </p>
        </AnimatedSection>

        {/* Loading Geometry */}
        <AnimatedSection id="geometry">
          <SectionHeading>Loading Real Chip Geometry</SectionHeading>
          <p className="mb-6 text-foreground/85 leading-relaxed">
            When a GDSII file is loaded into VoidSim, the transformation from static layout to dynamic physics
            simulation begins. The parser executes a comprehensive scan of all layers, extracting critical geometric
            properties including total surface area, spatial distribution of polygon density, characteristic gap
            sizes, and the effective Hausdorff dimension that quantifies the fractal complexity.
          </p>
          <ImageCard
            src="/placeholder.svg"
            alt="GDS loaded - initial parsing"
            caption="File successfully parsed — extracting geometry properties"
          />
          <p className="mb-6 text-foreground/85 leading-relaxed">
            With geometry successfully parsed, the 3D holodeck visualization activates. The layer explosion slider
            allows engineers to vertically separate metal layers, revealing the internal structure from substrate
            through all five metal levels. The Three.js rendering engine operates at 60fps, providing smooth
            camera orbiting and zoom extending from die-level overview down to individual polygon inspection.
          </p>
          <ImageCard
            src="/placeholder.svg"
            alt="GDS loaded - 3D visualization"
            caption="Three-dimensional holodeck rendering of chip layers"
          />
          <p className="mb-6 text-foreground/85 leading-relaxed">
            The physics calculator computes fundamental operating characteristics. Casimir force scales with surface
            area and inversely with the fourth power of gap distance, making sub-100nm features absolutely critical
            for thrust generation. The Q-factor emerges from the ratio of energy stored to energy dissipated per
            cycle, with vacuum operation enabling values exceeding 10,000.
          </p>
          <ImageCard
            src="/placeholder.svg"
            alt="GDS loaded - physics calculations"
            caption="Real-time physics calculations streaming to console"
          />
          <ImageCard
            src="/placeholder.svg"
            alt="GDS loaded - SPICE netlist"
            caption="Complete electromechanical analog circuit extracted"
          />
        </AnimatedSection>

        {/* Validation */}
        <AnimatedSection id="validation">
          <SectionHeading>Physics Validation Modules</SectionHeading>
          <p className="mb-6 text-foreground/85 leading-relaxed">
            The true power of VoidSim lies in its comprehensive validation framework. Unlike traditional EDA tools
            that check for electrical rule violations or timing constraints, VoidSim validates physical plausibility
            across 33 independent domains. Each module implements peer-reviewed physics equations without any
            hardcoded constants. If the geometry doesn't support a particular physical effect, the module reports an
            honest failure rather than generating fake passing results.
          </p>
          <ModuleHighlight title="Core Physics Modules" items={PHYSICS_MODULES} />
          <ImageCard
            src="/placeholder.svg"
            alt="Telemetry graph selector"
            caption="Dynamic telemetry visualization with eight real-time graphs"
          />
          <p className="mb-6 text-foreground/85 leading-relaxed">
            The telemetry panel provides mission-critical visibility into simulation state through eight specialized
            graphs — thrust vs. time, frequency spectrum, noise floor, power efficiency, spatial thrust distribution,
            phase coherence matrix, thermal evolution, and mission profile for cumulative delta-V calculation.
          </p>
          <ImageCard
            src="/placeholder.svg"
            alt="Complete GDS analysis output"
            caption="Comprehensive physics validation results with SPICE output correlation"
          />
          <p className="text-foreground/85 leading-relaxed">
            The final analysis brings together geometry extraction, physics calculation, SPICE simulation, and
            validation results. Critical metrics like peak thrust of 79.9 µN and efficiency of 3 pN/W emerge
            directly from transient analysis. The Inject Reality feature adds stochastic parasitics representing
            real-world manufacturing variations, ensuring results reflect the probabilistic nature of fabrication.
          </p>
        </AnimatedSection>

        {/* SPICE */}
        <AnimatedSection id="spice">
          <SectionHeading>Sample SPICE Data Analysis</SectionHeading>
          <p className="text-foreground/85 leading-relaxed">
            The SPICE netlist generated by VoidSim translates mechanical physics into an electrical analog circuit.
            Current corresponds to force, inductance represents mass, resistance models damping, and capacitance
            encodes compliance. The example netlist demonstrates reality injection with randomly sampled parasitic
            elements — trace resistance of 0.122Ω, substrate capacitance of 352fF, mechanical mass as 839pH of
            inductance. This circuit topology captures complete electromechanical dynamics including all parasitic
            energy loss mechanisms that real hardware exhibits.
          </p>
        </AnimatedSection>

        {/* Demo */}
        <AnimatedSection id="demo">
          <SectionHeading>Full VoidSim Demonstration</SectionHeading>
          <p className="mb-8 text-foreground/85 leading-relaxed">
            Watch the complete workflow from application launch through GDS loading, 3D visualization, physics
            compilation, and real-time telemetry analysis. This is thrust-aware EDA in action — geometry becomes
            physics, layout becomes thrust vector, and polygons become propulsion.
          </p>
          <div className="surface-card glow-shadow overflow-hidden rounded-2xl border-2 border-primary/30 p-6">
            <div className="flex aspect-video items-center justify-center rounded-xl bg-muted">
              <p className="text-sm text-muted-foreground">
                Video: VoidSim — Thrust-Aware EDA Workflow
              </p>
            </div>
            <p className="mt-5 text-center text-sm font-medium italic text-primary">
              Complete demonstration of VoidSim thrust-aware EDA workflow
            </p>
          </div>
        </AnimatedSection>
      </main>

      {/* Footer — gold thread */}
      <footer className="border-t border-regulus-gold/10 py-14 text-center">
        <Link
          to="/regulus"
          className="mb-3 inline-block font-orbitron text-[0.6rem] tracking-[0.25em] text-regulus-gold/60 transition-colors hover:text-regulus-gold"
        >
          KUNSTRIKE VOID
        </Link>
        <p className="text-xs text-muted-foreground">
          Thrust-Aware EDA · Geometry Is the Engine · 2026
        </p>
      </footer>
    </div>
  );
};

export default Index;
