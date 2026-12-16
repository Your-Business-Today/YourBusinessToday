import { requireStaff } from '$lib/server/auth/requireStaff';
import { trustAndSecurityPdfDownload } from '$lib/server/trustFacts/trustPdf/trustAndSecurityPdfDownload';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ locals }) => {
	await requireStaff(locals);
	return trustAndSecurityPdfDownload(locals.supabase);
};
