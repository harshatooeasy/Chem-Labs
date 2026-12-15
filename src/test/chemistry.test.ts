import { describe, it, expect } from "vitest";
import { analyze, reactions, reportText } from "@/lib/chemistry";
describe("ChemLab scientific boundaries", () => {
  it("neutralizes acid and base with verified products", () => {
    const a = analyze(["naoh", "hcl"]);
    expect(a.reaction?.equation).toBe("HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)");
    expect(a.reaction?.thermal).toBe("Exothermic");
    expect(a.hazard).toBe("Caution required");
  });
  it("never ignores a third substance", () => {
    expect(analyze(["hcl", "naoh", "zn"]).status).toBe("Insufficient information");
    expect(analyze(["hcl", "naoh", "zn"]).reaction).toBeNull();
  });
  it("never invents an unsupported outcome", () => {
    const a = analyze(["sulfur", "water"]);
    expect(a.reaction).toBeNull();
    expect(a.status).toBe("Insufficient information");
  });
  it("prioritizes bleach hazards even in a larger mixture", () => {
    for (const x of ["hcl", "acetic", "ammonia"]) {
      const a = analyze(["bleach", x, "water"]);
      expect(a.hazard).toBe("High hazard");
      expect(a.reaction).toBeNull();
      expect(a.safety).toContain("Never attempt as a school experiment");
    }
  });
  it("does not animate condition-dependent peroxide decomposition", () => {
    const a = analyze(["h2o2", "water"]);
    expect(a.status).toBe("Condition-dependent");
    expect(a.reaction?.visual).toBe("none");
  });
  it("distinguishes no reaction from unknown", () => {
    expect(analyze(["copper", "hcl"]).status).toBe("No observable reaction");
    expect(analyze(["copper", "water"]).status).toBe("Insufficient information");
  });
  it("gas effects correspond to gas-producing supported records", () => {
    const r = analyze(["acetic", "nahco3"]).reaction;
    expect(r?.visual).toBe("bubbles");
    expect(r?.products.map((p) => p.formula)).toContain("CO₂");
  });
  it("reports safety and conclusions even for unsupported mixtures", () => {
    const ids = ["sulfur", "water"];
    const text = reportText(ids, analyze(ids));
    expect(text).toContain("Insufficient information");
    expect(text).toContain("Not predicted");
    expect(text).toContain("Safety classification: Caution required");
  });
});
function atoms(formula: string): Record<string, number> {
  const out: Record<string, number> = {};
  const normalized = formula
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (s) => String("₀₁₂₃₄₅₆₇₈₉".indexOf(s)))
    .replace(/\((aq|s|l|g)\)/g, "");
  const coefficient = Number(normalized.match(/^\d+/)?.[0] ?? 1);
  const bare = normalized.replace(/^\d+/, "");
  const expanded = bare.replace(/\(([^)]+)\)(\d+)/g, (_, group: string, n: string) =>
    Array(Number(n)).fill(group).join(""),
  );
  for (const match of expanded.matchAll(/([A-Z][a-z]?)(\d*)/g)) {
    const element = match[1];
    if (element) out[element] = (out[element] ?? 0) + Number(match[2] || 1) * coefficient;
  }
  return out;
}
function sum(side: string) {
  const out: Record<string, number> = {};
  for (const f of side.split("+")) {
    for (const [el, n] of Object.entries(atoms(f.trim()))) out[el] = (out[el] ?? 0) + n;
  }
  return out;
}
describe("Conservation of atoms in curated equations", () => {
  for (const r of reactions.filter((r) => r.equation.includes("→")))
    it(`balances ${r.name}`, () => {
      const [left, right] = r.equation.split("→");
      expect(sum(left ?? "")).toEqual(sum(right ?? ""));
    });
});
