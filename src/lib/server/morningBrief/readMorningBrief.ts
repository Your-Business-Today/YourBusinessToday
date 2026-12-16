import type { SupabaseClient } from '@supabase/supabase-js';
import { usableModules } from '$lib/data/organisationModuleAccess';
import type { OrganisationModule } from '$lib/data/organisationModules';
import type { OrganisationVisitor } from '$lib/data/organisationAccess';
import type { BriefApproval, MorningBrief } from '$lib/data/morningBrief/morningBrief';
import { getSwitchedOnModules } from '$lib/server/organisations/getSwitchedOnModules';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import { readBooksApprovals, readHolidayApprovals } from './readBriefApprovals';
import { readBriefDeadlines } from './readBriefDeadlines';
import { readBriefMoney } from './readBriefMoney';
import { readPeopleOffToday } from './readBriefStaff';
import { readBriefUnread } from './readBriefUnread';

/** Who the brief is read for, and of which organisation, on which day. */
export type BriefReading = { visitor: OrganisationVisitor; organisation: Organisation; today: string };

const leftOut = null;
const briefModules = { books: 'books', staff: 'staff', deadlines: 'deadlines', chat: 'chat' } as const satisfies Record<string, OrganisationModule>;
const noApprovals: BriefApproval[] = [];

function whenOn<Part>(modules: OrganisationModule[], module: OrganisationModule, read: () => Promise<Part>): Promise<Part | null> {
	if (!modules.includes(module)) return Promise.resolve(leftOut);
	return read();
}

async function approvalsOf(modules: OrganisationModule[], waiting: Promise<BriefApproval[] | null>[]): Promise<BriefApproval[] | null> {
	const isReadByAny = modules.includes(briefModules.books) || modules.includes(briefModules.staff);
	if (!isReadByAny) return leftOut;
	const parts = await Promise.all(waiting);
	return parts.flatMap((part) => part ?? noApprovals);
}

/**
 * The morning brief of one organisation for one reader: a reading of the records it keeps, made without any AI model.
 * Every part comes only from a module switched on that the reader may use, and is left out otherwise.
 */
export async function readMorningBrief(serviceSupabase: SupabaseClient, reading: BriefReading): Promise<MorningBrief> {
	const { visitor, organisation, today } = reading;
	const switchedOn = await getSwitchedOnModules(serviceSupabase, organisation.id);
	const modules = usableModules(visitor, { organisation, switchedOn });
	const keeper = { organisationId: organisation.id, accountId: visitor.accountId };
	const [money, approvals, deadlines, peopleOff, unreadRooms] = await Promise.all([
		whenOn(modules, briefModules.books, () => readBriefMoney(serviceSupabase, organisation.id, today)),
		approvalsOf(modules, [
			whenOn(modules, briefModules.books, () => readBooksApprovals(serviceSupabase, organisation.id)),
			whenOn(modules, briefModules.staff, () => readHolidayApprovals(serviceSupabase, keeper))
		]),
		whenOn(modules, briefModules.deadlines, () => readBriefDeadlines(serviceSupabase, organisation, today)),
		whenOn(modules, briefModules.staff, () => readPeopleOffToday(serviceSupabase, keeper, today)),
		whenOn(modules, briefModules.chat, () => readBriefUnread(serviceSupabase, keeper))
	]);
	return { organisationId: organisation.id, organisationName: organisation.name, today, money, approvals, deadlines, peopleOff, unreadRooms };
}
