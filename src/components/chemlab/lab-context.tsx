import { createContext, useContext, useState, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { analyze, type Analysis } from "@/lib/chemistry";
import { saveExperiment } from "@/lib/experiments.functions";
function useLabState() {
  const [selected, setSelected] = useState<string[]>([]);
  const [result, setResult] = useState<Analysis | null>(null);
  const [running, setRunning] = useState(false);
  const [animated, setAnimated] = useState(true);
  const [beginner, setBeginner] = useState(true);
  const [vessel, setVessel] = useState("Beaker");
  const [notice, setNotice] = useState("");
  const qc = useQueryClient();
  const save = useServerFn(saveExperiment);
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["experiments"] }),
  });
  const add = (id: string) => {
    setResult(null);
    setSelected((s) => (s.includes(id) ? s : [...s, id]));
  };
  const remove = (id: string) => {
    setResult(null);
    setSelected((s) => s.filter((x) => x !== id));
  };
  const clear = () => {
    setSelected([]);
    setResult(null);
    setNotice("");
  };
  const load = (ids: string[]) => {
    setSelected(ids);
    setResult(null);
    setNotice("Sample loaded. Ready to explore.");
  };
  const simulate = () => {
    if (selected.length < 2 || running) return;
    setRunning(true);
    setNotice("");
    const ids = [...selected];
    setTimeout(() => {
      setResult(analyze(ids));
      setRunning(false);
      mutation.mutate({ data: { reactants: ids } });
    }, 700);
  };
  return {
    selected,
    result,
    running,
    animated,
    setAnimated,
    beginner,
    setBeginner,
    vessel,
    setVessel,
    notice,
    setNotice,
    add,
    remove,
    clear,
    load,
    simulate,
    saveError: mutation.error?.message,
    saving: mutation.isPending,
  };
}
type LabState = ReturnType<typeof useLabState>;
const Context = createContext<LabState | null>(null);
export function LabProvider({ children }: { children: ReactNode }) {
  const state = useLabState();
  return <Context.Provider value={state}>{children}</Context.Provider>;
}
export function useLab() {
  const c = useContext(Context);
  if (!c) throw new Error("Lab context missing");
  return c;
}
