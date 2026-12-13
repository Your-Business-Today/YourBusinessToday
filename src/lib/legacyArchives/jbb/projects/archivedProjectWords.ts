/** The old portal's project stages by the number its export keeps, in the words its pages showed. */
export const projectStageNames: Record<string, string> = {
	'0': 'Lead',
	'1': 'Pre-Construction',
	'2': 'Procurement',
	'3': 'Mobilisation',
	'4': 'Live Delivery',
	'5': 'Close-Out',
	'6': 'Defects Period',
	'7': 'Completed',
	'8': 'On hold',
	'9': 'Concluded'
};

/** The Jewel companies a project was run by, by number, as the portal's Entity column shortened them. */
export const organisationShortCodes: Record<string, string> = { '0': 'JBB', '1': 'JPS', '2': 'JPF' };

/** The companies' full names, as the portal's settings named them. */
export const organisationNames: Record<string, string> = {
	'0': 'Jewel Bespoke Build',
	'1': 'Jewel Prestige',
	'2': 'Jewel Property Finance'
};

/** How often a project was valued, by number, in the portal's words. */
export const valuationCycleNames: Record<string, string> = {
	'0': 'Not set',
	'1': 'Every 2 weeks',
	'2': 'Every 4 weeks',
	'3': 'Monthly',
	'4': 'Every 3 weeks',
	'5': 'Monthly, last week'
};

export const ProjectStages = { onHold: '8', completed: '7', concluded: '9' } as const;

const finishedStages: readonly string[] = [ProjectStages.completed, ProjectStages.concluded];
const deliveryStages: readonly string[] = ['1', '2', '3', '4', '5', ProjectStages.onHold];
const defectsStage = '6';
const leadStage = '0';

const workRanks = { live: 0, defects: 1, lead: 2, finished: 3 } as const;

/** Whether the stage is a finished one: handed over, or its contract concluded. */
export function isFinishedStage(stage: string): boolean {
	return finishedStages.includes(stage);
}

/** Where a stage sits in the portal's work order: live work first, then defects, then leads, then finished jobs. */
export function workRankOf(stage: string): number {
	if (deliveryStages.includes(stage)) return workRanks.live;
	if (stage === defectsStage) return workRanks.defects;
	if (stage === leadStage) return workRanks.lead;
	return workRanks.finished;
}

/** A number the export kept, in the words given for it, or the number itself when the words are not known. */
export function wordsFor(names: Record<string, string>, kept: string): string {
	return names[kept] ?? kept;
}
