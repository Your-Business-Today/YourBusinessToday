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
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params, url }) => {
	const { organisation, canManage, isStaff, visitor, user } = await requireOrganisationAccess(locals, params.organisationId);
	const [members, switchedOn, directors, billing, exports, exportRun, serviceEnding, accountClosures, connectorsFound, receptionistMinutes] = await Promise.all([
		getMembersOfOrganisation(locals.supabase, organisation.id),
		getSwitchedOnModules(locals.supabase, organisation.id),
		getDirectorsOfOrganisation(locals.supabase, organisation.id),
		isStaff ? readOrganisationBilling(supabaseServiceClient(), organisation) : null,
		canManage ? findOrganisationExports(locals.supabase, organisation.id) : null,
		canManage ? readExportRun(organisation.id, user.id) : null,
		isStaff ? readServiceEndingOf(supabaseServiceClient(), organisation.id) : null,
		canManage ? readAccountClosuresOf(supabaseServiceClient(), organisation.id) : null,
		readConnectorsFound(supabaseServiceClient(), organisation.id),
		canManage ? readReceptionistMinutes(supabaseServiceClient(), organisation) : null
	]);
	const modules = usableModules(visitor, { organisation, switchedOn });
	return {
		organisation,
		connectorAddress: companyConnectorAddressFor(url, organisation.id),
		connectorsFound,
		members,
		modules,
		directors: modules.includes('boardroom') ? sittingDirectors(directors) : [],
		billing,
		exports,
		exportRun,
		serviceEnding,
		accountClosures,
		receptionistMinutes,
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
