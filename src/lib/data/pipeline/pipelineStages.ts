import { isPostcodeDistrict } from '../postcodeDistricts';

/** Where a picked firm is on its way from picked to a meeting, in order; skipped firms are off the list. */
export const pipelineStages = {
	researching: 'researching',
	readyToSend: 'ready_to_send',
	sent: 'sent',
	replied: 'replied',
	meetingBooked: 'meeting_booked',
	skipped: 'skipped'
} as const;

export type PipelineStage = (typeof pipelineStages)[keyof typeof pipelineStages];

/** The stages the page shows as chips, in the order a firm moves through them. */
export const shownStages: PipelineStage[] = [
	pipelineStages.researching,
	pipelineStages.readyToSend,
	pipelineStages.sent,
	pipelineStages.replied,
	pipelineStages.meetingBooked
];

/** The tabs across the Pipeline: the stages in order, then the firms skipped off it. */
export const chipStages: PipelineStage[] = [...shownStages, pipelineStages.skipped];

export const pipelineStageLabels: Record<PipelineStage, string> = {
	[pipelineStages.researching]: 'Researching',
	[pipelineStages.readyToSend]: 'Ready to send',
	[pipelineStages.sent]: 'Sent',
	[pipelineStages.replied]: 'Replied',
	[pipelineStages.meetingBooked]: 'Meeting booked',
	[pipelineStages.skipped]: 'Skipped'
};

/** The stage a page opens on when none is asked for: the one where a person acts. */
export const openingStage = pipelineStages.readyToSend;

const everyStage = Object.values(pipelineStages) as string[];

export function isPipelineStage(value: string): value is PipelineStage {
	return everyStage.includes(value);
}

const narrowingParameter = 'from';
const districtSeparator = ',';

/** The districts the address narrows the Pipeline to; none when it names none, or names anything that is not a district. */
export function districtsAsked(url: URL): string[] {
	const asked = (url.searchParams.get(narrowingParameter) ?? '').split(districtSeparator).filter((district) => district !== '');
	return asked.every(isPostcodeDistrict) ? asked : [];
}

/** Where the Pipeline opens at a stage, with one firm's card open when a company number is given, narrowed to the firms picked from the districts given. */
export function pipelineHref(stage: PipelineStage, companyNumber: string | null = null, districts: string[] = []): string {
	const firm = companyNumber === null ? '' : `&firm=${encodeURIComponent(companyNumber)}`;
	const narrowing = districts.length === 0 ? '' : `&${narrowingParameter}=${districts.join(districtSeparator)}`;
	return `/clients/pipeline?stage=${stage}${firm}${narrowing}`;
}
