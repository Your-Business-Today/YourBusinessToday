import type { SupabaseClient } from '@supabase/supabase-js';
import { writeExitStepEmail } from '$lib/data/serviceEnding/exitStepEmails';
import { wordingOf, type ServiceEndConfirmation } from '$lib/data/serviceEnding/serviceEndConfirmation';
import type { ServiceEndDates } from '$lib/data/serviceEnding/serviceEndDates';
import { getOrganisation } from '$lib/server/organisations/getOrganisation';
import type { ExitStepOrder } from './takeExitStep';

const formerOrganisation = 'your organisation';

/** The step's row as it is kept: its day, who took it, what was recorded, and the email to the confirmation's recipient. */
export async function exitStepRowOf(service: SupabaseClient, confirmation: ServiceEndConfirmation, order: ExitStepOrder): Promise<Record<string, unknown>> {
	const recipient = confirmation.recipient;
	const organisation = await getOrganisation(service, confirmation.organisationId);
	const addressee = { contactName: recipient?.name ?? '', organisationName: organisation?.name ?? formerOrganisation };
	const dates = confirmation.dates as ServiceEndDates;
	const email = writeExitStepEmail(order.kind, { addressee, dates, doneOn: order.today, detail: order.detail });
	return {
		confirmation_id: confirmation.id,
		organisation_id: confirmation.organisationId,
		kind: order.kind,
		done_on: order.today,
		done_by: order.takenBy,
		detail: order.detail,
		recipient_email: email === null ? null : (recipient?.email ?? null),
		subject: email?.subject ?? null,
		body: email === null ? null : wordingOf(email)
	};
}
