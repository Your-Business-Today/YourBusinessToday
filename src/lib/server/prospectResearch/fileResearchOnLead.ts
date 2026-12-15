import type { SupabaseClient } from '@supabase/supabase-js';
import { researchPageOf } from '$lib/data/prospectResearch/researchPages';
import { ensureBusinessBrainPart } from '$lib/server/businessBrain/ensureBusinessBrainPart';
import { fileBusinessBrainPage, findBusinessBrainPage } from '$lib/server/businessBrain/fileBusinessBrainPage';
import { fileBusinessBrainSource } from '$lib/server/businessBrain/fileBusinessBrainSource';
import { validateBusinessBrainPage } from '$lib/server/businessBrain/validateBusinessBrainPage';
import { openLeadOrganisation } from '$lib/server/onboarding/openLeadOrganisation';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { isRefusal } from '$lib/server/portal/portalFormReading';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { readFindings } from './findingWriter';
import type { ProspectFinding } from '$lib/data/prospectResearch/prospectFinding';

/** A firm that has just joined the register as a lead, or was found there, and who put it there. */
export type LeadWithResearch = { clientId: string; companyNumber: string; actorAccountId: string };

type Filer = { service: SupabaseClient; organisationId: string; actorAccountId: string };

/**
 * Files what was found about a picked firm into its own brain as public pages, one per finding, opening the lead's
 * organisation for it with no press. Says how many pages it filed: none for a firm with no number or no research,
 * for a finding already filed, or where the organisation cannot be opened in the company's name.
 */
export async function fileResearchOnLead(lead: LeadWithResearch): Promise<number> {
	if (lead.companyNumber === '') return 0;
	const service = supabaseServiceClient();
	const findings = await findingsOf(service, lead.companyNumber);
	if (findings.length === 0) return 0;
	const { clientId, actorAccountId } = lead;
	const opened = await openLeadOrganisation({ clientId, organisationId: null, actorAccountId });
	if (isRefusal(opened)) return 0;
	const { organisation } = opened;
	const filer = { service, organisationId: organisation.id, actorAccountId };
	let filedCount = 0;
	for (const finding of findings) filedCount += await fileFinding(filer, finding);
	return filedCount;
}

async function findingsOf(service: SupabaseClient, companyNumber: string): Promise<ProspectFinding[]> {
	try {
		return await readFindings(service, companyNumber);
	} catch (failure) {
		if (isSchemaNotYetMigrated(failure)) return [];
		throw failure;
	}
}

/** One when the finding became a page, none when its page was there already or it does not fit a page. */
async function fileFinding({ service, organisationId, actorAccountId }: Filer, finding: ProspectFinding): Promise<number> {
	const page = validateBusinessBrainPage(researchPageOf(finding));
	if (typeof page === 'string') return 0;
	const partId = await ensureBusinessBrainPart(service, organisationId, page.part);
	const alreadyFiled = await findBusinessBrainPage(service, partId, page.slug);
	if (alreadyFiled !== null) return 0;
	const sourceId = await fileBusinessBrainSource(service, organisationId, page.source, actorAccountId);
	if (sourceId === null) return 0;
	const filing = await fileBusinessBrainPage(service, { organisationId, partId, sourceId }, page);
	return filing.isNew ? 1 : 0;
}
