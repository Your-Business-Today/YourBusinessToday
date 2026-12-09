import { error } from '@sveltejs/kit';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import type { LayoutServerLoad } from './$types';

const notFound = 404;

/** A product's brand is read over its organisation's, so it opens only where the organisation's Brand is on for the person. */
export const load: LayoutServerLoad = async ({ locals, params }) => {
	const { project } = await requireProjectAccess(locals, params.projectId);
	const { organisationId } = project;
	if (organisationId === null) error(notFound, 'A project under no organisation has no brand of its own');
	const { organisation } = await requireOrganisationModule(locals, organisationId, 'brand');
	return { project, brandOrganisation: { id: organisation.id, name: organisation.name } };
};
