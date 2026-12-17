import { firstTermsHoldOf } from '$lib/server/leadFirstTerms/firstTermsHold';
import { readToldAnswers } from '$lib/server/leadFirstTerms/readToldAnswers';
import { describeRunBeforeFirstTerms, type RunBeforeFirstTerms } from './describeRunBeforeFirstTerms';

/**
 * The walk of a run for a lead the first terms still hold back, drawn from its answers and what is public; null when
 * nothing holds the organisation back, so the run reads its systems as usual.
 */
export async function walkBeforeFirstTerms(organisation: { id: string; name: string }, run: RunBeforeFirstTerms): Promise<string | null> {
	const hold = await firstTermsHoldOf(organisation.id);
	if (hold === null) return null;
	const { company } = hold;
	const toldAnswers = await readToldAnswers(company.id);
	return describeRunBeforeFirstTerms({ organisation, hold, toldAnswers, run });
}
