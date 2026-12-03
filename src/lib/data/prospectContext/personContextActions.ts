import type { AddAnythingActions } from '$lib/components/addAnything/addAnything';

/** The form actions behind a person's Add anything box on their own page. */
export function personContextActions(personId: string): AddAnythingActions {
	return { text: '?/addPersonAnything', grant: '?/grantPersonFile', record: '?/recordPersonFile', idField: 'contextId', fields: { personId } };
}
