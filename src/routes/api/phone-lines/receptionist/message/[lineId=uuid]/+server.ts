import { error, json } from '@sveltejs/kit';
import { validateCallerMessage } from '$lib/data/phoneLines/receptionist/callerMessageRules';
import { callKeyHeader } from '$lib/data/phoneLines/receptionist/receptionistTools';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { isCallKeyFor } from '$lib/server/phoneLines/receptionist/callKey';
import { takeCallerMessage } from '$lib/server/phoneLines/receptionist/messages/takeCallerMessage';
import type { RequestHandler } from './$types';

const unauthorised = 401;

/**
 * Where a line's receptionist leaves a caller's message during a call. Only a call YBT handed over on this line carries
 * the key that opens it. What the caller said is kept and passed on, and never acted on. See docs/phone-lines.md.
 */
export const POST: RequestHandler = async ({ params, request }) => {
	const key = request.headers.get(callKeyHeader) ?? '';
	const isOpened = isCallKeyFor(key, params.lineId, new Date());
	if (!isOpened) error(unauthorised, 'unauthorised');
	const asked = (await request.json().catch(() => null)) as Record<string, unknown> | null;
	const given = validateCallerMessage(asked ?? {});
	if (typeof given === 'string') return json({ taken: false, note: given });
	return json(await takeCallerMessage(supabaseServiceClient(), params.lineId, given));
};
