import type { PipelineCounts } from './pipelineCounts';
import type { PipelineStage } from './pipelineStages';
import type { ReadyRanking } from '../approachRanking/readyRanking';

/** One firm's row on the Pipeline: who it is, where it is, the line that says what is happening to it, the district it was picked from and when, its fit out of 5 once its summary is kept, and what it is ranked on while it is at Ready to send. */
export type PipelineRow = { companyNumber: string; name: string; stage: PipelineStage; line: string; pickedFrom: string; fit: number | null; ranking: ReadyRanking | null };

/** The Pipeline at one stage: the counts across the top and the firms at that stage, the newest picked first, the best fit first at Researching, or in ranked order at Ready to send; all of it only the firms picked from some districts when it is narrowed. */
export type PipelineView = { stage: PipelineStage; counts: PipelineCounts; rows: PipelineRow[]; countAtStage: number; narrowing: PipelineNarrowing | null };

/** The districts a narrowed Pipeline shows the picked firms of, and how many firms that is across every stage. */
export type PipelineNarrowing = { districts: string[]; pickedCount: number };

/** The most firms one stage lists; the counts still say how many there are. */
export const mostRowsShown = 200;
