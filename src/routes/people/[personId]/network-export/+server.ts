import { error } from '@sveltejs/kit';
import { exportPersonNetwork } from '$lib/server/network/exportPersonNetwork';
import { getPerson } from '$lib/server/people/getPerson';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { safeStorageFilename } from '$lib/server/storage/safeStorageFilename';
import type { RequestHandler } from './$types';

const jsonIndent = 2;

export const GET: RequestHandler = async ({ locals, params }) => {
	await requireStaff(locals);
	const person = await getPerson(locals.supabase, params.personId);
	if (person === null) error(404, 'That person could not be found');
	const held = await exportPersonNetwork(locals.supabase, person);
	const filename = safeStorageFilename(`${person.name} - what we hold.json`);
	return new Response(JSON.stringify(held, null, jsonIndent), {
		headers: { 'content-type': 'application/json', 'content-disposition': `attachment; filename="${filename}"` }
	});
};
