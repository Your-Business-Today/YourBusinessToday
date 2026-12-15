import { mapStage } from '$lib/data/workflowMap/workflowMap';
import { organisationDomainOf } from '$lib/server/businessBrain/organisationDomainOf';
import { organisationOwnPages } from '$lib/server/businessBrain/domainScope';
import { readBrainCheck } from '$lib/server/businessBrain/brainCheck/readBrainCheck';
import { readDomainPages } from '$lib/server/businessBrain/readDomainPages';
import { findLatestMapVersion } from '$lib/server/workflowMap/findLatestMapVersion';
import { refusalUntilFirstTermsAccepted } from '$lib/server/leadFirstTerms/firstTermsHold';
import { readConnectorsFound } from './readConnectorsFound';
import type { OnboardingStanding } from './onboardingSteps';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Where the organisation stands on every step of onboarding, read in one go. */
export async function readOnboardingStanding(supabase: SupabaseClient, organisationId: string): Promise<OnboardingStanding> {
	const [firstTermsRefusal, connectors, pages, before, aiFirst, candidates] = await Promise.all([
		refusalUntilFirstTermsAccepted(organisationId),
		readConnectorsFound(supabase, organisationId),
		readDomainPages(supabase, { organisationId, ...organisationOwnPages }),
		findLatestMapVersion(supabase, organisationId, mapStage.before),
		findLatestMapVersion(supabase, organisationId, mapStage.after),
		readBrainCheck(supabase, organisationId)
	]);
	return {
		firstTermsRefusal,
		connectors,
		hasDomain: organisationDomainOf(pages) !== null,
		hasBeforeMap: before !== null,
		hasAiFirstMap: aiFirst !== null,
		openCheckCandidateCount: candidates.length
	};
}
