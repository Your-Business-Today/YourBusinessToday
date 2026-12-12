import { fail, type RequestEvent } from '@sveltejs/kit';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { readPositionsOf } from './contractPositionStore';
import { addContractPosition, changeContractPosition, removeContractPosition, startFromStarterPositions, type PositionContext } from './positionCommands';

type PositionPageRequest = RequestEvent<{ organisationId: string }>;

const badRequest = 400;

async function pagePositionContext({ locals, params }: PositionPageRequest): Promise<PositionContext> {
	const { user, organisation } = await requireOrganisationAccess(locals, params.organisationId);
	return { supabase: locals.supabase, organisationId: organisation.id, accountId: user.id };
}

function positionFormInput(form: FormData) {
	return { topic: form.get('topic'), stance: form.get('stance'), fallback: form.get('fallback') };
}

function answerAfter(refusal: string | null) {
	if (refusal === null) return {};
	return fail(badRequest, { message: `Not saved: ${refusal}.` });
}

async function addPosition(event: PositionPageRequest) {
	const context = await pagePositionContext(event);
	const form = await event.request.formData();
	return answerAfter(await addContractPosition(context, positionFormInput(form)));
}

async function changePosition(event: PositionPageRequest) {
	const context = await pagePositionContext(event);
	const form = await event.request.formData();
	const positionId = String(form.get('positionId') ?? '');
	return answerAfter(await changeContractPosition(context, positionId, positionFormInput(form)));
}

async function removePosition(event: PositionPageRequest) {
	const context = await pagePositionContext(event);
	const form = await event.request.formData();
	const positionId = String(form.get('positionId') ?? '');
	return answerAfter(await removeContractPosition(context, positionId));
}

async function useStarterPositions(event: PositionPageRequest) {
	const context = await pagePositionContext(event);
	return answerAfter(await startFromStarterPositions(context));
}

/** The positions page's doors: the same commands the connector's position actions run. */
export const positionPageActions = { addPosition, changePosition, removePosition, useStarterPositions };

/** The company's positions, as the signed-in person reaches it. */
export async function loadContractPositions(event: PositionPageRequest) {
	const { locals, params } = event;
	const { organisation } = await requireOrganisationAccess(locals, params.organisationId);
	const { supabase } = locals;
	const positions = await readPositionsOf(supabase, organisation.id);
	return { organisationId: organisation.id, organisationName: organisation.name, positions };
}
