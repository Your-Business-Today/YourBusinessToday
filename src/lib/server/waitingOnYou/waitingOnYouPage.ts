import { noCompanyTodoHeading } from '$lib/server/mcp/actions/companyHeadings';
import { todosPanel, waitingPanelOf } from './waitingPanels';
import { underNoCompany } from '$lib/server/owed/companyGroups';
import { waitingOnMeHeadingFor } from '$lib/server/mcp/actions/describeWaitingOnMe';
import type { CompanyScope } from '$lib/server/owed/companyScope';
import type { CompanyWaiting, WaitingOnMeAnswer } from '$lib/server/mcp/actions/waitingOnMeAnswer';
import type { Todo } from '$lib/server/todos/todoRecord';
import type { WaitingGroup, WaitingOnYouPage } from '$lib/data/waitingOnYou';

const everythingKey = 'everything';
const noCompanyKey = 'no-company';

/** The connector's answer laid out for the page: one run of sections, or each company's under its name. */
export function waitingOnYouPageOf(answer: WaitingOnMeAnswer, scope: CompanyScope): WaitingOnYouPage {
	const heading = waitingOnMeHeadingFor(scope);
	if (!answer.isAcrossCompanies) return { heading, groups: [{ key: everythingKey, heading: null, panels: answer.sections.map(waitingPanelOf) }] };
	const companies = answer.companies.map(companyGroupOf);
	return { heading, groups: [...companies, ...noCompanyTodoGroups(answer.todosOnNoCompany)] };
}

function companyGroupOf(company: CompanyWaiting): WaitingGroup {
	const { organisation, sections } = company;
	return { key: organisation.id ?? underNoCompany, heading: organisation.name, panels: sections.map(waitingPanelOf) };
}

function noCompanyTodoGroups(todos: Todo[]): WaitingGroup[] {
	if (todos.length === 0) return [];
	return [{ key: noCompanyKey, heading: noCompanyTodoHeading, panels: [todosPanel(todos)] }];
}
