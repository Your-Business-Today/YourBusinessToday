/** The field that names one company: on the connector's lists, and in the address of the site's. */
export const companyFieldName = 'organisationId';

/** A company a person can narrow their lists to. */
export type CompanyChoice = { id: string; name: string };

/** The companies a person can choose between, and the one the list shows, or null for every company. */
export type CompanyFilter = { companies: CompanyChoice[]; chosenId: string | null };

export const projectsPath = '/projects';

export function companyFilterOf(companies: CompanyChoice[], chosen: { id: string | null } | null): CompanyFilter {
	const choices = companies.map(({ id, name }) => ({ id, name }));
	return { companies: choices, chosenId: chosen?.id ?? null };
}

/** A choice is worth offering only between two companies or more. */
export function hasCompaniesToChoose(filter: CompanyFilter): boolean {
	const { companies } = filter;
	return companies.length > 1;
}

/** The address of a page narrowed to one company, which keeps the choice in a bookmark. */
export function companyHrefOn(path: string, company: CompanyChoice): string {
	const query = new URLSearchParams({ [companyFieldName]: company.id });
	return `${path}?${query}`;
}

/** The address of the projects page narrowed to one company. */
export function projectsHrefFor(company: CompanyChoice): string {
	return companyHrefOn(projectsPath, company);
}
