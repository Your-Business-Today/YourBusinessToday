import type { SupabaseClient } from '@supabase/supabase-js';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { invitationEmailOf, reminderEmailOf } from './preOnboardingEmail';
import { readInvitationsToRemind, readInvitationsToSend, stampedOnSending, stampSending, type SendingStamp } from './invitationWriter';
import { readSuppressedCompanies } from '$lib/server/register/registerWriter';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import type { PreOnboardingInvitation } from '$lib/data/preOnboarding/preOnboardingInvitation';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';

const noMarker = '';

type Tally = { invited: number; reminded: number; withheld: number; failed: number; isEmailUnconfigured: boolean };

type Sending = { supabase: SupabaseClient; suppressed: Set<string>; tally: Tally };

type OneKind = { stamp: SendingStamp; emailOf: (toEmail: string, token: string) => TransactionalEmail; count: (tally: Tally) => void };

const invitations: OneKind = { stamp: stampedOnSending.invitation, emailOf: invitationEmailOf, count: (tally) => tally.invited++ };
const reminders: OneKind = { stamp: stampedOnSending.reminder, emailOf: reminderEmailOf, count: (tally) => tally.reminded++ };

/**
 * The daily run: emails the questions and the booking link to every firm whose reply was recorded, then the one
 * reminder to those that have not answered. A firm that asked us to stop since its reply is not written to.
 * An email that fails is tried again on the next run, since its date is stamped only once it has gone.
 */
export async function sendDuePreOnboarding(supabase: SupabaseClient): Promise<WatchOutcome> {
	const [toSend, toRemind, suppressed] = await Promise.all([readInvitationsToSend(supabase), readInvitationsToRemind(supabase, new Date()), readSuppressedCompanies(supabase)]);
	const sending = { supabase, suppressed, tally: { invited: 0, reminded: 0, withheld: 0, failed: 0, isEmailUnconfigured: false } };
	for (const invitation of toSend) await sendOne(sending, invitation, invitations);
	for (const invitation of toRemind) await sendOne(sending, invitation, reminders);
	const { tally } = sending;
	return { rowsWritten: tally.invited + tally.reminded, resumeMarker: noMarker, note: describeRun(tally), isFinished: true };
}

async function sendOne(sending: Sending, invitation: PreOnboardingInvitation, kind: OneKind): Promise<void> {
	const { tally } = sending;
	if (sending.suppressed.has(invitation.companyNumber)) return void tally.withheld++;
	if (tally.isEmailUnconfigured) return;
	const delivery = await sendTransactionalEmail(kind.emailOf(invitation.toEmail, invitation.token));
	if (delivery === emailDeliveries.skipped) return void (tally.isEmailUnconfigured = true);
	if (delivery === emailDeliveries.failed) return void tally.failed++;
	await stampSending(sending.supabase, invitation.id, kind.stamp);
	kind.count(tally);
}

function describeRun(tally: Tally): string {
	const counts = `${tally.invited} sent the questions, ${tally.reminded} reminded, ${tally.withheld} withheld, ${tally.failed} failed and left for the next run.`;
	return tally.isEmailUnconfigured ? `${counts} Email is not configured, so nothing could go.` : counts;
}
