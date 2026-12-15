import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { ArrowUpRight } from "lucide-react";
import { LibraryPanel } from "@/components/chemlab/library-panel";
import { pageHead } from "@/lib/page-head";
import { useLab } from "@/components/chemlab/lab-context";
export const Route = createFileRoute("/library")({
  validateSearch: z.object({ q: z.string().optional(), category: z.string().optional() }),
  head: () =>
    pageHead(
      "Chemical Library",
      "Explore educational chemicals, formulas, properties and safety classifications.",
    ),
  component: Library,
});
function Library() {
  const s = Route.useSearch();
  const navigate = Route.useNavigate();
  const lab = useLab();
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">THE BUILDING BLOCKS OF DISCOVERY</div>
          <h1>
            Chemical Library<span className="heading-dot">.</span>
          </h1>
          <p>Get to know the substances behind the science.</p>
        </div>
        <Link className="primary-button" to="/">
          Open lab {lab.selected.length > 0 && `(${lab.selected.length})`}
          <ArrowUpRight size={16} />
        </Link>
      </div>
      <LibraryPanel
        expanded
        query={s.q ?? ""}
        category={s.category ?? "All"}
        onQuery={(q) => navigate({ search: (p) => ({ ...p, q: q || undefined }), replace: true })}
        onCategory={(category) => navigate({ search: (p) => ({ ...p, category }), replace: true })}
      />
    </>
  );
}
