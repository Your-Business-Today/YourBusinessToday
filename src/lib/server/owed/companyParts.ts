import { isTodoOfScopeCompany, type CompanyScope, type ScopedOrganisation, type TodoCompanyPlace } from './companyScope';

/** One company's share of a list: the company, and the part of the list that is its work. */
export type CompanyPart<Share> = { organisation: ScopedOrganisation; share: Share };

/** The list cut company by company, keeping only the companies with something in it. */
export function companyParts<Share>(
	whole: Share,
	groups: CompanyScope[],
	within: (whole: Share, scope: CompanyScope) => Share,
	countIn: (share: Share) => number
): CompanyPart<Share>[] {
	return groups.flatMap(({ organisation, projectIds }) => {
		if (organisation === null) return [];
		const share = within(whole, { organisation, projectIds });
		return countIn(share) === 0 ? [] : [{ organisation, share }];
	});
}

/** The to-dos that are none of the companies': the ones with neither a project nor a company, among them. */
export function todosOnNoCompany<Todo extends TodoCompanyPlace>(todos: Todo[], groups: CompanyScope[]): Todo[] {
	return todos.filter((todo) => !groups.some((group) => isTodoOfScopeCompany(todo, group)));
}

const fewestCompaniesToGroup = 2;

/** Whether a list holds the work of more than one company, and so is shown company by company. */
export function isAcrossCompanies<Share>(parts: CompanyPart<Share>[]): boolean {
	return parts.length >= fewestCompaniesToGroup;
}
