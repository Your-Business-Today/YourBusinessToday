import { atCompany, companyHeading, companySpanLine, noCompanyTodoSection } from './companyHeadings';
import { companyParts, isAcrossCompanies, todosOnNoCompany } from '$lib/server/owed/companyParts';
import { countYbtSummary, ybtSummaryWithin, type YbtSummary } from './ybtSummary';
import { describeChaseList } from './describeChaseList';
import { describeSaidToYou } from './describeSaidToYou';
import { describeSummary } from './describeSummary';
import { summaryWalkthrough } from './summaryWalkthrough';
import { todoLine } from './describeTodos';
import type { CompanyScope } from '$lib/server/owed/companyScope';

const summaryLead = 'Your YBT summary: the information and setup waiting on you, and your to-dos.';

/** The whole summary, as one answer when it is one company's work, else company by company. */
export function describeYbtSummary(whole: YbtSummary, groups: CompanyScope[], scope: CompanyScope, viewerId: string): string {
	const parts = companyParts(whole, groups, ybtSummaryWithin, countYbtSummary);
	if (!isAcrossCompanies(parts)) {
		return [summaryWalkthrough, '', `# What needs you${atCompany(scope)}`, summaryLead, '', ...summarySections(whole, viewerId)].join('\n');
	}
	const companies = parts.flatMap(({ organisation, share }) => [companyHeading(organisation), ...summarySections(share, viewerId), '']);
	const unplaced = noCompanyTodoSection(todosOnNoCompany(whole.todos, groups), todoLine);
	const heading = ['# What needs you', summaryLead, companySpanLine(parts.length)];
	return [summaryWalkthrough, '', ...heading, '', ...companies, ...unplaced].join('\n');
}

function summarySections(share: YbtSummary, viewerId: string): string[] {
	const { waiting, todos, owed, saidToYou, chase } = share;
	const summary = describeSummary({ waiting, todos, owed, viewerId });
	return [...summary, '', ...describeSaidToYou(saidToYou), ...describeChaseList(chase, viewerId)];
}
