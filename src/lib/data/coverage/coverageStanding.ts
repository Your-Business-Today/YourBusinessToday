import { formatBritishDate } from '$lib/data/britishDate';

/** When a district's full read of accounts began, finished and was last asked for; null for what has not happened yet. */
export type DistrictCover = { coverStartedAt: string | null; coveredAt: string | null; coverAskedAt: string | null };

export const coverageStandings = { notStarted: 'not_started', inProgress: 'in_progress', covered: 'covered' } as const;

export type CoverageStandingKind = (typeof coverageStandings)[keyof typeof coverageStandings];

/** Where a piece of ground stands, and the day it was covered when it has been. */
export type CoverageStanding = { kind: CoverageStandingKind; coveredOn: string | null };

export const notStartedStanding: CoverageStanding = { kind: coverageStandings.notStarted, coveredOn: null };

export function standingOfDistrict(cover: DistrictCover): CoverageStanding {
	if (cover.coveredAt !== null) return { kind: coverageStandings.covered, coveredOn: cover.coveredAt };
	if (cover.coverStartedAt !== null) return { kind: coverageStandings.inProgress, coveredOn: null };
	return notStartedStanding;
}

/** A territory is covered once every district is, on the day the last one was; under way once any district has begun. */
export function standingOfTerritory(districts: CoverageStanding[]): CoverageStanding {
	const kinds = districts.map((district) => district.kind);
	const isAllCovered = kinds.length > 0 && kinds.every((kind) => kind === coverageStandings.covered);
	if (isAllCovered) return { kind: coverageStandings.covered, coveredOn: latestOf(districts) };
	const isAnyBegun = kinds.some((kind) => kind !== coverageStandings.notStarted);
	return isAnyBegun ? { kind: coverageStandings.inProgress, coveredOn: null } : notStartedStanding;
}

function latestOf(districts: CoverageStanding[]): string | null {
	const days = districts.flatMap((district) => (district.coveredOn === null ? [] : [district.coveredOn]));
	return days.sort().at(-1) ?? null;
}

const standingWords: Record<CoverageStandingKind, string> = {
	[coverageStandings.notStarted]: 'Not started',
	[coverageStandings.inProgress]: 'In progress',
	[coverageStandings.covered]: 'Covered'
};

export function describeStanding(standing: CoverageStanding): string {
	const words = standingWords[standing.kind];
	return standing.coveredOn === null ? words : `${words} ${formatBritishDate(standing.coveredOn)}`;
}
