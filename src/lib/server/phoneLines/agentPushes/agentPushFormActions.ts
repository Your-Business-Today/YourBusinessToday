import { fail, type RequestEvent } from '@sveltejs/kit';
import { agentPushOutcomeWords } from '$lib/data/phoneLines/agentPushWords';
import { requireAdmin } from '$lib/server/admin/requireAdmin';
import { requireUser } from '$lib/server/auth/requireUser';
import { approveAgentPush } from './approveAgentPush';
import { askAgentPush } from './askAgentPush';
import { declineAgentPush } from './declineAgentPush';
import { readAgentGreeting } from './readAgentGreeting';
import type { AgentPushSettled } from './waitingAgentPush';

const badRequest = 400;

async function givenIn(request: Request): Promise<Record<string, string>> {
	const formData = await request.formData();
	return Object.fromEntries([...formData.entries()].map(([field, value]) => [field, String(value)]));
}

function settledMessage(settled: AgentPushSettled): string {
	const note = settled.note === null ? '' : ` ${settled.note}`;
	return `Line ${settled.lineCode}: ${agentPushOutcomeWords(settled.outcome)}.${note}`;
}

/** The phone lines page's presses for pushing a line's greeting to its voice agent, each an administrator's alone. */
export const agentPushFormActions = {
	askAgentPush: async ({ locals, request }: RequestEvent) => {
		await requireAdmin(locals);
		const administrator = await requireUser(locals);
		const asked = await askAgentPush(locals.supabase, await givenIn(request), administrator.id);
		if (typeof asked === 'string') return fail(badRequest, { message: asked });
		return { message: `Line ${asked.lineCode}: the greeting waits for approval before it is pushed to Ellie.` };
	},
	approveAgentPush: async ({ locals, request }: RequestEvent) => {
		await requireAdmin(locals);
		const administrator = await requireUser(locals);
		const settled = await approveAgentPush(locals.supabase, await givenIn(request), administrator.id);
		if (typeof settled === 'string') return fail(badRequest, { message: settled });
		return { message: settledMessage(settled) };
	},
	declineAgentPush: async ({ locals, request }: RequestEvent) => {
		await requireAdmin(locals);
		const administrator = await requireUser(locals);
		const settled = await declineAgentPush(locals.supabase, await givenIn(request), administrator.id);
		if (typeof settled === 'string') return fail(badRequest, { message: settled });
		return { message: settledMessage(settled) };
	},
	readAgentGreeting: async ({ locals, request }: RequestEvent) => {
		await requireAdmin(locals);
		const read = await readAgentGreeting(locals.supabase, await givenIn(request));
		if (typeof read === 'string') return fail(badRequest, { message: read });
		const sameness = read.isSameAsLine ? 'the same as the line holds' : 'different from the line, so it can be pushed';
		return { message: `Line ${read.lineCode}: Ellie says "${read.liveGreeting ?? ''}", ${sameness}.` };
	}
};
