import type { SupabaseClient } from '@supabase/supabase-js';
import { findFirmWrittenTo, getDraftAddressee, replaceDraftWording } from './approachRedraftWriter';
import { formatBritishDate } from '$lib/data/britishDate';
import { readFirmsToCover } from '$lib/server/prospectLinks/readLinkGroups';
import { researchGap } from '$lib/server/prospectResearch/researchGap';
import { takeOutDraftsTo } from './approachWriter';
import { greetingRefusal } from '$lib/data/approaches/approachGreeting';
import type { ApproachRedraft } from './validateApproachRedraft';

export const notWaitingToGo = 'That email is not waiting to go any more: it was sent, or its firm was skipped. Nothing was changed.';

/** What a redraft did: the linked firms the email is now regarding, and how many unsent emails to them it took the place of. */
export type Redrafted = { coveredCompanyNumbers: string[]; draftsTakenOut: number };

/**
 * Replaces a draft's wording, regarding every firm its own is linked with, and takes out any unsent email to those
 * firms, so the group has one. Refused until its firm's five findings are kept, when its greeting names someone the
 * address does not, and when a linked firm has been written to already. Answers what it did, or the refusal.
 */
export async function redraftApproach(supabase: SupabaseClient, redraft: ApproachRedraft, redraftedBy: string): Promise<Redrafted | string> {
	const addressee = await getDraftAddressee(supabase, redraft.approachId);
	if (addressee === null) return notWaitingToGo;
	const greetingMisfit = greetingRefusal(redraft.body, addressee.toEmail);
	if (greetingMisfit !== null) return greetingMisfit;
	const { companyNumber } = addressee;
	const gap = await researchGap(supabase, companyNumber);
	if (gap !== null) return gap;
	const coveredCompanyNumbers = await readFirmsToCover(supabase, companyNumber);
	const writtenTo = await findFirmWrittenTo(supabase, coveredCompanyNumbers);
	if (writtenTo !== null) return linkedFirmWrittenTo(writtenTo);
	const isReplaced = await replaceDraftWording(supabase, redraft, coveredCompanyNumbers, redraftedBy);
	if (!isReplaced) return notWaitingToGo;
	return { coveredCompanyNumbers, draftsTakenOut: await takeOutDraftsTo(supabase, coveredCompanyNumbers) };
}

function linkedFirmWrittenTo({ companyNumber, sentAt }: { companyNumber: string; sentAt: string }): string {
	return (
		`This firm is linked with ${companyNumber}, which was written to on ${formatBritishDate(sentAt)}: they are one business, ` +
		'so no second email goes. unlink_prospects when they are not the same business. Nothing was changed.'
	);
}
