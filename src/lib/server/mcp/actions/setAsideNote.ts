import { countOf } from '$lib/data/countOf';
import { includeOnHoldFieldName } from '../companyScopeAccess';
import type { CompanyScope } from '$lib/server/owed/companyScope';

/** The closing line of a list that left out projects on hold or closed, saying how many and how to read them too. */
export function setAsideNote(scope: CompanyScope): string {
	const { setAsideProjectIds = [] } = scope;
	const setAsideCount = setAsideProjectIds.length;
	if (setAsideCount === 0) return '';
	const projects = countOf(setAsideCount, 'project');
	return `\n\nLeft out: the work of ${projects} on hold or closed, apart from the asks on those on hold, which still wait on someone. Give ${includeOnHoldFieldName} true to read their work too.`;
}
