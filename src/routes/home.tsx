import { createFileRoute, Link } from "@tanstack/react-router";
import { FlaskConical, ArrowUpRight, ShieldCheck, Atom, BookOpen } from "lucide-react";
import { pageHead } from "@/lib/page-head";
import { reactions, chemicals } from "@/lib/chemistry";
import { useLab } from "@/components/chemlab/lab-context";
export const Route = createFileRoute("/home")({
  head: () =>
    pageHead(
      "Home",
      "ChemLab is your personal virtual chemistry laboratory for safe scientific discovery.",
    ),
  component: Home,
});
function Home() {
  const lab = useLab();
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">WELCOME TO YOUR LABORATORY</div>
          <h1>
            Stay curious<span className="heading-dot">.</span>
          </h1>
          <p>Virtual learning. Real chemistry. Endless discovery.</p>
        </div>
      </div>
      <section className="panel home-feature">
        <div>
          <span className="status-badge">A LAB WITHOUT LIMITS</span>
          <h2>
            Big ideas start with
            <br />a little reaction.
          </h2>
          <p>
            Combine substances, explore verified reactions, and understand
            <br />
            what happens — and why. All in your virtual laboratory.
          </p>
          <Link className="primary-button" to="/">
            Enter the virtual lab <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="home-atom">
          <Atom size={190} strokeWidth={0.7} />
        </div>
      </section>
      <div className="stats-grid">
        {[
          { number: chemicals.length, label: "Educational chemicals", icon: FlaskConical },
          { number: reactions.length, label: "Curated reaction records", icon: Atom },
          { number: "100%", label: "Virtual exploration", icon: ShieldCheck },
        ].map((s) => (
          <div className="panel stat" key={s.label}>
            <s.icon size={25} />
            <strong>{s.number}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <h2 className="section-heading">Start with a classic</h2>
      <div className="lesson-grid">
        {reactions.slice(0, 3).map((r) => (
          <Link
            key={r.id}
            to="/"
            onClick={() => lab.load(r.reactants)}
            className="panel lesson-card"
          >
            <FlaskConical size={24} />
            <span className="mini-label">{r.type}</span>
            <h3>{r.name}</h3>
            <p>{r.explanation}</p>
            <span className="card-link">
              Explore reaction <ArrowUpRight size={16} />
            </span>
          </Link>
        ))}
      </div>
      <div className="tip-banner">
        <BookOpen size={24} />
        <div>
          <strong>Understand the why, not just the what.</strong>
          <p>Concepts, balancing exercises and quizzes, made approachable.</p>
        </div>
        <Link to="/learn">
          Learn chemistry <ArrowUpRight size={16} />
        </Link>
      </div>
    </>
  );
}
