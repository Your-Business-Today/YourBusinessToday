import { error, json } from '@sveltejs/kit';
import { validatePassOn } from '$lib/data/phoneLines/receptionist/passOnRules';
import { callKeyHeader } from '$lib/data/phoneLines/receptionist/receptionistTools';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { isCallKeyFor } from '$lib/server/phoneLines/receptionist/callKey';
import { passCallOn } from '$lib/server/phoneLines/receptionist/passOns/passCallOn';
import type { RequestHandler } from './$types';

const unauthorised = 401;

/**
 * Where a line's receptionist asks for its caller to be put through. Only a call YBT handed over on this line carries the
 * key that opens it, and only someone on the line's list is rung, in the hours set for them. See docs/phone-lines.md.
 */
export const POST: RequestHandler = async ({ params, request, url }) => {
	const moment = new Date();
	const key = request.headers.get(callKeyHeader) ?? '';
	const isOpened = isCallKeyFor(key, params.lineId, moment);
	if (!isOpened) error(unauthorised, 'unauthorised');
	const asked = (await request.json().catch(() => null)) as Record<string, unknown> | null;
	const given = validatePassOn(asked ?? {});
	if (typeof given === 'string') return json({ passed: false, note: given });
	return json(await passCallOn(supabaseServiceClient(), params.lineId, given, url.origin, moment));
};
