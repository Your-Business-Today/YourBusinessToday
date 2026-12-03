import type { AddAnythingActions } from '$lib/components/addAnything/addAnything';

/** The form actions behind a firm's Add anything box, on the Pipeline and on the firm's own page. */
export function firmContextActions(companyNumber: string): AddAnythingActions {
	return { text: '?/addContext', grant: '?/grantContext', record: '?/recordContext', idField: 'contextId', fields: { companyNumber } };
}
