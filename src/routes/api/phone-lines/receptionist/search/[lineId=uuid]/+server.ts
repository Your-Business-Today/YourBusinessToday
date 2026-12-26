import { error, json } from '@sveltejs/kit';
import { callKeyHeader, searchWordsField } from '$lib/data/phoneLines/receptionist/receptionistTools';
import { validateBusinessBrainSearch } from '$lib/server/businessBrain/validateBusinessBrainReading';
import { searchForCaller } from '$lib/server/phoneLines/receptionist/searchForCaller';
import { isCallKeyFor } from '$lib/server/phoneLines/receptionist/callKey';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

const unauthorised = 401;
const nothingFound = 'No page matches. Try once more with fewer or different words; if nothing matches then, say you do not know.';

/**
 * Where a line's receptionist looks a caller's question up during a call. Only a call YBT handed over on this line
 * carries the key that opens it, and it reads only what the line's chatbot may read. See docs/phone-lines.md.
 */
export const POST: RequestHandler = async ({ params, request }) => {
	const key = request.headers.get(callKeyHeader) ?? '';
	const isOpened = isCallKeyFor(key, params.lineId, new Date());
	if (!isOpened) error(unauthorised, 'unauthorised');
	const asked = (await request.json().catch(() => null)) as Record<string, unknown> | null;
	const search = validateBusinessBrainSearch({ search: asked?.[searchWordsField] });
	if (typeof search === 'string') return json({ pages: [], note: search });
	const pages = await searchForCaller(supabaseServiceClient(), params.lineId, search.searchText);
	return pages.length === 0 ? json({ pages, note: nothingFound }) : json({ pages });
};
