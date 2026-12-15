import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { z } from "zod";
import {
  FlaskConical,
  ArrowUpRight,
  RotateCcw,
  Play,
  ChevronDown,
  Plus,
  Maximize2,
  Pause,
  Check,
  Lightbulb,
  Beaker,
  TestTube,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { LibraryPanel } from "@/components/chemlab/library-panel";
import { useLab } from "@/components/chemlab/lab-context";
import { Equipment } from "@/components/chemlab/equipment";
import { Results, ReactantChips } from "@/components/chemlab/results";
import { reactions } from "@/lib/chemistry";
export const Route = createFileRoute("/")({
  validateSearch: z.object({ q: z.string().optional(), category: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Virtual Lab · ChemLab" },
      {
        name: "description",
        content: "Explore verified chemical reactions in an interactive virtual laboratory.",
      },
      { property: "og:title", content: "Virtual Lab · ChemLab" },
      {
        property: "og:description",
        content: "Virtual learning. Real science. Explore curated chemistry reactions safely.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VirtualLab,
});
function VirtualLab() {
  const lab = useLab();
  const hydrated = useHydrated();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [samples, setSamples] = useState(false);
  const [large, setLarge] = useState(false);
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            <span /> YOUR PERSONAL DISCOVERY SPACE
          </div>
          <h1>
            Virtual Lab<span className="heading-dot">.</span>
          </h1>
          <p>A little curiosity. A new reaction. A world of possibilities.</p>
        </div>
        <div className="sample-wrap">
          <button
            className="secondary-button"
            onClick={() => setSamples((s) => !s)}
            aria-expanded={samples}
          >
            <FlaskConical size={16} /> Sample experiments <ChevronDown size={14} />
          </button>
          {samples && (
            <div className="sample-menu">
              {reactions
                .filter((r) =>
                  ["neutralization", "vinegar", "copper-precipitate", "zinc", "silver"].includes(
                    r.id,
                  ),
                )
                .map((r) => (
                  <button
                    key={r.id}
                    onClick={() => {
                      lab.load(r.reactants);
                      setSamples(false);
                    }}
                  >
                    {r.name}
                    <ArrowUpRight size={14} />
                  </button>
                ))}
            </div>
          )}
        </div>
      </div>
      <div className={`workspace-grid ${large ? "large-workspace" : ""}`}>
        <LibraryPanel
          query={search.q ?? ""}
          category={search.category ?? "All"}
          onQuery={(q) => navigate({ search: (p) => ({ ...p, q: q || undefined }), replace: true })}
          onCategory={(category) =>
            navigate({ search: (p) => ({ ...p, category }), replace: true })
          }
        />
        <section className="panel workspace-panel">
          <div className="panel-title">
            <div>
              <FlaskConical size={17} />
              <h2>Experiment workspace</h2>
              <span className="ready-badge">
                <i /> {lab.running ? "Analyzing" : "Ready to explore"}
              </span>
            </div>
            <button
              className="icon-button"
              aria-label={large ? "Restore workspace size" : "Expand workspace"}
              onClick={() => setLarge((s) => !s)}
            >
              <Maximize2 size={15} />
            </button>
          </div>
          <div className="experiment-scene">
            <div className="scene-top">
              <span className="scene-tag">
                <i /> VIRTUAL ENVIRONMENT
              </span>
              <button className="scene-reset" disabled={lab.running} onClick={lab.clear}>
                <RotateCcw size={13} /> Reset experiment
              </button>
            </div>
            <Equipment />
            <div className="scene-bottom">
              <div className="vessel-tabs">
                {[
                  { name: "Beaker", icon: Beaker },
                  { name: "Flask", icon: FlaskConical },
                  { name: "Test tube", icon: TestTube },
                ].map((v) => (
                  <button
                    key={v.name}
                    className={lab.vessel === v.name ? "selected" : ""}
                    onClick={() => lab.setVessel(v.name)}
                  >
                    <v.icon size={14} />
                    {v.name}
                  </button>
                ))}
              </div>
              <button
                className="icon-button"
                aria-label={lab.animated ? "Pause animation" : "Enable animation"}
                onClick={() => lab.setAnimated((v) => !v)}
              >
                {lab.animated ? <Pause size={14} /> : <Play size={14} />}
              </button>
            </div>
          </div>
          <div className="mixing-area">
            <div className="mixing-heading">
              <span>
                YOUR REACTANTS <b>{lab.selected.length}</b>
              </span>
              <button disabled={!lab.selected.length || lab.running} onClick={lab.clear}>
                Clear all
              </button>
            </div>
            {lab.selected.length ? (
              <ReactantChips />
            ) : (
              <div className="add-reactants">
                <Plus size={19} />
                <span>
                  Your beaker is empty.<small>Add chemicals from the library to get started.</small>
                </span>
                <span className="dashed-symbol">H₂O</span>
              </div>
            )}
            <div className="simulate-row">
              <span>
                <ShieldCheck size={14} />
                {lab.running
                  ? "Checking curated reaction records…"
                  : "Every reaction. Scientifically grounded."}
              </span>
              <button
                className="primary-button"
                disabled={!hydrated || lab.selected.length < 2 || lab.running}
                onClick={lab.simulate}
              >
                <Play size={14} fill="currentColor" />
                {lab.running ? "Analyzing…" : "Simulate reaction"}
                <ArrowUpRight size={16} />
              </button>
            </div>
            {lab.notice && (
              <p className="lab-notice" role="status">
                {lab.notice}
              </p>
            )}
          </div>
        </section>
      </div>
      <Results />
      <div className="tip-banner">
        <span className="tip-icon">
          <Lightbulb size={19} />
        </span>
        <div>
          <strong>Not sure where to start?</strong>
          <p>Try an acid–base neutralization and discover how opposites react.</p>
        </div>
        <button onClick={() => lab.load(["hcl", "naoh"])}>
          Try an experiment <ArrowRightIcon />
        </button>
        <Link to="/learn">
          Learn the basics <ArrowUpRight size={15} />
        </Link>
      </div>
    </>
  );
}
function ArrowRightIcon() {
  return <ArrowUpRight size={15} />;
}
