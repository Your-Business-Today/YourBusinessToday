import { pipelineStages, shownStages, type PipelineStage } from './pipelineStages';

/** How many firms sit at each stage, and how many meetings fall in the week ahead. */
export type PipelineCounts = { byStage: Record<PipelineStage, number>; meetingsThisWeek: number };

const oneWeek = 7 * 24 * 60 * 60 * 1000;

/** How many firms are at each stage, every stage named even when none is there. */
export function countStages(stages: PipelineStage[]): Record<PipelineStage, number> {
	const byStage = Object.fromEntries(Object.values(pipelineStages).map((stage) => [stage, 0])) as Record<PipelineStage, number>;
	for (const stage of stages) byStage[stage] += 1;
	return byStage;
}

/** How many of the meetings booked fall from now to a week from now. */
export function countMeetingsThisWeek(meetingTimes: string[], now: Date): number {
	const start = now.getTime();
	return meetingTimes.filter((meetingAt) => {
		const at = new Date(meetingAt).getTime();
		return at >= start && at < start + oneWeek;
	}).length;
}

/** The line above the chips: "12 ready to send · 3 replies · 1 meeting booked this week". */
export function pipelineSummary(counts: PipelineCounts): string {
	const ready = `${counts.byStage[pipelineStages.readyToSend]} ready to send`;
	const replies = `${counts.byStage[pipelineStages.replied]} waiting after a reply`;
	const meetings = `${counts.meetingsThisWeek} meeting(s) in the week ahead`;
	return [ready, replies, meetings].join(' · ');
}

/** The counts a Claude reads, stage by stage in order. */
export function describeCounts(counts: PipelineCounts, labels: Record<PipelineStage, string>): string {
	const shown = shownStages.map((stage) => `${labels[stage]} ${counts.byStage[stage]}`);
	return `${shown.join(', ')}; skipped ${counts.byStage[pipelineStages.skipped]}.`;
}
