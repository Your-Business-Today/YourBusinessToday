import { companyFieldName } from '../companyScopeAccess';
import type { CompanyScope, ScopedOrganisation } from '$lib/server/owed/companyScope';

/** The words that place a heading at the company a list is narrowed to, or nothing when it is not narrowed. */
export function atCompany(scope: CompanyScope): string {
	const { organisation } = scope;
	if (organisation === null) return '';
	return ` at ${organisation.name}`;
}

export function companyHeading(organisation: ScopedOrganisation): string {
	return `# ${organisation.name}`;
}

/** Said once, above a list shown company by company. */
export function companySpanLine(companyCount: number): string {
	return `Your work spans ${companyCount} companies, so it is shown company by company. Give ${companyFieldName} to see one company alone.`;
}

export const noCompanyTodoHeading = 'To-dos with no company';

/** The to-dos on no company's project and carrying no company themselves, under a heading of their own. */
export function noCompanyTodoSection<Todo>(todos: Todo[], line: (todo: Todo) => string): string[] {
	if (todos.length === 0) return [];
	return [`# ${noCompanyTodoHeading} (${todos.length})`, ...todos.map(line), ''];
}
