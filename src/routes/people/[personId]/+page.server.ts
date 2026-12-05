import { error, redirect } from '@sveltejs/kit';
import { leadsLink } from '$lib/components/site/siteNavigation';
import { listGroupParents } from '$lib/server/clients/listGroupParents';
import { deletePerson } from '$lib/server/people/deletePerson';
import { getPerson } from '$lib/server/people/getPerson';
import { getCaptures } from '$lib/server/captures/getCaptures';
import { getProfileFacts } from '$lib/server/network/getProfileFacts';
import { readOfficerChanges } from '$lib/server/changes/readOfficerChanges';
import { readNetwork } from '$lib/server/network/readNetwork';
import { showRoute } from '$lib/data/routeDisplay';
import { placeKinds } from '$lib/data/networkPlaces';
import { getNeverApproachMark } from '$lib/server/network/getNeverApproachMark';
import { forgetNetwork } from '$lib/server/people/forgetNetworkFormAction';
import { getCompaniesForPerson } from '$lib/server/people/getCompaniesForPerson';
import { getPersonEventsForClients } from '$lib/server/people/getPersonEventsForClients';
import { importActions, pendingAppointmentsFor } from './importActions';
import { pipelineFirmsAmong } from '$lib/server/people/pipelineFirmsAmong';
import { personAnythingFormActions } from '$lib/server/people/personAnythingFormActions';
import { personFormActions } from '$lib/server/people/personFormActions';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { Actions, PageServerLoad } from './$types';

const importCompaniesRequest = 'companies';

export const load: PageServerLoad = async ({ locals, params, url }) => {
	await requireStaff(locals);
	const person = await getPerson(locals.supabase, params.personId);
	if (person === null) error(404, 'That person could not be found');
	const companies = await getCompaniesForPerson(locals.supabase, person.id);
	const isImportRequested = url.searchParams.get('import') === importCompaniesRequest;
	const [parents, events, pendingAppointments, captures, profileFacts, network, neverApproach, officerChanges] = await Promise.all([
		listGroupParents(locals.supabase),
		getPersonEventsForClients(locals.supabase, companies.map((company) => company.id)),
		isImportRequested ? pendingAppointmentsFor(person, companies) : null,
		getCaptures(locals.supabase, { column: 'person_id', id: person.id }),
		getProfileFacts(locals.supabase, person.id),
		readNetwork(locals.supabase, { kind: placeKinds.person, id: person.id }),
		getNeverApproachMark(locals.supabase, person.id),
		readOfficerChanges(person.officerId)
	]);
	const pipelineFirms = await pipelineFirmsAmong(locals.supabase, officerChanges.heldCompanyNumbers);
	const { connections } = network;
	const route = network.route === null ? null : showRoute(network.route);
	return { person, companies, parents, events, pendingAppointments, captures, profileFacts, connections, route, neverApproach, officerChanges, pipelineFirms };
};

export const actions: Actions = {
	...personFormActions,
	...personAnythingFormActions,
	...importActions,
	forgetNetwork,
	deletePerson: async ({ locals, params }) => {
		await requireStaff(locals);
		await deletePerson(locals.supabase, params.personId);
		redirect(303, leadsLink.href);
	}
};
