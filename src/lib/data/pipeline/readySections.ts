import type { PipelineRow } from './pipelineView';
import type { ReadyRanking } from '../approachRanking/readyRanking';

/** A firm at Ready to send with the ranking it is listed by. */
export type RankedRow = { row: PipelineRow; ranking: ReadyRanking };

/** Ready to send in its two parts, each in ranked order: the emails a person has lined up to go, and the drafts still waiting for one. */
export type ReadySections = { linedUp: RankedRow[]; drafted: RankedRow[] };

export function readySectionsOf(rows: PipelineRow[]): ReadySections {
	const ranked = rows.flatMap((row) => (row.ranking === null ? [] : [{ row, ranking: row.ranking }]));
	return { linedUp: ranked.filter(({ ranking }) => ranking.isLinedUp), drafted: ranked.filter(({ ranking }) => !ranking.isLinedUp) };
}

/** The rows as Ready to send lists them: the lined up emails first, then the drafts, so stepping follows the list. */
export function linedUpFirst(rows: PipelineRow[]): PipelineRow[] {
	const { linedUp, drafted } = readySectionsOf(rows);
	return [...linedUp, ...drafted].map(({ row }) => row);
}
