import { fail, type RequestEvent } from '@sveltejs/kit';
import { moveClientStage } from '$lib/server/clients/moveClientStage';
import { clientStageLabels, parseClientStage, validateClientStage } from '$lib/data/clientLifecycle';
import { registerOfStage } from '$lib/data/salesRegisters';
import { validateRecordId } from '$lib/data/isUuid';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { getClient } from '$lib/server/clients/getClient';
import { requireSalesSwitchedOn } from '$lib/server/salesPeople/requireSalesSwitchedOn';
import { describeWebsiteCheck } from '$lib/data/websiteCheck/websiteCheck';
import { refuseUnapprovedMove } from '$lib/server/clients/prospectApprovers';

/** Moves a record to another stage from either register; a record that signs, or falls back, changes register with it. */
export async function moveStageAction({ locals, request }: RequestEvent) {
	const user = await requireStaff(locals);
	const formData = await request.formData();
	const clientId = String(formData.get('clientId') ?? '');
	const requestedStage = String(formData.get('stage') ?? '');
	const refusal = validateRecordId('client', clientId) ?? validateClientStage(requestedStage);
	if (refusal !== null) return fail(400, { message: refusal });
	const client = await getClient(locals.supabase, clientId);
	if (client === null) return fail(404, { message: 'That record could not be found.' });
	await requireSalesSwitchedOn(locals, client.keptByOrganisationId);
	const stage = parseClientStage(requestedStage);
	const approvalRefusal = await refuseUnapprovedMove(locals.supabase, client, stage, user.id);
	if (approvalRefusal !== null) return fail(403, { message: approvalRefusal });
	const check = await moveClientStage(locals.supabase, client, stage, user.id);
	const register = registerOfStage(stage);
	const checkLine = check === null ? '' : ` ${describeWebsiteCheck(check)}.`;
	return { message: `Moved to ${clientStageLabels[stage]}. It is on ${register.title}.${checkLine}` };
}
