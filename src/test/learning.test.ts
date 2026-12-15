import { describe, it, expect } from "vitest";
import { checkCoefficient, checkPrecipitationAnswer } from "@/lib/learning";
describe("Chemistry learning rules", () => {
  it("requires two sodium hydroxide units to balance copper hydroxide precipitation", () => {
    expect(checkCoefficient("2")).toBe(true);
    expect(checkCoefficient("1")).toBe(false);
    expect(checkCoefficient("")).toBe(false);
  });
  it("identifies solid formation as the sign of precipitation", () => {
    expect(checkPrecipitationAnswer("A solid forms in solution")).toBe(true);
    expect(checkPrecipitationAnswer("Every mixture changes color")).toBe(false);
  });
});
