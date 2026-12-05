import { askSections } from './describeAskSections';
import { atCompany, companyHeading, companySpanLine, noCompanyTodoSection } from './companyHeadings';
import { companyParts, isAcrossCompanies, todosOnNoCompany } from '$lib/server/owed/companyParts';
import { countWaitingOnMe, waitingOnMeWithin, type WaitingOnMe } from './waitingOnMe';
import { describeInputWaiting } from './describeInputWaiting';
import { describeOwedTasks } from './describeOwedTasks';
import { describeTasklessGoals } from './describeTasklessGoals';
import { describeTodos, todoLine } from './describeTodos';
import { nothingWaiting } from './describeWaitingQuestions';
import type { CompanyScope } from '$lib/server/owed/companyScope';

const everythingHeading = 'Everything that needs you, across every project you are on.';

/** The whole list, as one answer when it is one company's work, else company by company. */
export function describeWaitingOnMe(whole: WaitingOnMe, groups: CompanyScope[], scope: CompanyScope, viewerId: string): string {
	const parts = companyParts(whole, groups, waitingOnMeWithin, countWaitingOnMe);
	if (!isAcrossCompanies(parts)) return [headingFor(scope), '', ...waitingSections(whole, viewerId)].join('\n');
	const companies = parts.flatMap(({ organisation, share }) => [companyHeading(organisation), ...waitingSections(share, viewerId), '']);
	const unplaced = noCompanyTodoSection(todosOnNoCompany(whole.todos, groups), todoLine);
	return [everythingHeading, companySpanLine(parts.length), '', ...companies, ...unplaced].join('\n');
}

function headingFor(scope: CompanyScope): string {
	if (scope.organisation === null) return everythingHeading;
	return `Everything that needs you${atCompany(scope)}, across every project of it you are on.`;
}

function waitingSections(share: WaitingOnMe, viewerId: string): string[] {
	const { waiting } = share;
	const { questions: asks } = waiting;
	const isNothingAsked = asks.length === 0;
	const questions = isNothingAsked ? [nothingWaiting, ''] : askSections(waiting, viewerId);
	return [
		...describeTasklessGoals(share.goals),
		...questions,
		...describeInputWaiting(share.documentInput),
		'## Your to-dos',
		...describeTodos(share.todos),
		'',
		...describeOwedTasks(share.owed)
	];
}
