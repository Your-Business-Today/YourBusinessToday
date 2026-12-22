import { fail } from '@sveltejs/kit';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { pictureRefusals, readPictureWording } from '$lib/data/approaches/approachPicture';
import { placePicture, takeOutPicture, type PictureChange } from './placePicture';
import { postedViaChannels } from '$lib/data/conversationTurn';
import { readPicture, storePicture } from './pictureFiles';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestEvent } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';

type FormEvent = Pick<RequestEvent, 'locals' | 'request'>;

const badRequest = 400;

function wordsIn(form: FormData, field: string): string {
	return String(form.get(field) ?? '');
}

/** The name the picture is kept under: the one chosen now, stored, or the one the email already carries. */
async function pictureFileIn(serviceSupabase: SupabaseClient, form: FormData): Promise<{ file: string } | string> {
	const chosen = form.get('picture');
	const isChosen = chosen instanceof File && chosen.size > 0;
	if (!isChosen) return { file: wordsIn(form, 'keptFile') };
	const bytes = new Uint8Array(await chosen.arrayBuffer());
	const measured = readPicture(bytes);
	if (typeof measured === 'string') return measured;
	return { file: await storePicture(serviceSupabase, bytes, measured.type) };
}

function answerOf(change: PictureChange) {
	if (typeof change === 'string') return fail(badRequest, { message: change });
	return { message: change.said };
}

/** The Pipeline card's Picture form: the email waiting to go carries the picture chosen, or none. */
export const pictureFormActions = {
	placePicture: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const companyNumber = normaliseCompanyNumber(wordsIn(form, 'companyNumber'));
		const notANumber = validateCompanyNumber(companyNumber);
		if (notANumber !== null) return fail(badRequest, { message: notANumber });
		const wording = readPictureWording(wordsIn(form, 'words'), wordsIn(form, 'link'));
		if (typeof wording === 'string') return fail(badRequest, { message: wording });
		const serviceSupabase = supabaseServiceClient();
		const picture = await pictureFileIn(serviceSupabase, form);
		if (typeof picture === 'string') return fail(badRequest, { message: picture });
		if (picture.file === '') return fail(badRequest, { message: pictureRefusals.type });
		const speaker = { accountId: staff.id, postedVia: postedViaChannels.site };
		return answerOf(await placePicture(serviceSupabase, companyNumber, { ...wording, ...picture }, speaker));
	},
	takeOutPicture: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const companyNumber = normaliseCompanyNumber(wordsIn(form, 'companyNumber'));
		const notANumber = validateCompanyNumber(companyNumber);
		if (notANumber !== null) return fail(badRequest, { message: notANumber });
		const speaker = { accountId: staff.id, postedVia: postedViaChannels.site };
		return answerOf(await takeOutPicture(supabaseServiceClient(), companyNumber, speaker));
	}
};
