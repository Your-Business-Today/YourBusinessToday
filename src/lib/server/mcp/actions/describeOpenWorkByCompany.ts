import { companyParts, isAcrossCompanies, todosOnNoCompany } from '$lib/server/owed/companyParts';
import { companySpanLine, noCompanyTodoSection } from './companyHeadings';
import { countOf } from '$lib/data/countOf';
import { describeOpenWork, howToAnswer, openWorkBlock, openWorkCountOf, whoHas, type OpenWork } from './describeOpenWork';
import { openTodoLine } from './openWorkLines';
import { owesWithin } from '$lib/server/owed/owesWithin';
import type { CompanyScope } from '$lib/server/owed/companyScope';

/** The count as one answer when it is one company's work, else the total and then the count company by company. */
export function describeOpenWorkByCompany(work: OpenWork, groups: CompanyScope[]): string {
	const parts = companyParts(work, groups, openWorkWithin, countOpenItems);
	if (!isAcrossCompanies(parts)) return describeOpenWork(work);
	const total = `# ${whoHas(work)} ${countOf(countOpenItems(work), 'open item')} in all`;
	const blocks = parts.flatMap(({ share }) => ['', ...openWorkBlock(share)]);
	const unplaced = noCompanyTodoSection(todosOnNoCompany(work.todos, groups), (todo) => `- ${openTodoLine(todo)}`);
	return [howToAnswer, '', total, companySpanLine(parts.length), ...blocks, '', ...unplaced].join('\n');
}

function openWorkWithin(work: OpenWork, scope: CompanyScope): OpenWork {
	const { organisation, projectIds } = scope;
	return { ...owesWithin(work, scope), organisation, projectCount: projectIds.length };
}

function countOpenItems(work: OpenWork): number {
	const { total } = openWorkCountOf(work);
	return total;
}
