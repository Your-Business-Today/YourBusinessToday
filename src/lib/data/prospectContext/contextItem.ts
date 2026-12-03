import type { ContextKind } from './contextRules';

/** One thing added to a firm through the Add anything box or the connector, and whether a Claude has read it yet. */
export type ContextItem = {
	id: string;
	companyNumber: string;
	kind: ContextKind;
	body: string;
	filename: string | null;
	addedAt: string;
	readAt: string | null;
};

/** Where a kept file opens, signed afresh each time it is clicked. */
export function contextFileHref(item: ContextItem): string {
	return `/clients/picked/${item.companyNumber}/context/${item.id}`;
}

/** Whether anything was added after the email was written, so the email may not use it. */
export function isAddedSince(items: ContextItem[], draftedAt: string): boolean {
	return items.some((item) => item.addedAt > draftedAt);
}
