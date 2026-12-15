import {
  Activity,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Download,
  TriangleAlert,
  CheckCircle2,
} from "lucide-react";
import { chemicals, reportText } from "@/lib/chemistry";
import { useLab } from "./lab-context";
export function downloadReport(
  ids: string[],
  result: NonNullable<ReturnType<typeof useLab>["result"]>,
) {
  const blob = new Blob([reportText(ids, result)], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ChemLab-${result.reaction?.id ?? "analysis"}-report.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export function Results() {
  const lab = useLab();
  const a = lab.result;
  const r = a?.reaction;
  return (
    <div className="results-grid">
      <section className="panel analysis-panel">
        <div className="panel-title">
          <div>
            <Activity size={17} />
            <h2>Reaction analysis</h2>
          </div>
          <span className="mini-label">SCIENCE, NOT GUESSWORK</span>
        </div>
        {!a ? (
          <div className="analysis-empty">
            <span className="empty-icon">
              <AtomIcon />
            </span>
            <h3>Let’s make a little chemistry.</h3>
            <p>
              Add two or more substances and simulate a reaction
              <br />
              to uncover the science behind what happens.
            </p>
            <div className="analysis-steps">
              <span>
                01 <b>Select</b>
              </span>
              <ArrowRight size={13} />
              <span>
                02 <b>Combine</b>
              </span>
              <ArrowRight size={13} />
              <span>
                03 <b>Discover</b>
              </span>
            </div>
          </div>
        ) : (
          <div className="analysis-result">
            <span className={`status-badge ${a.hazard === "High hazard" ? "danger" : ""}`}>
              <CheckCircle2 size={13} />
              {a.status}
            </span>
            <h3>{r?.name ?? "Outcome not predicted"}</h3>
            {r && <div className="equation">{r.equation}</div>}
            <p>{a.explanation}</p>
            {r && (
              <>
                <div className="result-meta">
                  <span>
                    Reaction type<strong>{r.type}</strong>
                  </span>
                  <span>
                    Thermal behavior<strong>{r.thermal}</strong>
                  </span>
                </div>
                {r.products.length > 0 && (
                  <div className="products">
                    {r.products.map((p) => (
                      <span key={p.formula}>
                        {p.formula}
                        <small>{p.name}</small>
                      </span>
                    ))}
                  </div>
                )}
                <div className="observations">
                  <strong>Observable changes</strong>
                  <ul>
                    {r.observations.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
                <details open={!lab.beginner}>
                  <summary>Scientific explanation & model conditions</summary>
                  <p>{r.science}</p>
                  <p>
                    <b>Conditions:</b> {r.condition}
                  </p>
                  <p className="reference">
                    {r.reference}{" "}
                    <a
                      href="https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Read source ↗
                    </a>
                  </p>
                </details>
              </>
            )}
            <button
              className="secondary-button report-button"
              onClick={() => downloadReport(lab.selected, a)}
            >
              <Download size={15} /> Download report
            </button>
            {lab.saveError && (
              <p role="alert" className="error-message">
                {lab.saveError}
              </p>
            )}
          </div>
        )}
      </section>
      <section className={`panel safety-panel ${a?.hazard === "High hazard" ? "high-hazard" : ""}`}>
        <div className="panel-title">
          <div>
            <ShieldCheck size={17} />
            <h2>Safety first</h2>
          </div>
          <span className="safety-chip">VIRTUAL LAB</span>
        </div>
        <div
          className={`safety-content ${a?.hazard === "Caution required" ? "caution-result" : a?.hazard === "Lower hazard" ? "low-result" : ""}`}
        >
          <span className="safety-emblem">
            {a?.hazard === "High hazard" ? <TriangleAlert size={29} /> : <ShieldCheck size={29} />}
          </span>
          <h3>{a?.hazard ?? "Explore virtually. Learn safely."}</h3>
          <p>
            {a?.safety ??
              "This is a virtual simulation. Never mix chemicals in a real laboratory without qualified supervision."}
          </p>
          {!a && (
            <div className="safety-legend">
              <span>
                <i className="low" /> Lower hazard
              </span>
              <span>
                <i className="caution" /> Caution required
              </span>
              <span>
                <i className="high" /> High hazard
              </span>
            </div>
          )}
          <div className="safety-callout">
            <TriangleAlert size={15} />
            <span>
              {a
                ? "Hazards depend on concentration and conditions. This model is not a procedure."
                : "Common ingredients don’t always mean a safe combination."}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
function AtomIcon() {
  return <Sparkles size={23} />;
}
export function ReactantChips() {
  const lab = useLab();
  return (
    <div className="reactant-chips">
      {lab.selected.map((id) => {
        const c = chemicals.find((c) => c.id === id);
        return (
          <span key={id}>
            <b>{c?.formula}</b>
            {c?.name}
            <button
              disabled={lab.running}
              aria-label={`Remove ${c?.name}`}
              onClick={() => lab.remove(id)}
            >
              ×
            </button>
          </span>
        );
      })}
    </div>
  );
}
