import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { History, Trash2, Download, ArrowUpRight } from "lucide-react";
import { pageHead } from "@/lib/page-head";
import { listExperiments, deleteExperiment } from "@/lib/experiments.functions";
import { analyze, chemicals } from "@/lib/chemistry";
import { downloadReport } from "@/components/chemlab/results";
import { useLab } from "@/components/chemlab/lab-context";
export const Route = createFileRoute("/history")({
  head: () => pageHead("Reaction History", "Revisit your privately saved chemistry experiments."),
  component: HistoryPage,
});
function HistoryPage() {
  const [page, setPage] = useState(0);
  const hydrated = useHydrated();
  const list = useServerFn(listExperiments);
  const remove = useServerFn(deleteExperiment);
  const qc = useQueryClient();
  const lab = useLab();
  const q = useQuery({
    queryKey: ["experiments", page],
    queryFn: () => list({ data: { page } }),
    enabled: hydrated,
  });
  const del = useMutation({
    mutationFn: remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["experiments"] }),
  });
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">EVERY DISCOVERY HAS A STORY</div>
          <h1>
            Reaction History<span className="heading-dot">.</span>
          </h1>
          <p>Your experiments, privately saved for this browser.</p>
        </div>
        <Link to="/" className="primary-button">
          New experiment <ArrowUpRight size={16} />
        </Link>
      </div>
      {q.isLoading ? (
        <div className="panel empty-page">Loading your experiments…</div>
      ) : q.isError ? (
        <div className="panel empty-page">
          <p role="alert">{q.error.message}</p>
          <button className="secondary-button" onClick={() => q.refetch()}>
            Try again
          </button>
        </div>
      ) : !q.data?.length ? (
        <div className="panel empty-page">
          <History size={42} />
          <h2>{page ? "No more experiments" : "Your discoveries will live here."}</h2>
          <p>Simulate a reaction in the virtual lab to save your first experiment.</p>
          <Link to="/" className="primary-button">
            Explore the lab <ArrowUpRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="history-list">
          {q.data.map((row) => {
            const a = analyze(row.reactants);
            return (
              <article className="panel history-card" key={row.id}>
                <div>
                  <span className="mini-label">{new Date(row.created_at).toLocaleString()}</span>
                  <h3>{a.reaction?.name ?? a.status}</h3>
                  <p>
                    {row.reactants
                      .map((id) => chemicals.find((c) => c.id === id)?.formula ?? id)
                      .join(" + ")}
                  </p>
                  <span className="status-badge">{row.status}</span>
                </div>
                <div className="history-actions">
                  <Link to="/" className="secondary-button" onClick={() => lab.load(row.reactants)}>
                    Revisit <ArrowUpRight size={14} />
                  </Link>
                  <button
                    className="icon-button"
                    aria-label={`Download ${a.reaction?.name ?? a.status} report`}
                    onClick={() => downloadReport(row.reactants, a)}
                  >
                    <Download size={17} />
                  </button>
                  <button
                    className="icon-button"
                    disabled={del.isPending}
                    aria-label={`Delete ${a.reaction?.name ?? a.status} experiment`}
                    onClick={() => {
                      if (window.confirm("Delete this experiment from your history?"))
                        del.mutate({ data: { id: row.id } });
                    }}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
      {del.error && <p role="alert">{del.error.message}</p>}
      <div className="pagination">
        <button className="secondary-button" disabled={!page} onClick={() => setPage((p) => p - 1)}>
          Previous
        </button>
        <span>Page {page + 1}</span>
        <button
          className="secondary-button"
          disabled={!q.data?.length}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
}
