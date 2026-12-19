import { organisationDetailsActions } from './organisationDetailsActions';
import { getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import { getSwitchedOnModules } from '$lib/server/organisations/getSwitchedOnModules';
import { getDirectorsOfOrganisation } from '$lib/server/boardroom/getDirectorsOfOrganisation';
import { sittingDirectors } from '$lib/data/boardroomDirector';
import { organisationDirectorActions } from './organisationDirectorActions';
import { organisationMemberActions } from './organisationMemberActions';
import { organisationModuleActions } from './organisationModuleActions';
import { organisationExportActions } from './organisationExportActions';
import { findOrganisationExports } from '$lib/server/organisationExport/organisationExportRecord';
import { readExportRun } from '$lib/server/organisationExport/readExportRun';
import { organisationBillingActions } from '$lib/server/books/organisationBilling/organisationBillingFormActions';
import { readOrganisationBilling } from '$lib/server/books/organisationBilling/readOrganisationBilling';
import { serviceEndFormActions } from '$lib/server/serviceEnding/serviceEndFormActions';
import { readReceptionistMinutes } from '$lib/server/receptionistMinutes/readReceptionistMinutes';
import { readServiceEndingOf } from '$lib/server/serviceEnding/readServiceEndingOf';
import { readConnectorsFound } from '$lib/server/onboardingRun/readConnectorsFound';
import { readAccountClosuresOf } from '$lib/server/accountClosure/readAccountClosuresOf';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { usableModules } from '$lib/data/organisationModuleAccess';
import { companyConnectorAddressFor } from '$lib/server/oauth/connectorAddress';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import type { Actions, PageServerLoad } from './$types';

/** What only staff read of how the organisation is billed, and what whoever manages it reads of its receptionist minutes. */
async function readBillingSide(organisation: Organisation, isStaff: boolean, canManage: boolean) {
	const service = supabaseServiceClient();
	const [billing, serviceEnding, receptionistMinutes] = await Promise.all([
		isStaff ? readOrganisationBilling(service, organisation) : null,
		isStaff ? readServiceEndingOf(service, organisation.id) : null,
		canManage ? readReceptionistMinutes(service, organisation) : null
	]);
	return { billing, serviceEnding, receptionistMinutes };
}

export const load: PageServerLoad = async ({ locals, params, url }) => {
	const { organisation, canManage, isStaff, visitor, user } = await requireOrganisationAccess(locals, params.organisationId);
	const [members, switchedOn, directors, billingSide, exports, exportRun, accountClosures, connectorsFound] = await Promise.all([
		getMembersOfOrganisation(locals.supabase, organisation.id),
		getSwitchedOnModules(locals.supabase, organisation.id),
		getDirectorsOfOrganisation(locals.supabase, organisation.id),
		readBillingSide(organisation, isStaff, canManage),
		canManage ? findOrganisationExports(locals.supabase, organisation.id) : null,
		canManage ? readExportRun(organisation.id, user.id) : null,
		canManage ? readAccountClosuresOf(supabaseServiceClient(), organisation.id) : null,
		readConnectorsFound(supabaseServiceClient(), organisation.id)
	]);
	const modules = usableModules(visitor, { organisation, switchedOn });
	return {
		organisation,
		connectorAddress: companyConnectorAddressFor(url, organisation.id),
		connectorsFound,
		members,
		modules,
		directors: modules.includes('boardroom') ? sittingDirectors(directors) : [],
		...billingSide,
		exports,
		exportRun,
		accountClosures,
		canManage,
		isStaff
	};
};

export const actions = {
	...organisationDetailsActions,
	...organisationMemberActions,
	...organisationModuleActions,
	...organisationDirectorActions,
	...organisationExportActions,
	...organisationBillingActions,
	...serviceEndFormActions
} satisfies Actions;
