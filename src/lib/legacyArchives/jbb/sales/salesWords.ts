import type { BadgeTone } from '$lib/components/site/badgeTones';
import { wordsFor } from '../projects/archivedProjectWords';

/** A strategy's status by the number the export keeps, as the portal compared it. */
export const StrategyStatuses = { draft: '0', active: '1', paused: '2', retired: '3' } as const;

/** A lead's stage by the number the export keeps, in the order a lead climbed the ladder. */
export const LeadStages = {
	newLead: '0',
	contacted: '1',
	engaged: '2',
	siteVisit: '3',
	proposal: '4',
	won: '5',
	lost: '6',
	nurture: '7'
} as const;

const audienceNames: Record<string, string> = {
	'0': 'Homeowners',
	'1': 'Architects',
	'2': 'Developers',
	'3': 'Landowners',
	'4': 'Referrers (agents, planners, trades)',
	'5': 'Past clients',
	'6': 'Other'
};
const channelNames: Record<string, string> = {
	'0': 'Post — letters and brochures',
	'1': 'Email',
	'2': 'Phone',
	'3': 'In person — door, office, site',
	'4': 'LinkedIn',
	'5': 'Social media',
	'6': 'Events and talks',
	'7': 'Partnerships and referrers',
	'8': 'Website and content',
	'9': 'Mixed'
};
const strategyStatusNames: Record<string, string> = { '0': 'Draft', '1': 'Active', '2': 'Paused', '3': 'Retired' };
const strategyStatusTones: Record<string, BadgeTone> = { '1': 'positive', '2': 'progress' };
const researchStatusNames: Record<string, string> = {
	'0': 'Not researched yet',
	'1': 'Research queued',
	'2': 'Claude was researching this strategy',
	'4': 'Research failed'
};
const leadStageNames: Record<string, string> = {
	'0': 'New',
	'1': 'Contacted',
	'2': 'Engaged',
	'3': 'Site visit',
	'4': 'Proposal',
	'5': 'Won',
	'6': 'Lost',
	'7': 'Nurture'
};
const leadStageTones: Record<string, BadgeTone> = { '2': 'progress', '3': 'progress', '4': 'progress', '5': 'positive', '6': 'negative' };

/** Who a strategy targeted, in the portal's words. */
export const audienceNameOf = (audience: string): string => wordsFor(audienceNames, audience);

/** How a strategy reached people, in the portal's words. */
export const channelNameOf = (channel: string): string => wordsFor(channelNames, channel);

/** A strategy's status, as its pill read it. */
export const strategyStatusNameOf = (status: string): string => wordsFor(strategyStatusNames, status);

/** The colour of a strategy's status pill. */
export const strategyStatusToneOf = (status: string): BadgeTone => strategyStatusTones[status] ?? 'neutral';

/** Where a strategy's AI research had got to, as its card said; none once it was complete. */
export const researchStatusNameOf = (status: string): string => researchStatusNames[status] ?? '';

/** A lead's stage, as its pill read it. */
export const leadStageNameOf = (stage: string): string => wordsFor(leadStageNames, stage);

/** The colour of a lead's stage pill. */
export const leadStageToneOf = (stage: string): BadgeTone => leadStageTones[stage] ?? 'neutral';
