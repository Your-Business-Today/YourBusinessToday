import { fail } from '@sveltejs/kit';
import { readDocumentForm } from './readDocumentForm';
import { validateDocumentGiven } from '$lib/projectDocuments/validateDocumentGiven';

const badRequest = 400;

/** The document a page's form gives, each value checked against its column, or the page's refusal saying why it was not added. */
export async function documentGivenOnPage(request: Request) {
	const given = validateDocumentGiven(readDocumentForm(await request.formData()));
	if (typeof given === 'string') return fail(badRequest, { message: `Not added: ${given}.` });
	return given;
}
