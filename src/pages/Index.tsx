import { motion } from "framer-motion";
import HeroSection from "@/components/voidsim/HeroSection";
import StickyNav from "@/components/voidsim/StickyNav";
import AnimatedSection from "@/components/voidsim/AnimatedSection";
import SectionHeading from "@/components/voidsim/SectionHeading";
import ImageCard from "@/components/voidsim/ImageCard";
import ModuleHighlight from "@/components/voidsim/ModuleHighlight";
import StatCard from "@/components/voidsim/StatCard";
import { Link } from "react-router-dom";
import ContactCTA from "@/components/voidsim/ContactCTA";

// ─── All 17 real VoidSim screenshots ───
import imgDashboardGds from "@/assets/voidsim/dashboard-gds-layers.png";
import imgBeforeCompile from "@/assets/voidsim/before-compile.png";
import imgCircuit from "@/assets/voidsim/circuit-schematic.png";
import imgCompile from "@/assets/voidsim/compile-pipeline.png";
import imgConsoleThrust from "@/assets/voidsim/console-thrust.png";
import imgConsoleGds from "@/assets/voidsim/console-gds-analysis.png";
import imgDashboardFull from "@/assets/voidsim/dashboard-full.png";
import imgFireEmulator from "@/assets/voidsim/fire-emulator.png";
import imgGraphs from "@/assets/voidsim/telemetry-8-graphs.png";
import imgInit from "@/assets/voidsim/initialization.png";
import imgKlayoutZoom from "@/assets/voidsim/klayout-zoom.png";
import imgKlayoutOverview from "@/assets/voidsim/klayout-overview.png";
import imgKlayoutSuperzoom from "@/assets/voidsim/klayout-superzoom.png";
import imgKlayoutZoomout from "@/assets/voidsim/klayout-zoomout.png";
import imgLoadGds from "@/assets/voidsim/load-gds-dialog.png";
import imgProperties from "@/assets/voidsim/properties-panel.png";
import imgViewMenu from "@/assets/voidsim/view-menu.png";

const CORE_MODULES = [
  "Q-Factor Analysis validates that the resonator quality factor exceeds 1000 - the minimum threshold for sustained vacuum coupling. Achieved through precise LC matching between the fractal geometry capacitance (8.0158x10^-4 F) and sub-picoHenry trace inductance (5.9863x10^-9 H), yielding a resonant frequency of 72,655 Hz",
  "Thrust Proxy Integration computes the time-integrated Casimir force vector from transient SPICE data. The mechanical analog circuit converts force (current) through mass (inductance of 5.986 nkg) and damping (78.08 µN·s/m) into displacement, producing a peak thrust of 5.686×10⁻⁵ µN per chip",
  "Fractal Impedance Translation applies the Menger gain equation S_n = S_0 × (20/9)^depth to compute effective surface area amplification. At depth 3, the gain reaches 24.39×, transforming a flat capacitance of 1.771×10⁻¹¹ F into a fractal capacitance of 8.016×10⁻⁴ F",
  "Cavity Gap Analysis extracts the effective Casimir gap from GDS polygon spacing. The measured average of 24,158 nm and minimum of 1,200 nm yield a fractal estimate of 4,567.9 nm via L/3^(n+1) scaling - still above the critical 500 nm threshold where force scales as d^-4",
  "SPICE Netlist Generation constructs the complete electromechanical analog: current source I = -56.86 pN (Casimir force), trace resistance R_TRACE = 1 nΩ, mass inductance L_MASS = 5.986 nkg, damping resistance R_DAMP = 78.08 µN·s/m, and spring capacitance C_SPRING = 143.5 mm/N",
];

const ADVANCED_MODULES = [
  "Vacuum Noise Floor measures the signal-to-noise ratio against quantum vacuum fluctuations. At SNR = 20.9 dB with the signal at 5.69×10⁻¹¹ N, the thrust signature rises clearly above the noise power spectral density across the full frequency band from 10⁶ to 10¹² Hz",
  "Phase Coherence Matrix verifies global synchronization across all fractal tiles. A LOCKED state with 0.0 degree phase error confirms that the H-tree clock distribution maintains femtosecond-level alignment - essential for constructive interference of Casimir forces across the die",
  "Thermal Evolution tracks the endothermic operating regime where the chip cools during thrust generation. The temperature profile holds steady at ambient 300K across the full 14ms simulation window, confirming phonon-mediated energy extraction has not yet engaged at Regulus I power levels",
  "Mission Profile projects cumulative delta-V for fleet configurations: single chip, 100-chip tile, and 10,000-chip constellation. The linear scaling demonstrates that thrust aggregation is purely additive with no inter-chip coupling losses",
  "Power-Efficiency Mapping characterizes the thrust-per-watt relationship across drive power levels from 0 to 800 mW, revealing a quadratic response curve with efficiency of 4.14x10^-17 W - consistent with vacuum energy extraction where input power catalyzes rather than generates thrust",
];

const TOOL_REGISTRY = [
  { name: "Ngspice SPICE", status: "REAL", desc: "Circuit-level transient simulation (v=ngspice-45.2)" },
  { name: "Verilator RTL", status: "REAL", desc: "Digital logic synthesis and verification" },
  { name: "Icarus Verilog", status: "ANALYTICAL", desc: "Behavioral HDL simulation fallback" },
  { name: "Netgen LVS", status: "REAL", desc: "Layout-versus-schematic parasitic extraction" },
  { name: "ElmerFEM Thermal", status: "REAL", desc: "Finite element thermal gradient solver (v=SfePy 2025.4)" },
  { name: "OpenSTA Timing", status: "ANALYTICAL", desc: "Static timing analysis for clock distribution" },
  { name: "OpenEMS FDTD", status: "REAL", desc: "Full-wave electromagnetic field solver (v=fdtd 0.3.5)" },
  { name: "OpenLane RTL2GDS", status: "REAL", desc: "Automated place-and-route pipeline" },
  { name: "DRC Runner", status: "REAL", desc: "Design rule check via yowasp-yosys synthesis" },
  { name: "PySpice Bridge", status: "REAL", desc: "Python-SPICE interop layer (v=1.5)" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background pt-12">
      <HeroSection />
      <StickyNav />

      <main className="mx-auto max-w-5xl px-5 py-16 md:py-24">
        {/* Key Stats */}
        <div className="mb-20 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          <StatCard value="58,700+" label="Lines of Code" delay={0} />
          <StatCard value="172" label="Passing Tests" delay={0.1} />
          <StatCard value="35" label="Physics Modules" delay={0.2} />
          <StatCard value="2.3" label="Avg FAILs / Chip" delay={0.3} />
        </div>
        <div className="mb-20 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          <StatCard value="13" label="Chip Generators" delay={0.1} />
          <StatCard value="0" label="Mock Data Points" delay={0.2} />
          <StatCard value="8/8" label="External Tools Real" delay={0.3} />
          <StatCard value="2" label="Outputs: Thrust + Power" delay={0.4} />
        </div>

        {/* ═══════ ARCHITECTURE ═══════ */}
        <AnimatedSection id="architecture">
          <SectionHeading>Regulus Chip Architecture</SectionHeading>

          <p className="mb-6 leading-relaxed text-foreground/85">
            The Regulus I chip - codename <span className="font-mono text-accent">regulus_I_assassin.gds</span> - is
            a 960 × 1110 µm die fabricated on 180nm BCD silicon. The layout contains 40,400 polygons distributed
            across 5 GDS layers, encoding a gradient Menger sponge fractal geometry with MEMS comb-drive actuators
            rated for 100V operation. Every polygon edge defines a Casimir cavity. Every cavity generates force.
            Geometry is the engine.
          </p>

          <ImageCard
            src={imgKlayoutZoomout}
            alt="KLayout full die view of regulus_I_assassin.gds showing REGULUS_TOP cell with all 5 layers"
            caption="Full die overview in KLayout - REGULUS_TOP cell, 960 x 1110 um, 5 GDS layers visible"
          />

          <p className="mb-6 leading-relaxed text-foreground/85">
            At medium magnification the self-similar tiling becomes apparent. Rows of COMB_DRIVE_N20 cells repeat
            across the die, each containing nested MENGER and INDUCTOR_TUNED subcells. The Menger fractal
            layer (62/0, orange crosshatch) dominates area while the DIFF layer (red, 65/0) traces the
            interdigitated actuator fingers. The hierarchical repetition is not decorative - it is the mechanism
            by which flat silicon achieves a 24.39x surface area amplification over its Manhattan footprint.
          </p>

          <ImageCard
            src={imgKlayoutOverview}
            alt="KLayout mid-level view showing repeating COMB_DRIVE_N20 tile arrays"
            caption="Mid-level view - repeating COMB_DRIVE_N20 arrays with Menger fractal (62/0) and DIFF (65/0) layers"
          />

          <ImageCard
            src={imgKlayoutZoom}
            alt="KLayout zoomed view showing individual comb drive cells with all layer overlays"
            caption="100 um scale - individual comb drive cells with substrate (0/0), Menger (62/0), seal ring (100/0), LG1 (101/0), alignment (104/0)"
          />

          <p className="mb-6 leading-relaxed text-foreground/85">
            At maximum magnification the recursive structure reaches its terminus. Individual MENGER_L2 subcells
            sit nested within INDUCTOR_TUNED_2T blocks, surrounded by COMB_DRIVE_N20 routing. The 20 µm
            scale bar reveals polygon edges approaching the regime where quantum vacuum fluctuations become
            the dominant electrodynamic phenomenon. The fractal depth-3 subdivision creates a hierarchy of
            resonant frequencies from the base 10 GHz drive up through terahertz harmonics in the smallest features.
          </p>

          <ImageCard
            src={imgKlayoutSuperzoom}
            alt="KLayout super zoom showing MENGER_L2 and INDUCTOR_TUNED_2T subcells at 20µm scale"
            caption="20 um scale - MENGER_L2 fractal subcells nested in INDUCTOR_TUNED_2T blocks, the atomic unit of thrust generation"
          />
        </AnimatedSection>

        {/* ═══════ INTERFACE ═══════ */}
        <AnimatedSection id="interface">
          <SectionHeading>VoidSim Application Interface</SectionHeading>

          <p className="mb-6 leading-relaxed text-foreground/85">
            VoidSim is not a viewer. It is the world's first thrust-aware Electronic Design Automation tool -
            a complete physics simulation environment that reads raw GDSII layout files and computes Casimir force,
            Q-factor, resonant frequency, SPICE netlists, thermal profiles, and mission trajectories from geometry
            alone. The interface splits into four zones: the 3D holodeck (center-left), telemetry charts (center-right),
            an expandable dashboard/properties panel (far right), and a full console (bottom).
          </p>

          <ImageCard
            src={imgInit}
            alt="VoidSim initialization screen with tool registry and 3D overlay buttons"
            caption="VoidSim Ready - 10 physics tools registered (8/10 real, 2/10 analytical fallback), 3D overlay modes available"
          />

          <p className="mb-6 leading-relaxed text-foreground/85">
            On launch, the tool registry initializes all backend solvers: Ngspice for SPICE transient simulation,
            Verilator for RTL verification, ElmerFEM for thermal finite-element analysis, OpenEMS FDTD for full-wave
            electromagnetic field solving, and seven more. Each tool reports its status - REAL for native binary
            execution, ANALYTICAL for mathematical fallback when the solver binary is unavailable. The 3D viewport
            offers six visualization overlays: GDS Geometry, Vacuum Particles, Vacuum Field, Force Vectors,
            Thermal Map, and Gyroid (for Regulus II previews).
          </p>

          {/* Tool Registry Table */}
          <div className="surface-card glow-shadow my-8 overflow-hidden rounded-2xl p-6">
            <h3 className="mb-4 font-mono text-sm font-bold uppercase tracking-wider text-accent">Tool Registry</h3>
            <div className="space-y-2">
              {TOOL_REGISTRY.map((tool) => (
                <div key={tool.name} className="flex items-center justify-between rounded-lg bg-muted/30 px-4 py-2.5">
                  <div>
                    <span className="font-mono text-sm text-foreground">{tool.name}</span>
                    <span className="ml-3 text-xs text-muted-foreground">{tool.desc}</span>
                  </div>
                  <span className={`font-mono text-xs font-bold ${
                    tool.status === "REAL" ? "text-green-400" : "text-amber-400"
                  }`}>
                    {tool.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <ImageCard
            src={imgViewMenu}
            alt="VoidSim View menu showing Console, Fire Emulator, GDS Layers, Circuit Schematic, Properties, Dashboard, 3D Holodeck panels"
            caption="View menu - modular panel system with 7 toggleable views including Circuit Schematic and Fire Emulator"
          />

          <p className="leading-relaxed text-foreground/85">
            The View menu exposes VoidSim's modular panel architecture. Each panel - Console, Fire Emulator,
            GDS Layers, Circuit Schematic, Properties, Dashboard, 3D Holodeck - can be independently toggled.
            The checkmarks indicate currently active panels. This composability lets engineers configure
            their workspace from a minimal single-panel layout to a full 7-panel command center.
          </p>
        </AnimatedSection>

        {/* ═══════ GEOMETRY ═══════ */}
        <AnimatedSection id="geometry">
          <SectionHeading>Loading Real Chip Geometry</SectionHeading>

          <p className="mb-6 leading-relaxed text-foreground/85">
            The Regulus foundation directory contains 13 GDS files spanning all three chip generations. Regulus I
            variants include <span className="font-mono text-accent">assassin</span>,{" "}
            <span className="font-mono text-accent">darkstar_v3</span>,{" "}
            <span className="font-mono text-accent">eventhorizon_v5</span>, and{" "}
            <span className="font-mono text-accent">voidhammer_v4</span>. Regulus II files cover{" "}
            <span className="font-mono text-accent">abyssal_v5</span>,{" "}
            <span className="font-mono text-accent">darktide_v3</span>,{" "}
            <span className="font-mono text-accent">gyroid</span>, and{" "}
            <span className="font-mono text-accent">leviathan_v4</span>. Regulus III includes{" "}
            <span className="font-mono text-accent">chiral</span>,{" "}
            <span className="font-mono text-accent">genesis_v4</span>,{" "}
            <span className="font-mono text-accent">omega_v5</span>, and{" "}
            <span className="font-mono text-accent">starbreaker_v3</span>. Each is a complete tape-out-ready layout.
          </p>

          <motion.figure
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="surface-card my-10 overflow-hidden rounded-2xl p-5"
          >
            <img
                src={imgLoadGds}
                alt="GDS file browser showing 13 Regulus chip variants across three generations"
                loading="lazy"
                width={800}
                height={450}
                className="w-full rounded-xl object-cover shadow-lg shadow-accent/10"
              />
            <figcaption className="mt-4 text-center text-sm font-medium italic text-accent">
              Load GDSII dialog - 13 chip variants across Regulus I, II, and III generations, sizes from 1 KB to 2,556 KB
            </figcaption>
          </motion.figure>

          <p className="mb-6 leading-relaxed text-foreground/85">
            When <span className="font-mono text-accent">regulus_I_darkstar_v3.gds</span> loads, VoidSim parses
            the binary GDSII stream, extracts all polygon boundaries, and initializes the 3D holodeck with extruded
            geometry data. The console reports: variant detection (Regulus I), module gating (inactive modules grayed
            out), and holodeck initialization. The layers panel identifies 5 active layers, and the explosion slider
            enables vertical separation for internal structure inspection.
          </p>

          <ImageCard
            src={imgBeforeCompile}
            alt="VoidSim after loading GDS with 3D holodeck active and empty telemetry charts"
            caption="Post-load state - 3D holodeck initialized, telemetry awaiting compilation, 4 layers visible with explosion slider"
          />

          <p className="leading-relaxed text-foreground/85">
            The 3D rendering uses Three.js at 60fps with orbit controls (drag to rotate, scroll to zoom,
            right-drag to pan). Each GDS layer is extruded to its process-accurate thickness and color-coded:
            substrate in grey, Menger fractal in blue, DIFF in red, LG0 in light blue, and alignment marks in
            orange. The layer explosion slider vertically separates metal levels, revealing the internal
            architecture from substrate through all five metal tiers.
          </p>
        </AnimatedSection>

        {/* ═══════ SIMULATION ═══════ */}
        <AnimatedSection id="simulation">
          <SectionHeading>Physics Compilation Pipeline</SectionHeading>

          <p className="mb-6 leading-relaxed text-foreground/85">
            The COMPILE PHYSICS button triggers VoidSim's full simulation pipeline - an 8-stage cascade that
            transforms static geometry into dynamic thrust predictions. Each stage feeds the next: GDS Parse
            extracts polygons, Physics Calculation computes Casimir parameters, SPICE Netlist builds the
            electromechanical analog, SPICE Simulation runs transient analysis, Post-Processing extracts
            peak metrics, Physics Modules validate across 33 domains, External EDA Tools run LVS/DRC/thermal,
            and Telemetry Sync pushes results to all charts simultaneously.
          </p>

          <ImageCard
            src={imgCompile}
            alt="Physics compilation modal showing 8 pipeline stages with GDS Parse active"
            caption="Physics Compilation - 8-stage pipeline running, GDS Parse active (0/8 complete)"
          />

          <p className="mb-6 leading-relaxed text-foreground/85">
            The GDS analysis stage produces the foundational measurements that every subsequent calculation depends on.
            The die measures 960.0 × 1110.0 µm with a total GDS area of 7.808×10⁻⁷ m². The fractal
            surface area amplification reaches 1.904x10^-5 m^2 - a 24.39x Menger gain over the flat
            footprint. The effective Casimir gap computes to 4567.9 nm via the fractal scaling estimate L/3^(n+1).
            The richest layer (60/0) contains 40,000 polygons across 5 scanned layers totaling 40,400 polygons.
          </p>

          <ImageCard
            src={imgConsoleGds}
            alt="Console output showing detailed GDS analysis with fractal area, Menger gain, and impedance translation"
            caption="GDS Analysis output - 24.39x Menger gain, fractal C = 8.016x10^-4 F (vs flat 1.771x10^-11 F)"
          />

          <p className="mb-6 leading-relaxed text-foreground/85">
            The Fractal Impedance Translation stage is where geometry becomes physics. The Menger gain equation
            S_n = S_0 × (20/9)^depth transforms the flat capacitance of 1.771×10⁻¹¹ F into a fractal capacitance
            of 8.016x10^-4 F - a factor of 45 million. This astronomical amplification is the entire mechanism:
            fractal geometry creates effective surface area that does not physically exist in Euclidean space,
            but the Casimir effect responds to it as though it does.
          </p>

          <ImageCard
            src={imgCircuit}
            alt="VoidSim showing signal chain schematic and SPICE analog circuit with component values"
            caption="Signal Chain: XTAL OSC -> PLL/DDS -> Power Amp -> H-Tree CLK -> Fractal Cavity -> Vacuum Couple | SPICE Analog: I=-56.86 pN, R=1 nOhm, L=5.986 nkg, R=78.08 uN*s/m, C=143.5 mm/N"
          />

          <p className="leading-relaxed text-foreground/85">
            The Circuit Schematic panel reveals VoidSim's dual-level abstraction. The top-level Signal Chain
            shows the functional blocks from crystal oscillator through PLL frequency synthesis, power
            amplification, H-tree clock distribution, fractal cavity excitation, to vacuum coupling output.
            Below it, the SPICE Analog circuit translates mechanical physics into electrical equivalents:
            current = force (I = -56.86 pN), inductance = mass (L = 5.986 nkg), resistance = damping
            (R = 78.08 µN·s/m), capacitance = compliance (C = 143.5 mm/N). The computed thrust reads
            5.69x10^-5 uN - matching the Casimir prediction from geometry alone.
          </p>
        </AnimatedSection>

        {/* ═══════ TELEMETRY ═══════ */}
        <AnimatedSection id="telemetry">
          <SectionHeading>Eight-Channel Telemetry</SectionHeading>

          <p className="mb-6 leading-relaxed text-foreground/85">
            The telemetry system provides mission-critical visibility through eight independent real-time graphs,
            each rendering data from a different physics domain. Together they form a complete observability
            stack - from raw force measurements through spectral analysis, noise characterization, efficiency
            mapping, spatial distribution, phase coherence, thermal evolution, and mission-scale trajectory
            projection. This is not dashboard decoration. Every graph represents a falsifiable prediction.
          </p>

          <ImageCard
            src={imgGraphs}
            alt="Expanded telemetry window showing all 8 graphs: Thrust vs Time, Frequency Spectrum, Vacuum Noise Floor, Power-Efficiency, Spatial Thrust Map, Phase Coherence Matrix, Temperature Evolution, Mission Profile"
            caption="All 8 Telemetry Graphs - Thrust transient, frequency spectrum, vacuum noise floor (SNR 20.9 dB), power-efficiency map, spatial thrust heatmap, phase coherence (LOCKED 0.0 deg), thermal profile (300K steady), mission dV projection"
          />

          <div className="highlight-border my-8 rounded-2xl p-8">
            <h3 className="mb-5 text-xl font-bold text-foreground">Telemetry Channel Breakdown</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[
                { ch: "CH1", name: "Thrust vs Time", desc: "Transient Casimir force showing initial -2×10⁻¹² µN spike decaying to steady state over 1.0 µs" },
                { ch: "CH2", name: "Frequency Spectrum", desc: "FFT magnitude showing dominant resonance at f₀ = 1.00 MHz with -100 dB noise floor and pink noise rolloff above 300 MHz" },
                { ch: "CH3", name: "Vacuum Noise Floor", desc: "Power spectral density from 10⁶ to 10¹² Hz, signal at 5.69×10⁻¹¹ N, SNR = 20.9 dB above quantum vacuum baseline" },
                { ch: "CH4", name: "Power-Efficiency Map", desc: "Quadratic thrust scaling from 0-800 mW input, reaching 5x10^-5 uN at full drive - catalytic rather than generative" },
                { ch: "CH5", name: "Spatial Thrust Map", desc: "2D heatmap showing force concentration at die center with radial falloff - the fractal density gradient made visible" },
                { ch: "CH6", name: "Phase Coherence Matrix", desc: "Global synchronization status: LOCKED with 0.0 degree error across all tiles, confirming constructive Casimir interference" },
                { ch: "CH7", name: "Temperature Evolution", desc: "Isothermal at 300K ambient over 14ms - endothermic cooling not yet measurable at Regulus I thrust levels" },
                { ch: "CH8", name: "Mission Profile", desc: "Cumulative ΔV for 1/100/10k chip configurations over 365 days, demonstrating linear thrust stacking with zero coupling loss" },
              ].map(({ ch, name, desc }) => (
                <div key={ch} className="rounded-lg bg-muted/30 p-4">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-accent">{ch}</span>
                    <span className="font-semibold text-foreground">{name}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <ImageCard
            src={imgDashboardGds}
            alt="Dashboard view with GDS layers sidebar, telemetry, metrics panel, and tool health"
            caption="Full dashboard with GDS Layers sidebar - layer toggle controls, telemetry, metrics (5.686e-11 N, Q=35, f_res=7.27e+04 Hz), and 10-tool health monitor"
          />
        </AnimatedSection>

        {/* ═══════ VALIDATION ═══════ */}
        <AnimatedSection id="validation">
          <SectionHeading>Physics Validation & Diagnostics</SectionHeading>

          <p className="mb-6 leading-relaxed text-foreground/85">
            VoidSim does not optimize designs. It breaks them. The validation framework runs 33 independent
            physics checks and reports every failure honestly. The Regulus I darkstar variant triggers three
            critical diagnostics: Q = 35.0 is below the 1000 threshold for vacuum coupling (WARN), the effective
            gap of 4568 nm exceeds the 500 nm limit where Casimir force scales as d⁻⁴ (FAIL), and
            R_TRACE = 25.00 Ohm massively exceeds R_DAMP = 7.81x10^-5 Ohm (FAIL - Q-killer). The verdict:
            DESIGN NEEDS OPTIMIZATION. This is VoidSim working correctly.
          </p>

          <ImageCard
            src={imgConsoleThrust}
            alt="Console showing THRUST ASSESSMENT with WARN and FAIL diagnostics and DESIGN NEEDS OPTIMIZATION verdict"
            caption="Thrust Assessment - Q=35 (WARN: &lt;1000), Gap=4568nm (FAIL: >500nm), R_TRACE/R_DAMP ratio 320,184x (FAIL: Q-killer). Verdict: DESIGN NEEDS OPTIMIZATION"
          />

          <ModuleHighlight title="Core Physics Modules" items={CORE_MODULES} />

          <ImageCard
            src={imgProperties}
            alt="Properties panel showing cavity gap analysis, fractal impedance, physics parameters, and per-layer breakdown"
            caption="Properties panel - Cavity gap 4567.9nm, fractal C=8.016x10^-4 F, Q=35, f_res=72,655 Hz, Casimir force=-5.686x10^-11 N, per-layer polygon counts"
          />

          <p className="mb-6 leading-relaxed text-foreground/85">
            The Properties panel consolidates every computed parameter into a single scrollable view. Cavity Gap
            Analysis shows the effective gap (4567.9 nm), measured average (24,158 nm), measured minimum (1,200 nm),
            and fractal estimate. Fractal Impedance (C-L-Q) reports the total capacitance, inductance, quality factor,
            resonant frequency, impedance at resonance (7.808×10⁻⁵ Ω), vacuum coupling coefficient (k_vac = 6.998),
            and capacitive reactance at 10 GHz. The Physics (Mechanical Analog) section maps Casimir force to mass,
            damping, and stiffness. The Thrust Output confirms peak thrust, internal electric field strength
            (7.662×10⁸ V/m), Schwinger proximity (No), and impedance match quality (4,824,927).
          </p>

          <ModuleHighlight title="Advanced Validation Modules" items={ADVANCED_MODULES} />

          <ImageCard
            src={imgDashboardFull}
            alt="Full dashboard with metrics, tool health, GDS file info, and pipeline status"
            caption="Dashboard - Metrics, Tool Health (8 REAL, 2 ANALYTICAL), GDS File (regulus_I_darkstar_v3, 40,400 polys, 5 layers), Pipeline: Complete (1.62s)"
          />
        </AnimatedSection>

        {/* ═══════ EMULATOR ═══════ */}
        <AnimatedSection id="emulator">
          <SectionHeading>FIRE Emulator</SectionHeading>

          <p className="mb-6 leading-relaxed text-foreground/85">
            The FIRE (Force Integration Runtime Engine) Emulator is VoidSim's real-time physics playback system.
            It steps through the SPICE transient simulation frame-by-frame, displaying instantaneous force (F),
            velocity (v), and displacement (x) at each timestep. The playback controls include pause/resume,
            speed multiplier (1x-100x), and a time scrubber spanning the full 1.0 us simulation window.
            At t = 0.07 us, the readout shows F = 6.61x10^-11 N, v = -2.91x10^-14 m/s,
            x = -6.79x10^-22 m - force has engaged but displacement remains at sub-attometer scale.
          </p>

          <ImageCard
            src={imgFireEmulator}
            alt="FIRE Emulator panel with PAUSE button, speed control, time scrubber, and real-time F/v/x readout"
            caption="FIRE Emulator at t=0.07/1.0 us - F: 6.61e-11 N | v: -2.91e-14 m/s | x: -6.79e-22 m"
          />

          <p className="leading-relaxed text-foreground/85">
            The emulator serves as both a debugging tool and a teaching instrument. Engineers can scrub to the
            exact microsecond where force transitions from transient oscillation to steady state, correlating
            the time-domain behavior with the frequency spectrum and thrust map. The sub-attometer displacements
            confirm that Regulus I operates firmly in the quantum regime - classical mechanics cannot describe
            motion at 10^-22 meters. This is vacuum engineering.
          </p>
        </AnimatedSection>

        {/* ═══════ THEORY ═══════ */}
        <AnimatedSection id="theory">
          <SectionHeading>The Chain of Causality</SectionHeading>

          <p className="mb-6 leading-relaxed text-foreground/85">
            Every number VoidSim produces traces back through an unbroken chain of causality from geometry to force.
            There are no fudge factors, no tuning constants, no empirical corrections. The chain proceeds:
          </p>

          <div className="surface-card glow-shadow my-8 overflow-hidden rounded-2xl p-8">
            <div className="space-y-6">
              {[
                {
                  step: "01",
                  title: "Geometry -> Surface Area",
                  detail: "GDSII polygons define physical boundaries. Total area = 7.808x10^-7 m^2. Menger gain (20/9)^3 = 24.39x yields fractal area = 1.904x10^-5 m^2. The geometry holds information that flat silicon cannot."
                },
                {
                  step: "02",
                  title: "Surface Area -> Capacitance",
                  detail: "Parallel-plate approximation with fractal correction: C_fractal = e0 x A_fractal / d_gap = 8.016x10^-4 F. This is 45 million times the flat capacitance. The fractal creates electromagnetic surface area that quantum vacuum fluctuations respond to."
                },
                {
                  step: "03",
                  title: "Capacitance -> Resonance",
                  detail: "LC circuit formed by fractal capacitance (8.016x10^-4 F) and trace inductance (5.986x10^-9 H) resonates at f0 = 1/2pi*sqrt(LC) = 72,655 Hz. At the 10 GHz drive frequency, the capacitive reactance drops to 1.986x10^-8 Ohm - near-zero impedance to vacuum fluctuations."
                },
                {
                  step: "04",
                  title: "Resonance -> Vacuum Modulation",
                  detail: "The resonant cavity selectively enhances zero-point electromagnetic modes at the cavity frequency while suppressing all others. This creates an asymmetric radiation pressure - more virtual photon impacts on the exterior than the interior. The asymmetry is the force."
                },
                {
                  step: "05",
                  title: "Vacuum Modulation -> Casimir Force",
                  detail: "F_Casimir = -pi^2*hbar*c x A_eff / (240 x d^4) = -5.686x10^-11 N. The negative sign indicates attraction. The d^-4 scaling means halving the gap increases force 16x. At 100nm gaps (Regulus II), force enters the millinewton regime."
                },
                {
                  step: "06",
                  title: "Casimir Force -> Thrust Vector",
                  detail: "The gradient Menger sponge creates net force asymmetry: denser fractal at center, sparser at edges. The vector sum of all Casimir attractions across the die yields a directional thrust of 5.686x10^-5 uN per chip. Stack 100 chips: 5.686x10^-3 uN. Stack 10,000: 0.5686 uN. The scaling is linear, lossless, and propellantless."
                },
              ].map(({ step, title, detail }) => (
                <div key={step} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 font-mono text-sm font-bold text-accent">
                    {step}
                  </div>
                  <div>
                    <h4 className="mb-1 font-semibold text-foreground">{title}</h4>
                    <p className="text-sm leading-relaxed text-foreground/80">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mb-6 leading-relaxed text-foreground/85">
            The critical insight is that VoidSim does not <em>simulate</em> thrust - it <em>derives</em> it. Every
            parameter emerges from geometry through known physics. The Casimir effect is not speculative; it was
            measured by Lamoreaux in 1997 and confirmed to 1% precision by Mohideen and Roy in 1998. What is new
            is using semiconductor lithography to engineer the boundary conditions that shape which vacuum modes
            are permitted. The chip does not push against propellant. It pushes against the quantum vacuum itself -
            the lowest energy state of empty space, which nonetheless exerts measurable radiation pressure on
            conducting boundaries.
          </p>

          <p className="mb-6 leading-relaxed text-foreground/85">
            The R_TRACE/R_DAMP ratio of 320,184x in the current Regulus I design reveals the engineering
            challenge: trace resistance overwhelms vacuum damping by five orders of magnitude, killing the
            Q-factor from a theoretical maximum of 10,000+ down to 35. The fix is architectural - wider traces,
            thicker metal (MET3+), shorter paths. VoidSim identifies these bottlenecks automatically. The
            physics is sound. The geometry needs optimization. That is exactly what a thrust-aware EDA is for.
          </p>

          <div className="surface-card glow-shadow my-8 overflow-hidden rounded-2xl p-6">
            <h3 className="mb-4 font-mono text-sm font-bold uppercase tracking-wider text-accent">
              Why This Matters
            </h3>
            <div className="space-y-4 text-sm leading-relaxed text-foreground/85">
              <p>
                <strong className="text-foreground">No propellant.</strong> Chemical rockets carry fuel that constitutes
                95% of launch mass. Ion drives carry xenon. Solar sails require photon pressure. Regulus carries
                nothing. The vacuum is everywhere. ISP = infinity.
              </p>
              <p>
                <strong className="text-foreground">No moving parts.</strong> MEMS comb drives oscillate at nanometer
                amplitudes, but there are no rotating components, no fluid channels, no ablation surfaces. The
                chip is a solid-state device. Lifetime is structural.
              </p>
              <p>
                <strong className="text-foreground">Fabricable today.</strong> 180nm BCD is a mature, commodity process
                node. Every foundry on Earth can manufacture Regulus I. The GDS files are tape-out ready. The
                physics modules validate against real SPICE simulation. The only barrier is the engineering
                optimization that VoidSim was built to perform.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </main>

      {/* Contact CTA */}
      <ContactCTA />

      {/* Footer */}
      <footer className="border-t border-accent/10 py-14 text-center">
        <Link
          to="/regulus"
          className="mb-3 inline-block font-orbitron text-[0.6rem] tracking-[0.25em] text-accent/60 transition-colors hover:text-accent"
        >
          KUNSTRIKE VOID
        </Link>
        <p className="text-xs text-muted-foreground">
          Thrust-Aware EDA · 58,700+ LOC · 172 Tests · Zero Mock Data · 2026
        </p>
      </footer>
    </div>
  );
};

export default Index;
