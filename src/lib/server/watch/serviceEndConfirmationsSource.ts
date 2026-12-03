import { sendDueServiceEndConfirmations } from '$lib/server/serviceEnding/sendDueServiceEndConfirmations';
import type { WatchSource } from './watchSource';

export const serviceEndConfirmationsSourceName = 'service_end_confirmations';

/** Sends each drafted end-of-service confirmation by itself once staff have switched that on; otherwise only counts what waits. */
export const serviceEndConfirmationsSource: WatchSource = {
	name: serviceEndConfirmationsSourceName,
	summary: 'sends each drafted end-of-service confirmation, the export reminder and closes portal accounts on their days, when staff have switched sending by itself on',
	run: (supabase) => sendDueServiceEndConfirmations(supabase)
};
