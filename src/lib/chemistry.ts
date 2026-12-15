export type Chemical = {
  id: string;
  name: string;
  formula: string;
  category: string;
  state: string;
  color: string;
  description: string;
  uses: string;
  properties: string;
  hazard: "Caution" | "Lower hazard" | "High hazard";
};
export const chemicals: Chemical[] = [
  {
    id: "hcl",
    name: "Hydrochloric acid",
    formula: "HCl",
    category: "Acids",
    state: "Aqueous",
    color: "clear",
    description: "A strong acid dissolved in water.",
    uses: "Studying acids and neutralization.",
    properties: "Dissociates into hydrogen and chloride ions.",
    hazard: "Caution",
  },
  {
    id: "naoh",
    name: "Sodium hydroxide",
    formula: "NaOH",
    category: "Bases",
    state: "Aqueous",
    color: "clear",
    description: "A strong, corrosive alkali.",
    uses: "Neutralization and soap manufacture.",
    properties: "Releases hydroxide ions in water.",
    hazard: "Caution",
  },
  {
    id: "cuso4",
    name: "Copper(II) sulfate",
    formula: "CuSO₄",
    category: "Salts",
    state: "Aqueous",
    color: "blue",
    description: "A copper salt with a blue aqueous solution.",
    uses: "Displacement and precipitation demonstrations.",
    properties: "Contains copper(II) ions.",
    hazard: "Caution",
  },
  {
    id: "nahco3",
    name: "Sodium bicarbonate",
    formula: "NaHCO₃",
    category: "Salts",
    state: "Solid",
    color: "clear",
    description: "A white powder commonly called baking soda.",
    uses: "Baking and acid–carbonate studies.",
    properties: "Reacts with acids to release carbon dioxide.",
    hazard: "Lower hazard",
  },
  {
    id: "acetic",
    name: "Acetic acid",
    formula: "CH₃COOH",
    category: "Acids",
    state: "Aqueous",
    color: "clear",
    description: "A weak acid found in vinegar; this model assumes dilute solution.",
    uses: "Food preservation and educational chemistry.",
    properties: "Only partly ionizes in water.",
    hazard: "Caution",
  },
  {
    id: "zn",
    name: "Zinc",
    formula: "Zn",
    category: "Metals",
    state: "Solid",
    color: "metal",
    description: "A silvery metal more reactive than copper.",
    uses: "Galvanizing steel and displacement studies.",
    properties: "Can lose two electrons to form Zn²⁺.",
    hazard: "Caution",
  },
  {
    id: "fe",
    name: "Iron",
    formula: "Fe",
    category: "Metals",
    state: "Solid",
    color: "metal",
    description: "A grey metal used to study the reactivity series.",
    uses: "Construction and redox demonstrations.",
    properties: "More reactive than copper.",
    hazard: "Caution",
  },
  {
    id: "agno3",
    name: "Silver nitrate",
    formula: "AgNO₃",
    category: "Salts",
    state: "Aqueous",
    color: "clear",
    description: "A soluble silver salt.",
    uses: "Tests for chloride ions.",
    properties: "Forms insoluble silver chloride with chloride ions.",
    hazard: "Caution",
  },
  {
    id: "nacl",
    name: "Sodium chloride",
    formula: "NaCl",
    category: "Salts",
    state: "Aqueous",
    color: "clear",
    description: "Common salt dissolved in water.",
    uses: "Solubility and ionic-reaction studies.",
    properties: "Contains sodium and chloride ions.",
    hazard: "Lower hazard",
  },
  {
    id: "water",
    name: "Distilled water",
    formula: "H₂O",
    category: "Common compounds",
    state: "Liquid",
    color: "clear",
    description: "Water with most dissolved impurities removed.",
    uses: "Solvent and laboratory rinsing.",
    properties: "A polar solvent; approximately neutral when pure.",
    hazard: "Lower hazard",
  },
  {
    id: "phenol",
    name: "Phenolphthalein",
    formula: "C₂₀H₁₄O₄",
    category: "Indicators",
    state: "Solution",
    color: "clear",
    description: "An acid–base indicator; carrier solvent affects safety.",
    uses: "Visualizing an alkaline solution.",
    properties: "Usually colorless below pH 8.2, pink in moderately alkaline solution.",
    hazard: "Caution",
  },
  {
    id: "h2o2",
    name: "Hydrogen peroxide",
    formula: "H₂O₂",
    category: "Common compounds",
    state: "Aqueous",
    color: "clear",
    description: "An oxidizing compound whose hazards depend on concentration.",
    uses: "Studying decomposition.",
    properties: "Decomposes to water and oxygen; rate depends on conditions.",
    hazard: "Caution",
  },
  {
    id: "bleach",
    name: "Sodium hypochlorite",
    formula: "NaClO",
    category: "Common compounds",
    state: "Aqueous",
    color: "clear",
    description: "An oxidizing compound present in bleach.",
    uses: "Disinfection; virtual safety education only.",
    properties: "Acidification can release toxic chlorine.",
    hazard: "High hazard",
  },
  {
    id: "ammonia",
    name: "Ammonia",
    formula: "NH₃",
    category: "Bases",
    state: "Aqueous",
    color: "clear",
    description: "A pungent weak base dissolved in water.",
    uses: "Weak-base studies and industrial chemistry.",
    properties: "Reacts with hypochlorite to produce hazardous chloramines.",
    hazard: "Caution",
  },
  {
    id: "cacl2",
    name: "Calcium chloride",
    formula: "CaCl₂",
    category: "Salts",
    state: "Aqueous",
    color: "clear",
    description: "A soluble calcium salt.",
    uses: "Studying precipitation.",
    properties: "Contains calcium ions; dissolution of the solid releases heat.",
    hazard: "Caution",
  },
  {
    id: "na2co3",
    name: "Sodium carbonate",
    formula: "Na₂CO₃",
    category: "Salts",
    state: "Aqueous",
    color: "clear",
    description: "An alkaline salt also called washing soda.",
    uses: "Water softening and precipitation studies.",
    properties: "Contains carbonate ions.",
    hazard: "Caution",
  },
  {
    id: "copper",
    name: "Copper",
    formula: "Cu",
    category: "Metals",
    state: "Solid",
    color: "copper",
    description: "A reddish-brown metal less reactive than hydrogen.",
    uses: "Electrical wiring and reactivity comparisons.",
    properties: "Does not displace hydrogen from dilute non-oxidizing hydrochloric acid.",
    hazard: "Caution",
  },
  {
    id: "sulfur",
    name: "Sulfur",
    formula: "S",
    category: "Non-metals",
    state: "Solid",
    color: "yellow",
    description: "A yellow non-metal.",
    uses: "Learning about elements and compounds.",
    properties: "Combining with iron needs initiation; not predicted by simple mixing.",
    hazard: "Caution",
  },
];
export type Reaction = {
  id: string;
  name: string;
  reactants: string[];
  status: "Reaction occurs" | "No observable reaction" | "Condition-dependent";
  equation: string;
  products: { name: string; formula: string }[];
  type: string;
  explanation: string;
  science: string;
  observations: string[];
  thermal: string;
  hazard: "Lower hazard" | "Caution required" | "High hazard";
  safety: string;
  condition: string;
  visual: "clear" | "bubbles" | "precipitate" | "copper" | "pink" | "fade" | "none";
  reference: string;
};
const ref = "OpenStax Chemistry 2e, sections 4.2–4.3 (reaction classes and aqueous chemistry).";
export const reactions: Reaction[] = [
  {
    id: "neutralization",
    name: "Acid–base neutralization",
    reactants: ["hcl", "naoh"],
    status: "Reaction occurs",
    equation: "HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)",
    products: [
      { name: "Sodium chloride", formula: "NaCl" },
      { name: "Water", formula: "H₂O" },
    ],
    type: "Neutralization",
    explanation:
      "The acid and base react to form water and dissolved salt. The solution stays colorless and releases heat. Its final pH depends on how much of each reactant is present.",
    science:
      "Hydrogen ions from the acid combine with hydroxide ions from the base: H⁺ + OH⁻ → H₂O. Sodium and chloride are spectator ions.",
    observations: ["Colorless solution", "Heat is released", "No gas or precipitate"],
    thermal: "Exothermic",
    hazard: "Caution required",
    safety:
      "Both reactants are corrosive. Heat and splashes may cause burns. Real work needs trained supervision, eye protection and appropriate laboratory controls.",
    condition: "Dilute aqueous solutions. Concentrations and proportions are not modeled.",
    visual: "clear",
    reference: ref,
  },
  {
    id: "vinegar",
    name: "Acid–bicarbonate reaction",
    reactants: ["acetic", "nahco3"],
    status: "Reaction occurs",
    equation: "CH₃COOH(aq) + NaHCO₃(s) → CH₃COONa(aq) + H₂O(l) + CO₂(g)",
    products: [
      { name: "Sodium acetate", formula: "CH₃COONa" },
      { name: "Water", formula: "H₂O" },
      { name: "Carbon dioxide", formula: "CO₂" },
    ],
    type: "Gas evolution",
    explanation:
      "The acid reacts with bicarbonate and carbon dioxide bubbles form. The remaining solution contains dissolved sodium acetate.",
    science:
      "Acid converts bicarbonate into carbonic acid, which decomposes into water and carbon dioxide. Dissolution and reaction both affect the measured temperature.",
    observations: ["Carbon dioxide bubbles", "May feel cooler", "Colorless solution"],
    thermal: "Typically net cooling in dilute educational mixtures; conditions matter",
    hazard: "Lower hazard",
    safety:
      "Lower hazard only for dilute educational materials under supervision. Gas can build pressure in a closed vessel. Avoid contact with eyes and never ingest laboratory materials.",
    condition: "Dilute aqueous acetic acid and solid sodium bicarbonate.",
    visual: "bubbles",
    reference: ref,
  },
  {
    id: "acid-carbonate",
    name: "Acid–carbonate gas evolution",
    reactants: ["hcl", "nahco3"],
    status: "Reaction occurs",
    equation: "HCl(aq) + NaHCO₃(s) → NaCl(aq) + H₂O(l) + CO₂(g)",
    products: [
      { name: "Sodium chloride", formula: "NaCl" },
      { name: "Water", formula: "H₂O" },
      { name: "Carbon dioxide", formula: "CO₂" },
    ],
    type: "Gas evolution",
    explanation: "Carbon dioxide bubbles form as the acid reacts with bicarbonate.",
    science:
      "Hydrogen ions react with bicarbonate; the resulting carbonic acid breaks down into water and carbon dioxide.",
    observations: ["Carbon dioxide bubbles", "Colorless solution"],
    thermal: "Net temperature change depends on concentration and dissolution",
    hazard: "Caution required",
    safety:
      "Hydrochloric acid is corrosive. Gas can create pressure. Appropriate supervision and laboratory controls are required.",
    condition: "Dilute acid and solid bicarbonate.",
    visual: "bubbles",
    reference: ref,
  },
  {
    id: "copper-precipitate",
    name: "Copper hydroxide precipitation",
    reactants: ["cuso4", "naoh"],
    status: "Reaction occurs",
    equation: "CuSO₄(aq) + 2NaOH(aq) → Cu(OH)₂(s) + Na₂SO₄(aq)",
    products: [
      { name: "Copper(II) hydroxide", formula: "Cu(OH)₂" },
      { name: "Sodium sulfate", formula: "Na₂SO₄" },
    ],
    type: "Precipitation · Double displacement",
    explanation:
      "A blue solid appears when the two solutions meet. This insoluble solid is called a precipitate.",
    science:
      "Copper(II) ions combine with hydroxide ions: Cu²⁺ + 2OH⁻ → Cu(OH)₂(s). Sodium and sulfate stay dissolved.",
    observations: ["Blue precipitate forms", "Solution becomes cloudy"],
    thermal: "Not modeled; no quantitative temperature prediction",
    hazard: "Caution required",
    safety:
      "Sodium hydroxide is corrosive. Copper compounds are harmful and hazardous to aquatic life. Waste needs professional disposal.",
    condition: "Aqueous copper(II) sulfate and sodium hydroxide.",
    visual: "precipitate",
    reference: ref,
  },
  {
    id: "silver",
    name: "Silver chloride precipitation",
    reactants: ["agno3", "nacl"],
    status: "Reaction occurs",
    equation: "AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)",
    products: [
      { name: "Silver chloride", formula: "AgCl" },
      { name: "Sodium nitrate", formula: "NaNO₃" },
    ],
    type: "Precipitation · Double displacement",
    explanation: "A white solid of silver chloride forms from two initially colorless solutions.",
    science: "Ag⁺ and Cl⁻ form insoluble AgCl. Sodium and nitrate remain spectator ions.",
    observations: ["White precipitate forms", "Cloudy mixture"],
    thermal: "Not modeled",
    hazard: "Caution required",
    safety:
      "Silver nitrate can damage eyes and stain skin. Silver-containing waste must be collected for professional disposal.",
    condition: "Aqueous salt solutions.",
    visual: "precipitate",
    reference: ref,
  },
  {
    id: "zinc",
    name: "Zinc displaces copper",
    reactants: ["zn", "cuso4"],
    status: "Reaction occurs",
    equation: "Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)",
    products: [
      { name: "Zinc sulfate", formula: "ZnSO₄" },
      { name: "Copper", formula: "Cu" },
    ],
    type: "Displacement · Redox",
    explanation:
      "Zinc replaces copper in the solution. Reddish-brown copper deposits form and the blue color fades as copper ions are removed.",
    science:
      "Zinc loses electrons while copper(II) ions gain them. Zinc is higher than copper in the reactivity series.",
    observations: ["Copper deposits form", "Blue color fades", "Heat may be released"],
    thermal: "Exothermic",
    hazard: "Caution required",
    safety:
      "Metal salt solutions are harmful. Use trained supervision and collect metal-containing waste; never dispose of it into drains.",
    condition: "Zinc metal in aqueous copper(II) sulfate; surface condition affects rate.",
    visual: "copper",
    reference: ref,
  },
  {
    id: "iron",
    name: "Iron displaces copper",
    reactants: ["fe", "cuso4"],
    status: "Reaction occurs",
    equation: "Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)",
    products: [
      { name: "Iron(II) sulfate", formula: "FeSO₄" },
      { name: "Copper", formula: "Cu" },
    ],
    type: "Displacement · Redox",
    explanation:
      "A copper coating forms on iron. The blue solution fades toward pale green as iron(II) ions form.",
    science:
      "Iron transfers electrons to copper(II) ions. Iron oxidizes to Fe²⁺ and Cu²⁺ reduces to copper metal.",
    observations: ["Reddish-brown copper deposit", "Blue shifts toward pale green"],
    thermal: "Exothermic",
    hazard: "Caution required",
    safety:
      "Metal salts are harmful and need professional waste disposal. Real observation requires laboratory supervision.",
    condition: "Iron metal and aqueous copper(II) sulfate.",
    visual: "copper",
    reference: ref,
  },
  {
    id: "calcium",
    name: "Calcium carbonate precipitation",
    reactants: ["cacl2", "na2co3"],
    status: "Reaction occurs",
    equation: "CaCl₂(aq) + Na₂CO₃(aq) → CaCO₃(s) + 2NaCl(aq)",
    products: [
      { name: "Calcium carbonate", formula: "CaCO₃" },
      { name: "Sodium chloride", formula: "NaCl" },
    ],
    type: "Precipitation · Double displacement",
    explanation: "Calcium carbonate appears as a white solid, making the mixture cloudy.",
    science: "Calcium ions and carbonate ions form an insoluble ionic solid.",
    observations: ["White precipitate", "Cloudy solution"],
    thermal: "Not modeled",
    hazard: "Caution required",
    safety:
      "Alkaline solutions can irritate eyes and skin. Real observation needs appropriate supervision.",
    condition: "Aqueous salt solutions.",
    visual: "precipitate",
    reference: ref,
  },
  {
    id: "no-reaction",
    name: "Copper and dilute hydrochloric acid",
    reactants: ["copper", "hcl"],
    status: "No observable reaction",
    equation: "No net reaction under the specified conditions",
    products: [],
    type: "No reaction",
    explanation:
      "Copper does not displace hydrogen from dilute, non-oxidizing hydrochloric acid under this simplified model.",
    science:
      "Copper is below hydrogen in the reactivity series. Oxidizing agents or dissolved oxygen can change the chemistry over time.",
    observations: ["No immediate observable change"],
    thermal: "No reaction-related heat predicted",
    hazard: "Caution required",
    safety: "No reaction does not mean no hazard. Hydrochloric acid remains corrosive.",
    condition:
      "Dilute non-oxidizing acid; no added oxidizer. Slow oxygen-dependent corrosion is outside this model.",
    visual: "none",
    reference: ref,
  },
  {
    id: "salts",
    name: "Mixing soluble salts",
    reactants: ["nacl", "cacl2"],
    status: "No observable reaction",
    equation: "No net ionic reaction",
    products: [],
    type: "No reaction",
    explanation:
      "The ions remain dissolved; no precipitate, gas or new weak electrolyte is expected.",
    science:
      "All possible salts in this mixture remain soluble under ordinary dilute aqueous conditions.",
    observations: ["Colorless solution", "No precipitate or gas expected"],
    thermal: "No reaction-related heat predicted",
    hazard: "Lower hazard",
    safety:
      "Lower hazard in dilute educational context only. Avoid eye contact and ingestion; use supervision.",
    condition: "Dilute aqueous solutions.",
    visual: "none",
    reference: ref,
  },
  {
    id: "peroxide",
    name: "Hydrogen peroxide decomposition",
    reactants: ["h2o2", "water"],
    status: "Condition-dependent",
    equation: "2H₂O₂(aq) → 2H₂O(l) + O₂(g)",
    products: [
      { name: "Water", formula: "H₂O" },
      { name: "Oxygen", formula: "O₂" },
    ],
    type: "Decomposition · Redox",
    explanation:
      "Hydrogen peroxide can decompose, but adding water alone does not guarantee a visible reaction. Its rate depends on light, impurities and catalysts.",
    science:
      "Peroxide oxygen is both oxidized and reduced. This record shows the balanced decomposition equation, not an immediate effect of dilution.",
    observations: [
      "No immediate bubbles guaranteed",
      "Oxygen possible only if decomposition proceeds",
    ],
    thermal: "Decomposition is exothermic; dilution is not modeled",
    hazard: "Caution required",
    safety:
      "Peroxide is an oxidizer; concentration changes its risk substantially. Oxygen can increase fire hazards. Laboratory controls are required.",
    condition: "No catalyst specified; rate and visible outcome cannot be determined.",
    visual: "none",
    reference: "OpenStax Chemistry 2e, chapters 4 and 12 (redox and kinetics).",
  },
];
export type Analysis = {
  status: string;
  reaction: Reaction | null;
  hazard: Reaction["hazard"];
  safety: string;
  explanation: string;
};
export function analyze(ids: string[]): Analysis {
  const unique = [...new Set(ids)];
  if (unique.includes("bleach") && unique.some((id) => ["hcl", "acetic", "ammonia"].includes(id)))
    return {
      status: "High-hazard combination",
      reaction: null,
      hazard: "High hazard",
      safety:
        "Never attempt as a school experiment. Hypochlorite mixed with acids can release toxic chlorine; with ammonia it can form toxic chloramines. Exact products depend on conditions. Professional controls are essential. No mixing instructions are provided.",
      explanation:
        "This combination is flagged for safety, not simulated. A simplified equation would hide important competing reactions.",
    };
  const reaction =
    reactions.find(
      (r) => r.reactants.length === unique.length && r.reactants.every((id) => unique.includes(id)),
    ) ?? null;
  if (reaction)
    return {
      status: reaction.status,
      reaction,
      hazard: reaction.hazard,
      safety: reaction.safety,
      explanation: reaction.explanation,
    };
  return {
    status: unique.length < 2 ? "Select at least two substances" : "Insufficient information",
    reaction: null,
    hazard: unique.some((id) => chemicals.find((c) => c.id === id)?.hazard === "High hazard")
      ? "High hazard"
      : "Caution required",
    safety:
      "An unsupported outcome is not evidence of safety. Hazards may depend on concentration, solvent and conditions. Do not attempt this mixture in a real laboratory.",
    explanation:
      "This exact combination is outside the curated reaction library. No products, equation or visual effects are predicted. Additional substances are never silently ignored.",
  };
}
export function reportText(ids: string[], a: Analysis): string {
  const r = a.reaction;
  return [
    "CHEMLAB · VIRTUAL EXPERIMENT REPORT",
    `Experiment: ${r?.name ?? "Unsupported combination"}`,
    `Reactants: ${ids
      .map((id) => {
        const c = chemicals.find((c) => c.id === id);
        return c ? `${c.name} (${c.formula})` : id;
      })
      .join(", ")}`,
    `Status: ${a.status}`,
    `Conditions: ${r?.condition ?? "Not specified; outcome cannot be established"}`,
    `Equation: ${r?.equation ?? "Not predicted"}`,
    `Products: ${r?.products.map((p) => `${p.name} (${p.formula})`).join(", ") || "None predicted"}`,
    `Reaction type: ${r?.type ?? "Undetermined"}`,
    `Explanation: ${a.explanation}`,
    `Science: ${r?.science ?? "Insufficient information"}`,
    `Observations: ${r?.observations.join("; ") ?? "Not predicted"}`,
    `Thermal behavior: ${r?.thermal ?? "Not predicted"}`,
    `Safety classification: ${a.hazard}`,
    `Safety: ${a.safety}`,
    `Conclusion: ${a.explanation}`,
    `Reference: ${r?.reference ?? "No matching curated record"}`,
    "Educational qualitative model only. Not a real-world experiment guide.",
  ].join("\n\n");
}
