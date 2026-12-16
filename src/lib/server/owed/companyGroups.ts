import { getOrganisationsOfProjects } from '$lib/server/organisations/getOrganisationsOfProjects';
import { projectsAsksAreReadOn, type CompanyScope, type ScopedOrganisation } from './companyScope';
import type { NamedOrganisation } from '$lib/data/organisationNames';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Todo } from '$lib/server/todos/todoRecord';

export const underNoCompany = 'Projects under no company';

const noOrganisation: ScopedOrganisation = { id: null, name: underNoCompany };

/**
 * The scope split company by company, by the organisation each of its projects sits under, with
 * any other organisations named whose work reaches the list without a project; a scope already
 * narrowed to one company is its own single group.
 */
export async function splitByCompany(
	supabase: SupabaseClient,
	scope: CompanyScope,
	otherOrganisations: NamedOrganisation[] = []
): Promise<CompanyScope[]> {
	if (scope.organisation !== null) return [scope];
	const organisationByProject = await getOrganisationsOfProjects(supabase, projectsAsksAreReadOn(scope));
	const groups = groupsOf(scope, organisationByProject);
	return withOrganisations(groups, otherOrganisations).sort(byName);
}

/** The companies the to-dos on no project carry, for a list to give each its heading. */
export function companiesOfTodos(todos: Todo[]): NamedOrganisation[] {
	return todos.flatMap(({ organisationId, organisationName }) => {
		if (organisationId === null) return [];
		return [{ id: organisationId, name: organisationName ?? '' }];
	});
}

function groupsOf(scope: CompanyScope, organisationByProject: Map<string, NamedOrganisation | null>): CompanyScope[] {
	const { projectIds, onHoldProjectIds = [] } = scope;
	const organisationOf = (projectId: string) => organisationByProject.get(projectId) ?? noOrganisation;
	const organisations = projectsAsksAreReadOn(scope).map(organisationOf);
	const distinct = [...new Map(organisations.map((organisation) => [organisation.id, organisation])).values()];
	const isUnder = (organisation: ScopedOrganisation) => (projectId: string) => organisationOf(projectId).id === organisation.id;
	return distinct.map((organisation) => ({
		organisation,
		projectIds: projectIds.filter(isUnder(organisation)),
		onHoldProjectIds: onHoldProjectIds.filter(isUnder(organisation))
	}));
}

function withOrganisations(groups: CompanyScope[], organisations: NamedOrganisation[]): CompanyScope[] {
	const groupedIds = new Set(groups.map(organisationIdOf));
	const others = organisations.filter((organisation) => !groupedIds.has(organisation.id));
	const distinct = [...new Map(others.map((organisation) => [organisation.id, organisation])).values()];
	return [...groups, ...distinct.map((organisation) => ({ organisation, projectIds: [] }))];
}

function byName(left: CompanyScope, right: CompanyScope): number {
	const unnamedLast = Number(left.organisation === noOrganisation) - Number(right.organisation === noOrganisation);
	if (unnamedLast !== 0) return unnamedLast;
	return nameOf(left).localeCompare(nameOf(right));
}

function organisationIdOf(group: CompanyScope): string | null {
	const { organisation } = group;
	return organisation?.id ?? null;
}

function nameOf(group: CompanyScope): string {
	const { organisation } = group;
	return organisation?.name ?? '';
}
