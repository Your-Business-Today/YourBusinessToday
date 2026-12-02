import { error } from '@sveltejs/kit';
import { readInvitationById } from '$lib/server/preOnboarding/readInvitationById';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { savingsScreenOf } from '$lib/data/savings/savingsScreen';
import type { PageServerLoad } from './$types';

const uuidShape = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const noSuchMeeting = 'No meeting was booked by that link.';

export const load: PageServerLoad = async ({ locals, params }) => {
	await requireStaff(locals);
	const isIdShaped = uuidShape.test(params.invitationId);
	if (!isIdShaped) error(404, noSuchMeeting);
	const invitation = await readInvitationById(locals.supabase, params.invitationId);
	if (invitation === null) error(404, noSuchMeeting);
	return { invitation, screen: savingsScreenOf(invitation.answers) };
};
