import type { PipelineCounts } from './pipelineCounts';
import type { PipelineStage } from './pipelineStages';
import type { ReadyRanking } from '../approachRanking/readyRanking';

/** One firm's row on the Pipeline: who it is, where it is, the line that says what is happening to it, and what it is ranked on while it is at Ready to send. */
export type PipelineRow = { companyNumber: string; name: string; stage: PipelineStage; line: string; ranking: ReadyRanking | null };

/** The Pipeline at one stage: the counts across the top and the firms at that stage, the newest picked first, or in ranked order at Ready to send. */
export type PipelineView = { stage: PipelineStage; counts: PipelineCounts; rows: PipelineRow[]; countAtStage: number };

/** The most firms one stage lists; the counts still say how many there are. */
export const mostRowsShown = 200;
