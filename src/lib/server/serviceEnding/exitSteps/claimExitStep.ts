import type { SupabaseClient } from '@supabase/supabase-js';
import { emailDeliveries, type EmailDelivery } from '$lib/data/emailDelivery';
import { consultingMailbox } from '$lib/data/emailToSendRules';
import type { ExitStep, ExitStepEmailed } from '$lib/data/serviceEnding/exitSteps';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { renderServiceEndEmail } from '../serviceEndEmailHtml';
import { exitStepColumns, exitStepTable, parseExitStepRow, type ExitStepRow } from './exitStepRecord';
import type { ExitStepTaking } from './takeExitStep';

const alreadyTaken = '23505';

const undelivered: Record<Exclude<EmailDelivery, 'sent'>, string> = {
	skipped: 'Nothing was sent: email is not set up on this site, so the step is not recorded.',
	failed: 'The email could not be sent, so the step is not recorded. Try again later.'
};

/** Keeps the step, or answers null when it was already kept for this confirmation. */
export async function claimExitStep(service: SupabaseClient, row: Record<string, unknown>): Promise<ExitStep | null> {
	const { data, error } = await service.from(exitStepTable).insert(row).select(exitStepColumns).single();
	if (error?.code === alreadyTaken) return null;
	if (error !== null) throw error;
	return parseExitStepRow(data as unknown as ExitStepRow);
}

/** Emails the client the step's email, copied to consulting@, and notes when it went; a step that sends none is done. */
export async function deliverExitStep(service: SupabaseClient, step: ExitStep): Promise<ExitStepTaking> {
	if (step.email === null || step.recipientEmail === null) return { isTaken: true, step };
	const emailed = step as ExitStepEmailed;
	const delivery = await sendStepEmail(emailed);
	if (delivery !== emailDeliveries.sent) return releaseStep(service, step, undelivered[delivery]);
	const sentAt = new Date().toISOString();
	const { error } = await service.from(exitStepTable).update({ sent_at: sentAt }).eq('id', step.id);
	if (error !== null) throw error;
	return { isTaken: true, step: { ...step, sentAt } };
}

function sendStepEmail(step: ExitStepEmailed): Promise<EmailDelivery> {
	const email = step.email;
	const html = renderServiceEndEmail(email);
	return sendTransactionalEmail({ to: step.recipientEmail, subject: email.subject, html, bcc: consultingMailbox, replyTo: consultingMailbox });
}

async function releaseStep(service: SupabaseClient, step: ExitStep, reason: string): Promise<ExitStepTaking> {
	const { error } = await service.from(exitStepTable).delete().eq('id', step.id);
	if (error !== null) throw error;
	return { isTaken: false, reason };
}
