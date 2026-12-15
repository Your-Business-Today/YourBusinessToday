import type { BadgeTone } from '$lib/components/site/badgeTones';
import { wordsFor } from '../projects/archivedProjectWords';

const sourceNames: Record<string, string> = {
	'0': 'Sales strategy',
	'1': 'Inbound enquiry',
	'2': 'Referral',
	'3': 'Architect introduction',
	'4': 'Repeat client',
	'5': 'Added by hand'
};

const prospectKindNames: Record<string, string> = {
	'0': 'Homeowner',
	'1': 'Architect',
	'2': 'Developer',
	'3': 'Landowner',
	'4': 'Business',
	'5': 'Other'
};

const estimateStatusNames: Record<string, string> = { '0': 'Received', '1': 'Pricing', '2': 'Submitted', '3': 'Won', '4': 'Lost' };
const estimateStatusTones: Record<string, BadgeTone> = { '0': 'warning', '1': 'progress', '2': 'progress', '3': 'positive', '4': 'negative' };
const proposalStatusNames: Record<string, string> = { '0': 'Draft', '1': 'Sent', '2': 'Accepted', '3': 'Declined', '4': 'Superseded' };

/** The estimate status the pipeline leaves out of a lead's value. */
export const lostEstimateStatus = '4';

/** How a lead was found, in the portal's words. */
export const sourceNameOf = (source: string): string => wordsFor(sourceNames, source);

/** The kind of prospect, in the portal's words. */
export const prospectKindNameOf = (kind: string): string => wordsFor(prospectKindNames, kind);

/** An estimate's status, as its pill read it. */
export const estimateStatusNameOf = (status: string): string => wordsFor(estimateStatusNames, status);

/** The colour of an estimate's status pill. */
export const estimateStatusToneOf = (status: string): BadgeTone => estimateStatusTones[status] ?? 'neutral';

/** A proposal's status, in the portal's words. */
export const proposalStatusNameOf = (status: string): string => wordsFor(proposalStatusNames, status);
