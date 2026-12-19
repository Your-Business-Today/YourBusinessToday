import { fail } from '@sveltejs/kit';
import { addLead, readLeadSeed } from '$lib/server/clients/addLead';
import { getFollowUpsKeptBy } from '$lib/server/people/getFollowUpsDue';
import { leadsRegister } from '$lib/data/salesRegisters';
import { loadSalesRegister } from '$lib/server/salesRegisters/loadSalesRegister';
import { deleteFromRegisterAction } from '$lib/server/salesRegisters/deleteFromRegisterAction';
import { moveStageAction } from '$lib/server/salesRegisters/moveStageAction';
import { readPickedOrganisationId } from '$lib/server/frame/pickedOrganisation';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { broughtInByRefusal, staffMemberWithId } from '$lib/data/broughtInByName';
import { loadOrganisationSalespeople } from '$lib/server/salesPeople/loadOrganisationSalespeople';
import { requireSalesSwitchedOn } from '$lib/server/salesPeople/requireSalesSwitchedOn';
import { ukClockAt } from '$lib/data/ukClock';
import { selfConnectedOnRegister } from '$lib/server/selfDeclaredBusiness/selfConnectedOnRegister';
import { selfConnectedActions } from './selfConnectedActions';
import type { Actions, PageServerLoad } from './$types';

const noOrganisationPicked = 'Pick an organisation in the side bar to add a lead to its register.';

export const load: PageServerLoad = async ({ locals, url, parent }) => {
	const { framePicks } = await parent();
	const reading = await loadSalesRegister(locals, url, leadsRegister, framePicks);
	const { date: today } = ukClockAt(new Date());
	const pickedOrganisationId = framePicks?.pickedOrganisationId ?? null;
	const followUpsDue = await getFollowUpsKeptBy(locals.supabase, pickedOrganisationId, today);
	const selfConnected = await selfConnectedOnRegister(locals.supabase, pickedOrganisationId);
	return { ...reading, followUpsDue, today, selfConnected };
};

export const actions: Actions = {
	addLead: async ({ locals, request }) => {
		const user = await requireStaff(locals);
		const organisationId = await readPickedOrganisationId(locals, user.id);
		if (organisationId === null) return fail(400, { message: noOrganisationPicked });
		await requireSalesSwitchedOn(locals, organisationId);
		const formData = await request.formData();
		const owner = staffMemberWithId(await loadOrganisationSalespeople(locals.supabase, organisationId), String(formData.get('ownerId') ?? ''));
		if (owner === null) return fail(400, { message: broughtInByRefusal });
		const seed = readLeadSeed(formData, owner.id, organisationId);
		if (seed === null) return fail(400, { message: 'A company name is required.' });
		await addLead(locals.supabase, seed, user.id);
		return { message: `${seed.name} added as a lead, brought in by ${owner.name}.` };
	},
	moveStage: moveStageAction,
	deleteFromRegister: deleteFromRegisterAction,
	...selfConnectedActions
};
