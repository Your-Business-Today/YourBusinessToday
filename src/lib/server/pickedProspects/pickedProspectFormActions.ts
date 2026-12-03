import { fail } from '@sveltejs/kit';
import { keepFinding } from '$lib/server/prospectResearch/keepFinding';
import { researchTopicLabels } from '$lib/data/prospectResearch/researchTopics';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;

type FormEvent = Pick<RequestEvent, 'locals' | 'request'>;

function fieldOf(form: FormData, field: string): string {
	return String(form.get(field) ?? '').trim();
}

/** A firm's research form, on the Pipeline and the firm's own page: keep or correct one of its five findings. */
export const pickedProspectFormActions = {
	keepProspectFinding: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const fields = { companyNumber: fieldOf(form, 'companyNumber'), topic: fieldOf(form, 'topic'), finding: fieldOf(form, 'finding'), sourceUrl: fieldOf(form, 'sourceUrl') };
		const kept = await keepFinding(locals.supabase, fields, staff.id);
		if (typeof kept === 'string') return fail(badRequest, { message: kept });
		return { message: `Kept ${researchTopicLabels[kept.topic]}.` };
	}
};
