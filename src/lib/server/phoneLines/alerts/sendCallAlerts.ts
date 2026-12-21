import type { SupabaseClient } from '@supabase/supabase-js';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { callAlertsDue, type LineAlert } from '$lib/data/phoneLines/alerts/callAlertPlan';
import { callAlertSubject, callAlertText } from '$lib/data/phoneLines/alerts/callAlertWords';
import { ukClockAt } from '$lib/data/ukClock';
import { callFailuresHref } from '$lib/components/organisations/organisationPages';
import { portalAddress } from '$lib/portal/portalAddress';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { readLineDays } from './readLineDays';

const alertSender = '"YBT phone lines" <calls@yourbusiness.today>';
const alertKinds = { failedCall: 'failed_call', quietDay: 'quiet_day' } as const;

/** What one run of the alerts did: how many emails went, and a line on each that did not. */
export type CallAlerting = { sentCount: number; notes: string[] };

async function recordAlert(service: SupabaseClient, alert: LineAlert, now: Date): Promise<void> {
	const shared = { phone_line_id: alert.line.lineId, sent_to: alert.line.mailbox };
	const failedRows = alert.failedCalls.map((call) => ({ ...shared, kind: alertKinds.failedCall, call_id: call.id }));
	const quietRows = alert.isQuiet ? [{ ...shared, kind: alertKinds.quietDay, quiet_day: ukClockAt(now).date }] : [];
	const { error } = await service.from('phone_line_call_alerts').insert([...failedRows, ...quietRows]);
	if (error) throw error;
}

async function sendAlert(service: SupabaseClient, alert: LineAlert, now: Date): Promise<string | null> {
	const callsPage = `${portalAddress.origin}${callFailuresHref(alert.line.organisationId)}`;
	const email = { from: alertSender, to: alert.line.mailbox, subject: callAlertSubject(alert), text: callAlertText(alert, callsPage) };
	const delivery = await sendTransactionalEmail(email);
	if (delivery !== emailDeliveries.sent) return `line ${alert.line.lineCode}: alert ${delivery}, told again next run`;
	await recordAlert(service, alert, now);
	return null;
}

/**
 * Emails each line's mailbox the same day when a call to it failed or it took no call all working day, once each. An
 * alert that cannot be sent is not recorded, so the next run tells it. Answers how many went.
 */
export async function sendCallAlerts(service: SupabaseClient, now: Date): Promise<CallAlerting> {
	const alerts = callAlertsDue(await readLineDays(service, now), now);
	const outcomes = await Promise.all(alerts.map((alert) => sendAlert(service, alert, now)));
	const notes = outcomes.filter((note): note is string => note !== null);
	return { sentCount: alerts.length - notes.length, notes };
}
