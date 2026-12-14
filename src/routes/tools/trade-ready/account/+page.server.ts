import { fail } from '@sveltejs/kit';
import { reminderAnswerRefusal, validateReminderAnswer } from '$lib/data/tradeReady/account/reminderAnswers';
import { savedFromText } from '$lib/data/tradeReady/account/tradeReadySaveRules';
import { requireUser } from '$lib/server/auth/requireUser';
import { saveTradeReadyFor } from '$lib/server/tradeReady/saveTradeReady';
import { setTradeReadyRemindersFor } from '$lib/server/tradeReady/setTradeReadyReminders';
import type { Actions } from './$types';

const badRequestStatus = 400;

export const actions: Actions = {
	save: async ({ locals, request }) => {
		const { id } = await requireUser(locals);
		const formData = await request.formData();
		const saved = savedFromText(String(formData.get('saved') ?? ''));
		const refusal = await saveTradeReadyFor(locals.supabase, id, saved, formData.get('language'));
		if (refusal !== null) return fail(badRequestStatus, { message: refusal });
		return { message: null };
	},
	setReminders: async ({ locals, request }) => {
		const { id } = await requireUser(locals);
		const formData = await request.formData();
		const hasAskedForReminders = validateReminderAnswer(formData.get('hasAskedForReminders'));
		if (hasAskedForReminders === null) return fail(badRequestStatus, { message: reminderAnswerRefusal });
		const refusal = await setTradeReadyRemindersFor(locals.supabase, id, hasAskedForReminders, formData.get('language'));
		if (refusal !== null) return fail(badRequestStatus, { message: refusal });
		return { message: null };
	}
};
