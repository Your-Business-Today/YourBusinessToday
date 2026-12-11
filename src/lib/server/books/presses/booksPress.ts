import { fail, redirect, type RequestEvent } from '@sveltejs/kit';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { pressAnswerOf } from './pressAnswer';
import { pressConnectorAction, runPress, type BooksPress } from './pressConnectorAction';

export type PressEvent = Pick<RequestEvent, 'locals' | 'params' | 'request'>;

type FieldsReader = (form: FormData, params: Partial<Record<string, string>>) => Record<string, unknown> | string;

/** A press on an Accounts page: the connector action it runs, and how its form becomes that action's input or why it cannot. */
export type BooksPressDefinition = { actionName: string; fieldsOf: FieldsReader };

const httpBadRequest = 400;
const httpSeeOther = 303;

/**
 * The press the signed-in person made, once the Accounts gate has let them in, ready to run as the connector runs it, or
 * why the form could not be read.
 */
export async function readBooksPress({ locals, params, request }: PressEvent, definition: BooksPressDefinition): Promise<BooksPress | string> {
	const organisationId = params.organisationId ?? '';
	const { user } = await requireOrganisationModule(locals, organisationId, 'books');
	const fields = definition.fieldsOf(await request.formData(), params);
	if (typeof fields === 'string') return fields;
	return { accountId: user.id, organisationId, actionName: definition.actionName, fields };
}

/** A page's form action that runs one press as the connector does and answers with its sentence or its refusal. */
export function pressing(definition: BooksPressDefinition) {
	return async (event: PressEvent) => {
		const press = await readBooksPress(event, definition);
		if (typeof press === 'string') return fail(httpBadRequest, { message: press });
		return pressConnectorAction(press);
	};
}

/** A form action that runs the press as the connector does, then goes back to the list the new record shows on. */
export function pressingThenListing(definition: BooksPressDefinition, listPathOf: (organisationId: string) => string) {
	return async (event: PressEvent) => {
		const press = await readBooksPress(event, definition);
		if (typeof press === 'string') return fail(httpBadRequest, { message: press });
		const { isRefused, message } = pressAnswerOf(await runPress(press));
		if (isRefused) return fail(httpBadRequest, { message });
		redirect(httpSeeOther, listPathOf(press.organisationId));
	};
}
