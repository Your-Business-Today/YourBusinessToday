import { error } from '@sveltejs/kit';
import { getClient } from '$lib/server/clients/getClient';
import { companyNumberOf, hasCompanyNumber } from '$lib/server/clients/clientRecord';
import { getChildrenOfClient } from '$lib/server/clients/getChildrenOfClient';
import { getEventsForClient } from '$lib/server/clients/getEventsForClient';
import { getPeopleForClient } from '$lib/server/clients/getPeopleForClient';
import { networkOfLead } from '$lib/server/network/networkOfLead';
import { getPremisesForClient } from '$lib/server/premises/getPremisesForClient';
import { getProjectsForClient } from '$lib/server/clients/getProjectsForClient';
import { getRegisterCompany } from '$lib/server/register/getRegisterCompany';
import { standingLine } from '$lib/data/standingLine';
import { listGroupParents } from '$lib/server/clients/listGroupParents';
import { getSupportTasksForClient } from '$lib/server/support/getOpenSupportTasks';
import { getUnassignedProjects } from '$lib/server/projects/getUnassignedProjects';
import { groupActions } from './groupActions';
import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import { listObservationsForCompany } from '$lib/server/observations/listObservations';
import { personFormActions } from '$lib/server/people/personFormActions';
import { profileActions } from './profileActions';
import { continuityCopyActions } from './continuityCopyActions';
import { registerActions } from './registerActions';
import { setUpActions } from './setUpActions';
import { getJobAdvertsForClient } from '$lib/server/jobAdverts/getJobAdvertsForClient';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { getConversationsForClient } from '$lib/server/leadConversations/getConversationsForClient';
import { loadOrganisationSalespeople } from '$lib/server/salesPeople/loadOrganisationSalespeople';
import { requireSalesSwitchedOn } from '$lib/server/salesPeople/requireSalesSwitchedOn';
import { leadConversationActions } from './leadConversationActions';
import { getEmailsForClient } from '$lib/server/filedEmails/getFiledEmails';
import { readBeforeSigning } from '$lib/server/leadFirstTerms/readBeforeSigning';
import { filedEmailActions } from './filedEmailActions';
import { broughtInByActions } from './broughtInByActions';
import { leadOrganisationActions } from './leadOrganisationActions';
import { leadFirstTermsActions } from './leadFirstTermsActions';
import { leadNoActions } from './leadNoActions';
import { readLeadNo } from '$lib/server/leadNo/readLeadNo';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { ukToday } from '$lib/data/ukClock';
import { findOrganisationOfClient } from '$lib/server/onboarding/findOrganisationOfClient';
import { describeApprovalsOf } from '$lib/server/clients/describeApprovalsOf';
import { keepOnItsRegister } from '$lib/server/salesRegisters/keepOnItsRegister';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params, url }) => {
	const viewer = await requireStaff(locals);
	const client = await getClient(locals.supabase, params.clientId);
	if (client === null) error(404, 'That company could not be found');
	await requireSalesSwitchedOn(locals, client.keptByOrganisationId);
	keepOnItsRegister(url, params.register, client.stage);
	const [people, projects, supportTasks, unassignedProjects, events, children, parents, parent, observations, registerCompany, jobAdverts, conversations, staffMembers, premises, emails, organisationId, beforeSigning, network, leadNo] =
		await Promise.all([
			getPeopleForClient(locals.supabase, client.id),
			getProjectsForClient(locals.supabase, client.id),
			getSupportTasksForClient(locals.supabase, client.id),
			getUnassignedProjects(locals.supabase),
			getEventsForClient(locals.supabase, client.id),
			getChildrenOfClient(locals.supabase, client.id),
			listGroupParents(locals.supabase),
			client.parentClientId === null ? null : getClient(locals.supabase, client.parentClientId),
			listObservationsForCompany(locals.supabase, companyNumberOf(client)),
			getRegisterCompany(locals.supabase, companyNumberOf(client)),
			getJobAdvertsForClient(locals.supabase, client.id),
			getConversationsForClient(locals.supabase, client.id),
			loadOrganisationSalespeople(locals.supabase, client.keptByOrganisationId, [client.ownerId]),
			getPremisesForClient(locals.supabase, client.id),
			getEmailsForClient(locals.supabase, client.id),
			findOrganisationOfClient(locals.supabase, client.id),
			readBeforeSigning(locals.supabase, client.id),
			networkOfLead(locals.supabase, client.id),
			readLeadNo(supabaseServiceClient(), client, ukToday())
		]);
	const approval = (await describeApprovalsOf(locals.supabase, [client])).get(client.id) ?? '';
	return { client, approval, people, projects, supportTasks, unassignedProjects, events, children, parents, parent, observations, ...filedStandingOf(registerCompany), canImportOfficers: canImportOfficersOf(client), jobAdverts, conversations, emails, staffMembers, premises, organisationId, ...beforeSigning, ...network, leadNo, today: ukToday(), viewerId: viewer.id };
};

function canImportOfficersOf(client: NonNullable<Awaited<ReturnType<typeof getClient>>>): boolean {
	return hasCompanyNumber(client) && isCompaniesHouseConfigured();
}

function filedStandingOf(registerCompany: Awaited<ReturnType<typeof getRegisterCompany>>) {
	if (registerCompany === null) return { figures: null, standing: '' };
	return { figures: registerCompany.figures, standing: standingLine(registerCompany) };
}

export const actions: Actions = {
	...registerActions,
	...setUpActions,
	...profileActions,
	...continuityCopyActions,
	...personFormActions,
	...groupActions,
	...leadConversationActions,
	...filedEmailActions,
	...broughtInByActions,
	...leadOrganisationActions,
	...leadFirstTermsActions,
	...leadNoActions
};
