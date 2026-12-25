import { fail } from '@sveltejs/kit';
import { requireBoardroomDirector } from '$lib/server/auth/requireBoardroomDirector';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { recordDecisionRule } from './recordDecisionRule';
import { answerOf, refusedStatus } from './seatAnswerResult';
import { decisionRuleInputOf } from '$lib/data/decisionRuleForm';
import { validateDecisionRule } from '$lib/data/validateDecisionRule';
import type { MeetingPageEvent } from './meetingPageEvent';

/** The meeting page's form for how the company's own articles say its directors' decisions carry. */
export const decisionRuleFormActions = {
	recordDecisionRule: async ({ locals, params, request }: MeetingPageEvent) => {
		const { user, organisation } = await requireBoardroomDirector(locals, params.organisationId);
		const rule = validateDecisionRule(decisionRuleInputOf(await request.formData()));
		if (typeof rule === 'string') return fail(refusedStatus, { message: rule });
		return answerOf(await recordDecisionRule(supabaseServiceClient(), organisation, rule, { accountId: user.id, now: new Date() }));
	}
};
