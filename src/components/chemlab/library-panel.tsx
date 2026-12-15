import { Plus, Search, Check, FlaskConical } from "lucide-react";
import { chemicals } from "@/lib/chemistry";
import { useLab } from "./lab-context";
export function LibraryPanel({
  query,
  category,
  onQuery,
  onCategory,
  expanded = false,
}: {
  query: string;
  category: string;
  onQuery: (s: string) => void;
  onCategory: (s: string) => void;
  expanded?: boolean;
}) {
  const lab = useLab();
  const list = chemicals.filter(
    (c) =>
      (category === "All" || c.category === category) &&
      `${c.name} ${c.formula} ${c.formula.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (s) => String("₀₁₂₃₄₅₆₇₈₉".indexOf(s)))}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <section className={`panel library-panel ${expanded ? "expanded-library" : ""}`}>
      <div className="panel-title">
        <div>
          <FlaskConical size={17} />
          <h2>Chemical library</h2>
        </div>
        <span className="count-badge">{chemicals.length}</span>
      </div>
      <div className="library-controls">
        <label className="search-box">
          <Search size={15} />
          <input
            aria-label="Search chemicals"
            placeholder="Search name or formula..."
            value={query}
            onChange={(e) => onQuery(e.target.value)}
          />
          <kbd>⌕</kbd>
        </label>
        <div className="category-tabs">
          {["All", "Acids", "Bases", "Salts"].map((c) => (
            <button
              key={c}
              className={category === c ? "selected" : ""}
              onClick={() => onCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <select
          aria-label="More chemical categories"
          value={["All", "Acids", "Bases", "Salts"].includes(category) ? "" : category}
          onChange={(e) => onCategory(e.target.value || "All")}
        >
          <option value="">More categories</option>
          {["Metals", "Non-metals", "Indicators", "Common compounds"].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="chemical-list">
        {list.map((c) => (
          <div className="chemical-card" key={c.id}>
            <span
              title={c.formula}
              className={`chemical-symbol ${c.color} ${c.formula.length > 5 ? "long-formula" : ""}`}
            >
              {c.formula}
            </span>
            <div className="chemical-info">
              <strong>{c.name}</strong>
              <small>
                {c.category} <span>·</span> {c.state}
              </small>
              {expanded && (
                <>
                  <p>{c.description}</p>
                  <p>
                    <b>Properties:</b> {c.properties}
                  </p>
                  <p>
                    <b>Uses:</b> {c.uses}
                  </p>
                  <small className="chemical-hazard">{c.hazard}</small>
                </>
              )}
            </div>
            <button
              className={`add-button ${lab.selected.includes(c.id) ? "added" : ""}`}
              aria-label={`Add ${c.name}`}
              disabled={lab.selected.includes(c.id) || lab.running}
              onClick={() => lab.add(c.id)}
            >
              {lab.selected.includes(c.id) ? <Check size={15} /> : <Plus size={16} />}
            </button>
          </div>
        ))}
        {!list.length && (
          <div className="empty-list">
            No matching chemicals.
            <br />
            Try another name or formula.
          </div>
        )}
      </div>
      <div className="library-foot">
        <span className="live-dot" /> Curated for educational exploration
      </div>
    </section>
  );
}
