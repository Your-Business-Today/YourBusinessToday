import { atCompany, companyHeading, companySpanLine, noCompanyTodoSection } from './companyHeadings';
import { describeWaitingSections } from './describeWaitingSection';
import { todoLine } from './describeTodos';
import type { CompanyScope } from '$lib/server/owed/companyScope';
import type { WaitingOnMeAnswer } from './waitingOnMeAnswer';

const everythingHeading = 'Everything that needs you, across every project you are on.';

/** The whole list, as one answer when it is one company's work, else company by company. */
export function describeWaitingOnMe(answer: WaitingOnMeAnswer, scope: CompanyScope, viewerId: string): string {
	if (!answer.isAcrossCompanies) return [waitingOnMeHeadingFor(scope), '', ...describeWaitingSections(answer.sections, viewerId)].join('\n');
	const { companies, todosOnNoCompany } = answer;
	const companyLines = companies.flatMap(({ organisation, sections }) => [
		companyHeading(organisation),
		...describeWaitingSections(sections, viewerId),
		''
	]);
	const unplaced = noCompanyTodoSection(todosOnNoCompany, todoLine);
	return [everythingHeading, companySpanLine(companies.length), '', ...companyLines, ...unplaced].join('\n');
}

/** What the list says it holds: everything across every project, or one company's. */
export function waitingOnMeHeadingFor(scope: CompanyScope): string {
	if (scope.organisation === null) return everythingHeading;
	return `Everything that needs you${atCompany(scope)}, across every project of it you are on.`;
}
