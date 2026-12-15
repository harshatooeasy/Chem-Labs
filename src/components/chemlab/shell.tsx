import { Link, useRouterState } from "@tanstack/react-router";
import {
  Atom,
  FlaskConical,
  House,
  Library,
  History,
  GraduationCap,
  Settings,
  ArrowUpRight,
  ShieldCheck,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import type { ReactNode } from "react";
const navigation = [
  { to: "/home", label: "Home", icon: House },
  { to: "/", label: "Virtual Lab", icon: FlaskConical },
  { to: "/library", label: "Chemical Library", icon: Library },
  { to: "/history", label: "Reaction History", icon: History },
  { to: "/learn", label: "Learn Chemistry", icon: GraduationCap },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;
export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const current = navigation.find((n) => n.to === path)?.label ?? "Virtual Lab";
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/" className="brand">
          <span className="brand-icon">
            <FlaskConical size={23} />
          </span>
          <span>
            Chem<span className="text-primary">Lab</span>
            <small>THE VIRTUAL CHEMISTRY LAB</small>
          </span>
        </Link>
        <div className="nav-caption">WORKSPACE</div>
        <nav>
          {navigation.map((n) => (
            <Link key={n.to} to={n.to} className={`nav-item ${path === n.to ? "active" : ""}`}>
              <n.icon size={18} />
              {n.label}
              {path === n.to && <span className="active-dot" />}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="learn-card">
            <span className="small-icon">
              <Atom size={22} />
            </span>
            <h3>
              A little curiosity.
              <br />
              Endless possibilities.
            </h3>
            <p>
              Discover the science behind
              <br />
              every reaction.
            </p>
            <Link to="/learn">
              Start learning <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="safety-note">
            <ShieldCheck size={16} />
            <span>Virtual by design. Safety first.</span>
          </div>
          <div className="profile">
            <span className="avatar">CL</span>
            <div>
              <strong>Curious explorer</strong>
              <small>Student workspace</small>
            </div>
            <span className="profile-dot" />
          </div>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <ChevronRight size={13} />
            <span>{current}</span>
          </div>
          <div className="topbar-right">
            <span className="system-status">
              <i /> All systems ready
            </span>
            <Link to="/learn" className="icon-button" aria-label="Open chemistry guide">
              <BookOpen size={18} />
            </Link>
            <span className="avatar small">CL</span>
          </div>
        </header>
        <main>{children}</main>
        <footer>
          <span>
            <ShieldCheck size={13} /> Built for curiosity. Designed for safety.
          </span>
          <span>
            ChemLab <span className="footer-dot">•</span> Virtual learning, real science
          </span>
        </footer>
      </div>
    </div>
  );
}
