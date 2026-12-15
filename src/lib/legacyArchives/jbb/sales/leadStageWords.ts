import type { BadgeTone } from '$lib/components/site/badgeTones';
import { wordsFor } from '../projects/archivedProjectWords';

/** The lead stages by the number the portal's export keeps, named for comparing. */
export const LeadStages = {
	new: '0',
	contacted: '1',
	engaged: '2',
	siteVisit: '3',
	proposal: '4',
	won: '5',
	lost: '6',
	nurture: '7'
} as const;

/** The ladder in the order a lead climbs it, then the outcomes, as the portal drew it. */
export const stageLadder: readonly string[] = Object.values(LeadStages);

/** The stages still being worked: not Won, Lost or parked in Nurture. */
export const openStages: readonly string[] = [LeadStages.new, LeadStages.contacted, LeadStages.engaged, LeadStages.siteVisit, LeadStages.proposal];

const stageNames: Record<string, string> = {
	'0': 'New',
	'1': 'Contacted',
	'2': 'Engaged',
	'3': 'Site visit',
	'4': 'Proposal',
	'5': 'Won',
	'6': 'Lost',
	'7': 'Nurture'
};

const stageMeanings: Record<string, string> = {
	'0': 'Found or received — nobody has spoken to them yet.',
	'1': 'We have reached out; no reply or conversation yet.',
	'2': 'They are talking to us about a possible project.',
	'3': 'A visit is booked or has happened.',
	'4': 'A proposal or budget has gone to them.',
	'5': 'They have chosen Jewel — a client and a project exist.',
	'6': 'Not going ahead with us.',
	'7': 'Not now, but worth keeping in touch with.'
};

const stageTones: Record<string, BadgeTone> = { '2': 'progress', '3': 'progress', '4': 'progress', '5': 'positive', '6': 'negative' };

/** How likely a lead at each open stage was to be won, as the portal weighted its pipeline. */
export const stageWeights: Record<string, number> = { '0': 0.1, '1': 0.2, '2': 0.4, '3': 0.6, '4': 0.8 };

/** A stage in the portal's words. */
export const stageNameOf = (stage: string): string => wordsFor(stageNames, stage);

/** The line the portal put beside a stage. */
export const stageMeaningOf = (stage: string): string => stageMeanings[stage] ?? '';

/** The colour of a stage's pill. */
export const stageToneOf = (stage: string): BadgeTone => stageTones[stage] ?? 'neutral';

/** Whether a stage is still being worked. */
export const isOpenStage = (stage: string): boolean => openStages.includes(stage);
