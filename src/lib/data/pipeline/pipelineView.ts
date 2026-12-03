import type { PipelineCounts } from './pipelineCounts';
import type { PipelineStage } from './pipelineStages';

/** One firm's row on the Pipeline: who it is, where it is and the line that says what is happening to it. */
export type PipelineRow = { companyNumber: string; name: string; stage: PipelineStage; line: string };

/** The Pipeline at one stage: the counts across the top and the firms at that stage, the newest picked first. */
export type PipelineView = { stage: PipelineStage; counts: PipelineCounts; rows: PipelineRow[]; countAtStage: number };

/** The most firms one stage lists; the counts still say how many there are. */
export const mostRowsShown = 200;
