/** What a summary test's database holds: when the room's latest message was posted, and every summary inserted. */
export type ChatSummaryWritten = { inserts: Record<string, unknown>[]; latest: string | null };

/** A stand-in for the chat tables a summary touches: the room's latest message is read from what is written, and each insert is kept there. */
export function chatSummaryDatabase(written: ChatSummaryWritten) {
	const latest = {
		select: () => latest,
		eq: () => latest,
		order: () => latest,
		limit: () => latest,
		maybeSingle: async () => ({ data: written.latest === null ? null : { created_at: written.latest }, error: null })
	};
	const inserting = (row: Record<string, unknown>) => {
		written.inserts.push(row);
		return { select: () => ({ single: async () => ({ data: { id: 's1', created_at: '2026-11-22T10:00:00Z', ...row }, error: null }) }) };
	};
	return { from: (table: string) => (table === 'chat_messages' ? latest : { insert: inserting }) };
}
