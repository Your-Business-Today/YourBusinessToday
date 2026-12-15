import { describe, expect, it } from "vitest";
import { profitFiguresOf, type ProfitFacts } from "./profitRow";
import { profitScopeOf } from "./profitScope";
import { profitProjectsIn, type ProfitProject } from "./profitSelection";
import { profitTilesOf } from "./profitTiles";

const zeroFacts: ProfitFacts = {
  initialContractSum: 0,
  initialContractCosts: 0,
  netVariations: 0,
  certifiedToDate: 0,
  actualCostOfSales: 0,
  contractValue: 0,
  forecastCostOfSales: 0,
  worksComplete: 0,
  retentionOutstanding: 0,
  valueGivenUpAtConclusion: 0,
  retentionRelinquished: 0,
  budget: null,
  depositToRelease: 0,
};

const madeUpProject = (
  name: string,
  stage: string,
  certifiedToDate: number,
): ProfitProject => ({
  project: {
    projectId: name,
    reference: `MU-${name}`,
    name,
    stage,
    stageName: stage,
  },
  figures: profitFiguresOf({ ...zeroFacts, certifiedToDate }),
});

const rows = [
  madeUpProject("Alder", "4", 100),
  madeUpProject("Birch", "4", 500),
  madeUpProject("Cedar", "0", 900),
];

describe("which projects the Profit Summary shows", () => {
  it("opens on the live jobs, best current profit first", () => {
    expect(
      profitProjectsIn("live", rows).map(({ project }) => project.name),
    ).toEqual(["Birch", "Alder"]);
  });

  it("shows every job when asked", () => {
    expect(profitProjectsIn("every", rows)).toHaveLength(3);
    expect(profitScopeOf("every")).toBe("every");
    expect(profitScopeOf("anything")).toBe("live");
  });

  it("says no budget was keyed when none was", () => {
    const tiles = profitTilesOf(
      rows.map(({ project, figures }) => ({ name: project.name, figures })),
    );
    expect(tiles[0].figure).toBe("No budget");
  });
});
