import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Atom, BookOpen, CheckCircle2, ArrowUpRight } from "lucide-react";
import { pageHead } from "@/lib/page-head";
import { reactions, chemicals } from "@/lib/chemistry";
import { checkCoefficient, checkPrecipitationAnswer } from "@/lib/learning";
import { useLab } from "@/components/chemlab/lab-context";
export const Route = createFileRoute("/learn")({
  head: () =>
    pageHead(
      "Learn Chemistry",
      "Learn reaction concepts, practice balancing equations and explore common chemical formulas.",
    ),
  component: Learn,
});
const elements = [
  ["H", "Hydrogen", "1"],
  ["He", "Helium", "2"],
  ["Li", "Lithium", "3"],
  ["Be", "Beryllium", "4"],
  ["B", "Boron", "5"],
  ["C", "Carbon", "6"],
  ["N", "Nitrogen", "7"],
  ["O", "Oxygen", "8"],
  ["F", "Fluorine", "9"],
  ["Ne", "Neon", "10"],
  ["Na", "Sodium", "11"],
  ["Mg", "Magnesium", "12"],
  ["Al", "Aluminium", "13"],
  ["Si", "Silicon", "14"],
  ["P", "Phosphorus", "15"],
  ["S", "Sulfur", "16"],
  ["Cl", "Chlorine", "17"],
  ["Ar", "Argon", "18"],
  ["K", "Potassium", "19"],
  ["Ca", "Calcium", "20"],
];
function Learn() {
  const lab = useLab();
  const [answer, setAnswer] = useState<string | null>(null);
  const [coefficient, setCoefficient] = useState("");
  const [checked, setChecked] = useState(false);
  const [element, setElement] = useState("Hydrogen");
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">UNDERSTAND THE SCIENCE BEHIND THE SPARK</div>
          <h1>
            Learn Chemistry<span className="heading-dot">.</span>
          </h1>
          <p>Simple explanations. Strong foundations. Your next aha moment.</p>
        </div>
      </div>
      <div className="lesson-grid">
        {[
          {
            name: "Neutralization",
            text: "Acids supply H⁺ ions and bases supply OH⁻ ions. These combine to make water; other ions can remain dissolved as a salt.",
          },
          {
            name: "Precipitation",
            text: "Some ions form solids that cannot dissolve in water. When a solid appears in a solution, we call it a precipitate.",
          },
          {
            name: "Redox & displacement",
            text: "Redox reactions transfer electrons. A more reactive metal can replace a less reactive metal from its salt solution.",
          },
        ].map((x) => (
          <article className="panel lesson-card" key={x.name}>
            <Atom size={25} />
            <span className="mini-label">CORE CONCEPT</span>
            <h3>{x.name}</h3>
            <p>{x.text}</p>
          </article>
        ))}
      </div>
      <div className="learning-grid">
        <section className="panel learning-panel">
          <h2>
            <BookOpen size={18} /> Balance the equation
          </h2>
          <p>Atoms are conserved. Change coefficients, never chemical subscripts.</p>
          <div className="equation">
            CuSO₄ +{" "}
            <input
              aria-label="Sodium hydroxide coefficient"
              type="number"
              min="1"
              max="10"
              value={coefficient}
              onChange={(e) => {
                setCoefficient(e.target.value);
                setChecked(false);
              }}
            />{" "}
            NaOH → Cu(OH)₂ + Na₂SO₄
          </div>
          <button
            className="primary-button"
            disabled={!coefficient}
            onClick={() => setChecked(true)}
          >
            Check answer
          </button>
          {checked && (
            <p role="status">
              {checkCoefficient(coefficient)
                ? "Correct! Two NaOH units conserve two sodium atoms and two hydroxide groups."
                : "Not quite. Count the two sodium atoms in Na₂SO₄, then try again."}
            </p>
          )}
        </section>
        <section className="panel learning-panel">
          <h2>
            <CheckCircle2 size={18} /> Quick knowledge check
          </h2>
          <p>What is the visible sign of a precipitation reaction?</p>
          <div className="quiz-options">
            {[
              "A solid forms in solution",
              "Every mixture changes color",
              "All reactants disappear",
            ].map((x) => (
              <button key={x} onClick={() => setAnswer(x)} className={answer === x ? "chosen" : ""}>
                {x}
              </button>
            ))}
          </div>
          {answer && (
            <p role="status">
              {checkPrecipitationAnswer(answer)
                ? "Exactly! An insoluble solid forms from dissolved ions."
                : "Try again. A precipitate is an insoluble solid, not necessarily a color change."}
            </p>
          )}
        </section>
      </div>
      <section className="panel learning-panel">
        <h2>Meet the elements</h2>
        <p>Periodic table explorer · the first 20 elements (an introductory subset).</p>
        <div className="element-grid">
          {elements.map(([symbol, name, number]) => (
            <button
              key={symbol}
              aria-label={`Explore ${name}`}
              className={element === name ? "chosen" : ""}
              onClick={() => setElement(name ?? "")}
            >
              <small>{number}</small>
              <strong>{symbol}</strong>
              <span>{name}</span>
            </button>
          ))}
        </div>
        <p role="status">
          {element} · {elements.find((e) => e[1] === element)?.[0]} · Atomic number{" "}
          {elements.find((e) => e[1] === element)?.[2]}. Atomic number tells you how many protons
          are in its nucleus.
        </p>
      </section>
      <h2 className="section-heading">See the concepts in action</h2>
      <div className="lesson-grid">
        {reactions
          .filter((r) => ["neutralization", "silver", "zinc"].includes(r.id))
          .map((r) => (
            <Link
              to="/"
              className="panel lesson-card"
              key={r.id}
              onClick={() => lab.load(r.reactants)}
            >
              <span className="mini-label">{r.type}</span>
              <h3>{r.name}</h3>
              <p>{r.explanation}</p>
              <span className="card-link">
                Try in the lab <ArrowUpRight size={16} />
              </span>
            </Link>
          ))}
      </div>
      <section className="panel learning-panel">
        <h2>Chemical formula reference</h2>
        <div className="formula-reference">
          {chemicals.map((c) => (
            <span key={c.id}>
              <strong>{c.formula}</strong>
              {c.name}
            </span>
          ))}
        </div>
        <p className="fact">
          Did you know? The number of atoms of each element stays the same in a balanced chemical
          equation — even when their arrangement changes.
        </p>
      </section>
    </>
  );
}
