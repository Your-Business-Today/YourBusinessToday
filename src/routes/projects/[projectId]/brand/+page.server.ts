import { error } from '@sveltejs/kit';
import { readProductBrand } from '$lib/server/brandKits/readProductBrand';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import type { PageServerLoad } from './$types';

const notFound = 404;

/** A product's Brand tab: its own brand over its organisation's. A project under no organisation has no brand to read over. */
export const load: PageServerLoad = async ({ locals, params }) => {
	const { project } = await requireProjectAccess(locals, params.projectId);
	const { organisationId } = project;
	if (organisationId === null) error(notFound, 'A project under no organisation has no brand of its own');
	const brand = await readProductBrand(locals, { id: project.id, name: project.name }, organisationId);
	return { project, brand };
};
