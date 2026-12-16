import { validateIsoDate } from '$lib/data/books/isoDate';

/** The days the first terms give a lead, as Jeremy and Nigel agreed them: 60 to choose, 30 to delete, 90 to accept the terms. */
export const leadNoDays = { toChooseAfterRoadmap: 60, toDeleteAfterNo: 30, toAcceptFirstTerms: 90 } as const;

/** The four ways a lead comes to a No, as lead_data_deletions.route keeps them. */
export const leadNoRoutes = {
	quoteDeclined: 'quote_declined',
	toldUsNo: 'told_us_no',
	noChoiceIn60Days: 'no_choice_in_60_days',
	firstTermsNeverAccepted: 'first_terms_never_accepted'
} as const;

export type LeadNoRoute = (typeof leadNoRoutes)[keyof typeof leadNoRoutes];

/** How a lead told us No, as lead_refusals.how_told holds it. */
export const howToldLength = { minimum: 1, maximum: 500 } as const;

/** The names of the fields a No told to us is recorded by, on the lead's page and through the connector. */
export const leadRefusalFields = { toldOn: 'toldOn', howTold: 'howTold' } as const;

/** A lead's No told to us, as staff record it. */
export type LeadRefusal = { toldOn: string; howTold: string };

/** Why the No cannot be recorded as given, or null when it fits: a real day not after today, and how they told us. */
export function validateLeadRefusal(refusal: LeadRefusal, today: string): string | null {
	const { toldOn, howTold } = refusal;
	const dayRefusal = validateIsoDate('toldOn', toldOn);
	if (dayRefusal !== null) return dayRefusal;
	if (toldOn > today) return `toldOn is the day the lead told us, so it cannot be after today (${today}).`;
	const { length } = howTold;
	const isTooShort = length < howToldLength.minimum;
	if (isTooShort) return 'howTold says how the lead told us No, such as "phoned Jeremy".';
	const isTooLong = length > howToldLength.maximum;
	if (isTooLong) return `howTold is at most ${howToldLength.maximum} characters; ${length} were given.`;
	return null;
}
