import { json } from '@sveltejs/kit';
import { readPickMoreRun } from '$lib/server/pickedProspects/readPickMoreRun';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestHandler } from './$types';

/** How the latest Pick more now stands, read by the Pipeline every few seconds while one runs. Staff only. */
export const GET: RequestHandler = async ({ locals }) => {
	await requireStaff(locals);
	return json(await readPickMoreRun());
};
