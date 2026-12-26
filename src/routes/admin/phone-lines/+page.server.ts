import { fail } from '@sveltejs/kit';
import { requireAdmin } from '$lib/server/admin/requireAdmin';
import { requireUser } from '$lib/server/auth/requireUser';
import { getOrganisations } from '$lib/server/organisations/getOrganisations';
import { receptionistFormActions } from '$lib/server/phoneLines/receptionist/receptionistFormActions';
import { readReceptionistChatbots } from '$lib/server/phoneLines/receptionist/receptionistChatbots';
import { readReceptionistProjects } from '$lib/server/phoneLines/receptionist/receptionistProjects';
import { agentPushFormActions } from '$lib/server/phoneLines/agentPushes/agentPushFormActions';
import { readAgentPushes } from '$lib/server/phoneLines/agentPushes/readAgentPushes';
import { readLatestCalls } from '$lib/server/phoneLines/readLatestCalls';
import { readPhoneLines } from '$lib/server/phoneLines/readPhoneLines';
import { removePhoneLineClosure } from '$lib/server/phoneLines/removePhoneLineClosure';
import { removePutThroughPerson } from '$lib/server/phoneLines/removePutThroughPerson';
import { savePhoneLine } from '$lib/server/phoneLines/savePhoneLine';
import { savePhoneLineClosure } from '$lib/server/phoneLines/savePhoneLineClosure';
import { savePhoneLineRinging } from '$lib/server/phoneLines/savePhoneLineRinging';
import { savePutThroughPerson } from '$lib/server/phoneLines/savePutThroughPerson';
import { setTeamMailbox } from '$lib/server/phoneLines/setTeamMailbox';
import { closureWords, ringingWords } from '$lib/data/phoneLines/callWords';
import type { Actions, PageServerLoad } from './$types';

const badRequest = 400;

async function givenIn(request: Request): Promise<Record<string, string>> {
	const formData = await request.formData();
	return Object.fromEntries([...formData.entries()].map(([field, value]) => [field, String(value)]));
}

export const load: PageServerLoad = async ({ locals }) => {
	await requireAdmin(locals);
	const organisations = await getOrganisations(locals.supabase);
	const companies = organisations.map((organisation) => ({ id: organisation.id, name: organisation.name }));
	const [lines, calls, pushes] = await Promise.all([
		readPhoneLines(locals.supabase),
		readLatestCalls(locals.supabase),
		readAgentPushes(locals.supabase)
	]);
	const lineCompanies = lines.map((line) => line.organisationId);
	const [chatbots, projects] = await Promise.all([
		readReceptionistChatbots(locals.supabase, lineCompanies),
		readReceptionistProjects(locals.supabase, lineCompanies)
	]);
	return { lines, calls, pushes, companies, chatbots, projects };
};

export const actions = {
	...agentPushFormActions,
	...receptionistFormActions,
	saveLine: async ({ locals, request }) => {
		await requireAdmin(locals);
		const administrator = await requireUser(locals);
		const saved = await savePhoneLine(locals.supabase, await givenIn(request), administrator.id);
		if (typeof saved === 'string') return fail(badRequest, { message: saved });
		return { message: `Line ${saved.lineCode} is set up.` };
	},
	saveRinging: async ({ locals, request }) => {
		await requireAdmin(locals);
		const saved = await savePhoneLineRinging(locals.supabase, await givenIn(request));
		if (typeof saved === 'string') return fail(badRequest, { message: saved });
		return { message: `Line ${saved.lineCode}: ${ringingWords(saved)}` };
	},
	addClosure: async ({ locals, request }) => {
		await requireAdmin(locals);
		const saved = await savePhoneLineClosure(locals.supabase, await givenIn(request));
		if (typeof saved === 'string') return fail(badRequest, { message: saved });
		return { message: `Line ${saved.lineCode} is closed ${closureWords(saved)}.` };
	},
	removeClosure: async ({ locals, request }) => {
		await requireAdmin(locals);
		const removed = await removePhoneLineClosure(locals.supabase, await givenIn(request));
		if (typeof removed === 'string') return fail(badRequest, { message: removed });
		return { message: `The closure for ${removed.reason} is taken off.` };
	},
	savePutThrough: async ({ locals, request }) => {
		await requireAdmin(locals);
		const saved = await savePutThroughPerson(locals.supabase, await givenIn(request));
		if (typeof saved === 'string') return fail(badRequest, { message: saved });
		return { message: `Callers on line ${saved.lineCode} may be put through to ${saved.name}.` };
	},
	removePutThrough: async ({ locals, request }) => {
		await requireAdmin(locals);
		const removed = await removePutThroughPerson(locals.supabase, await givenIn(request));
		if (typeof removed === 'string') return fail(badRequest, { message: removed });
		return { message: `${removed.name} is taken off the line.` };
	},
	setTeamMailbox: async ({ locals, request }) => {
		await requireAdmin(locals);
		const set = await setTeamMailbox(locals.supabase, await givenIn(request));
		if (typeof set === 'string') return fail(badRequest, { message: set });
		return { message: `Messages for ${set.team} on line ${set.lineCode} go to ${set.mailbox ?? "the line's own mailbox"}.` };
	}
} satisfies Actions;
