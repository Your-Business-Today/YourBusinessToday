import { readPaymentCertificatesIn } from '$lib/server/legacyArchives/jbb/valuations/paymentCertificatesReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	const askedProject = url.searchParams.get('project');
	if (archive === null) return { askedProject, certificates: [], groups: [], projects: [], fileIds: {} };
	const register = await readPaymentCertificatesIn(locals.supabase, archive, askedProject);
	return { askedProject, ...register };
};
