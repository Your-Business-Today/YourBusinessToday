import { companiesOfTodos, splitByCompany } from '$lib/server/owed/companyGroups';
import { companyParts, isAcrossCompanies, todosOnNoCompany } from '$lib/server/owed/companyParts';
import { countWaitingOnMe, readWaitingOnMe, waitingOnMeWithin, type WaitingOnMe } from './waitingOnMe';
import { organisationsAsking } from './describeInputWaiting';
import { waitingSectionsOf, type WaitingSection } from './waitingSections';
import type { CompanyScope, ScopedOrganisation } from '$lib/server/owed/companyScope';
import type { McpCaller } from '../resolveMcpCaller';
import type { Todo } from '$lib/server/todos/todoRecord';

/** One company's sections of what waits on a person. */
export type CompanyWaiting = { organisation: ScopedOrganisation; sections: WaitingSection[] };

/**
 * Everything that waits on a person, arranged once for the connector's list_waiting_on_me and the site's
 * Waiting on you page alike: one run of sections when it is one company's work, else company by company
 * with the to-dos that are no company's under their own heading.
 */
export type WaitingOnMeAnswer =
	| { isAcrossCompanies: false; sections: WaitingSection[] }
	| { isAcrossCompanies: true; companies: CompanyWaiting[]; todosOnNoCompany: Todo[] };

export async function readWaitingOnMeAnswer(caller: McpCaller, titleName: string | null, scope: CompanyScope): Promise<WaitingOnMeAnswer> {
	const whole = await readWaitingOnMe(caller, titleName, scope);
	const otherCompanies = [...organisationsAsking(whole.documentInput), ...companiesOfTodos(whole.todos)];
	const groups = await splitByCompany(caller.supabase, scope, otherCompanies);
	return arrangeWaitingOnMe(whole, groups);
}

export function arrangeWaitingOnMe(whole: WaitingOnMe, groups: CompanyScope[]): WaitingOnMeAnswer {
	const parts = companyParts(whole, groups, waitingOnMeWithin, countWaitingOnMe);
	if (!isAcrossCompanies(parts)) return { isAcrossCompanies: false, sections: waitingSectionsOf(whole) };
	const companies = parts.map(({ organisation, share }) => ({ organisation, sections: waitingSectionsOf(share) }));
	return { isAcrossCompanies: true, companies, todosOnNoCompany: todosOnNoCompany(whole.todos, groups) };
}
