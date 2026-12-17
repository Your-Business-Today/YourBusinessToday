import type { SupabaseClient } from '@supabase/supabase-js';
import { companyDetails } from '$lib/data/companyDetails';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { reachesOrganisation } from '$lib/data/organisationAccess';
import { whyNoBriefAt } from '$lib/data/morningBrief/briefSendingTime';
import { ukClockAt } from '$lib/data/ukClock';
import { isSittingDirector } from '$lib/server/boardroom/isSittingDirector';
import { resolveAccountStanding } from '$lib/server/mcp/resolveAccountStanding';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { getOrganisation } from '$lib/server/organisations/getOrganisation';
import { briefEmailOf } from './briefEmail';
import { readBriefEmailReaders, recordBriefSent, type BriefEmailReader } from './briefEmailChoice';
import { readMorningBrief } from './readMorningBrief';

/** What a knock did: how many briefs went, and a sentence for the run log. */
export type BriefSending = { sentCount: number; note: string };

const briefOutcomes = { sent: 'sent', notReached: 'not reached', notDelivered: 'not delivered' } as const;

type BriefOutcome = (typeof briefOutcomes)[keyof typeof briefOutcomes];

/** Reads and emails one director's brief as they may see it today; one who stood down or no longer reaches the organisation gets nothing. */
async function sendBriefTo(supabase: SupabaseClient, reader: BriefEmailReader, today: string): Promise<BriefOutcome> {
	const standing = await resolveAccountStanding(supabase, reader.accountId);
	const organisation = await getOrganisation(supabase, reader.organisationId);
	if (standing === null || organisation === null) return briefOutcomes.notReached;
	if (!reachesOrganisation(standing, organisation)) return briefOutcomes.notReached;
	const isDirector = await isSittingDirector(supabase, reader);
	if (!isDirector) return briefOutcomes.notReached;
	const brief = await readMorningBrief(supabase, { visitor: standing, organisation, today });
	const delivery = await sendTransactionalEmail(briefEmailOf(brief, { to: standing.email, siteOrigin: companyDetails.websiteUrl }));
	if (delivery !== emailDeliveries.sent) return briefOutcomes.notDelivered;
	await recordBriefSent(supabase, reader, today);
	return briefOutcomes.sent;
}

async function outcomeFor(supabase: SupabaseClient, reader: BriefEmailReader, today: string): Promise<BriefOutcome> {
	try {
		return await sendBriefTo(supabase, reader, today);
	} catch (failure) {
		console.error('Morning brief email failed', { organisationId: reader.organisationId, failure });
		return briefOutcomes.notDelivered;
	}
}

function countOf(outcomes: BriefOutcome[], outcome: BriefOutcome): number {
	return outcomes.filter((each) => each === outcome).length;
}

function noteOf(outcomes: BriefOutcome[], today: string): string {
	const sent = countOf(outcomes, briefOutcomes.sent);
	const notReached = countOf(outcomes, briefOutcomes.notReached);
	const notDelivered = countOf(outcomes, briefOutcomes.notDelivered);
	return `${sent} morning briefs went for ${today}; ${notReached} readers no longer sit on its board or reach their organisation; ${notDelivered} did not go, so the next knock tries again.`;
}

/** From seven each morning, emails each sitting director who chose it their brief, once a day; any other knock says why it sent nothing. */
export async function sendDueMorningBriefs(supabase: SupabaseClient, now: Date): Promise<BriefSending> {
	const reason = whyNoBriefAt(now);
	if (reason !== null) return { sentCount: 0, note: reason };
	const today = ukClockAt(now).date;
	const readers = await readBriefEmailReaders(supabase);
	const due = readers.filter((reader) => reader.lastSentOn !== today);
	if (due.length === 0) return { sentCount: 0, note: `Every morning brief chosen for ${today} has gone, or nobody has chosen one.` };
	const outcomes: BriefOutcome[] = [];
	for (const reader of due) outcomes.push(await outcomeFor(supabase, reader, today));
	return { sentCount: countOf(outcomes, briefOutcomes.sent), note: noteOf(outcomes, today) };
}
