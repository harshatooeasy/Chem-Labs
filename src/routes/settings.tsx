import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { useLab } from "@/components/chemlab/lab-context";
import { ShieldCheck } from "lucide-react";
export const Route = createFileRoute("/settings")({
  head: () => pageHead("Settings", "Customize your ChemLab learning experience."),
  component: Settings,
});
function Settings() {
  const lab = useLab();
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">MAKE THE LAB YOUR OWN</div>
          <h1>
            Settings<span className="heading-dot">.</span>
          </h1>
          <p>A few preferences for a better discovery experience.</p>
        </div>
      </div>
      <section className="panel settings-panel">
        <h2>Learning & visualization</h2>
        <div className="setting-row">
          <div>
            <strong>Beginner-friendly explanations</strong>
            <p>Keep the simple explanation first. Scientific details remain available.</p>
          </div>
          <button
            role="switch"
            aria-label="Beginner-friendly explanations"
            aria-checked={lab.beginner}
            className={`toggle ${lab.beginner ? "on" : ""}`}
            onClick={() => lab.setBeginner((v) => !v)}
          >
            <span />
          </button>
        </div>
        <div className="setting-row">
          <div>
            <strong>Reaction animations</strong>
            <p>Show gas bubbles and mixing motion for supported observations.</p>
          </div>
          <button
            role="switch"
            aria-label="Reaction animations"
            aria-checked={lab.animated}
            className={`toggle ${lab.animated ? "on" : ""}`}
            onClick={() => lab.setAnimated((v) => !v)}
          >
            <span />
          </button>
        </div>
        <div className="setting-row">
          <div>
            <strong>Laboratory vessel</strong>
            <p>Choose the glassware shown in the virtual workspace.</p>
          </div>
          <select
            aria-label="Default laboratory vessel"
            value={lab.vessel}
            onChange={(e) => lab.setVessel(e.target.value)}
          >
            {["Beaker", "Flask", "Test tube"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <p className="reference">
          Preferences apply during your current visit. Your experiments are saved privately in Cloud
          history for this browser.
        </p>
      </section>
      <section className="panel settings-panel">
        <h2>
          <ShieldCheck size={20} /> Scientific integrity
        </h2>
        <p>
          ChemLab uses curated, qualitative reaction records — not language-model predictions.
          Unsupported mixtures are explicitly identified. No quantities, real-world procedures, or
          guaranteed safety claims are provided.
        </p>
        <p>
          Illustrations are schematic, not a molecular-scale or quantitative physics simulation.
          Temperature, kinetics and final pH are not calculated. Concentration, proportions,
          contaminants and other conditions can change real outcomes.
        </p>
      </section>
    </>
  );
}
