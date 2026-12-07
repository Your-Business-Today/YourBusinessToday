import { fail, type RequestEvent } from '@sveltejs/kit';
import { staffAnsweringRequests, staffOnly } from './staffAnsweringRequests';
import { approveGoalPlan } from './approveGoalPlan';

const nothingAwaiting = 'Nothing under that goal is awaiting YBT approval.';

/** YBT staff accept a goal's plan from the Requested tab, so the goal and every task under it move to the board together. */
export async function approveGoalRequestsAction({ locals, params, request }: RequestEvent<{ projectId: string }>) {
	const user = await staffAnsweringRequests(locals, params.projectId);
	if (user === null) return fail(403, { message: staffOnly });
	const formData = await request.formData();
	const goalId = String(formData.get('goalId') ?? '');
	const plan = { projectId: params.projectId, goalId: goalId === '' ? null : goalId, answeredBy: user.id };
	const approved = await approveGoalPlan(locals.supabase, plan);
	if (approved.length === 0) return fail(409, { message: nothingAwaiting });
	return {};
}
