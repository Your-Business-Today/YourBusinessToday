import { brainCheckWords } from '$lib/data/brainCheck';
import { keepCheckCandidate } from '$lib/server/businessBrain/brainCheck/keepCheckCandidate';
import { readBrainCheck } from '$lib/server/businessBrain/brainCheck/readBrainCheck';
import { validateCheckKeep } from '$lib/server/businessBrain/brainCheck/validateCheckKeep';
import { describeBrainCheck } from './describeBrainCheck';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

/** The walk a person's Claude follows to settle what the site found across the brain's pages. It changes nothing. */
export async function startBrainCheck(caller: McpCaller, _input: Record<string, unknown>, organisation: Organisation): Promise<string> {
	return describeBrainCheck(organisation, await readBrainCheck(caller.supabase, organisation.id));
}

/** Keeps a page as it is against one kind of candidate, with the person's reason. */
export async function keepBrainCheckCandidate(caller: McpCaller, input: Record<string, unknown>, organisation: Organisation): Promise<string> {
	const keep = validateCheckKeep(input);
	if (typeof keep === 'string') return keep;
	const keeper = { organisationId: organisation.id, accountId: caller.accountId };
	const refusal = await keepCheckCandidate(caller.supabase, keeper, keep);
	return refusal ?? brainCheckWords.kept;
}
