import { fail, redirect, type RequestEvent } from '@sveltejs/kit';
import { ensurePersonForOfficer } from '$lib/server/people/ensurePersonForOfficer';
import { getDirectors } from '$lib/server/companiesHouse/getDirectors';
import { requireStaff } from '$lib/server/auth/requireStaff';

const badRequest = 400;
const seeOther = 303;
const directorRole = 'director';
const notADirector = 'officerId: that is not a current director of this firm on Companies House. Nothing was added.';

/** Puts one of the firm's current directors on the People register, or finds the person held, and opens their page. */
export const holdDirectorFormActions = {
	holdDirector: async ({ locals, request, params }: Pick<RequestEvent, 'locals' | 'request' | 'params'>) => {
		await requireStaff(locals);
		const officerId = String((await request.formData()).get('officerId') ?? '').trim();
		const directors = await getDirectors(params.companyNumber ?? '');
		const director = directors.find((candidate) => candidate.officerId === officerId);
		if (director === undefined) return fail(badRequest, { message: notADirector });
		const personId = await ensurePersonForOfficer(locals.supabase, { officerId: director.officerId, name: director.name, officerRole: directorRole });
		redirect(seeOther, `/people/${personId}`);
	}
};
