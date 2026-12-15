import type { BadgeTone } from '$lib/components/site/badgeTones';
import { closedStatus, HsRecordKinds, recordKindNameOf, recordStatusNameOf, severityNameOf, severityToneOf } from './hsRecordWords';

/** One record of the H&S register as the portal's HsRecords table kept it, with its thread. */
export type ArchivedHsRecord = {
	recordId: string;
	isCorrectiveAction: boolean;
	kindName: string;
	summary: string;
	owner: string;
	severityName: string;
	severityTone: BadgeTone;
	statusName: string;
	isOpen: boolean;
	isOverdue: boolean;
	raisedAt: string;
	dueAt: string;
	threadText: string;
	hasPhoto: boolean;
};

/** What a record's thread held when the export was taken. */
export type HsRecordThread = { commentCount: number; hasPhoto: boolean };

const noThread: HsRecordThread = { commentCount: 0, hasPhoto: false };
const isoDayLength = 10;

/** A register record from its kept row, overdue when it was open past its due day as the export was taken. */
export function archivedHsRecordOf(fields: Record<string, string>, thread: HsRecordThread = noThread, exportBuiltAt = ''): ArchivedHsRecord {
	const status = fields.Status ?? '';
	const dueAt = fields.DueAt ?? '';
	const isOpen = status !== closedStatus;
	const { commentCount, hasPhoto } = thread;
	return {
		recordId: fields.HsRecordId ?? '',
		isCorrectiveAction: fields.Kind === HsRecordKinds.correctiveAction,
		kindName: recordKindNameOf(fields.Kind ?? ''),
		summary: fields.Summary ?? '',
		owner: ownerOf(fields),
		severityName: severityNameOf(fields.Severity ?? ''),
		severityTone: severityToneOf(fields.Severity ?? ''),
		statusName: recordStatusNameOf(status),
		isOpen,
		isOverdue: isOpen && dueAt !== '' && dayOf(dueAt) < dayOf(exportBuiltAt),
		raisedAt: fields.RaisedAt ?? '',
		dueAt,
		threadText: threadTextOf(commentCount),
		hasPhoto
	};
}

/** Each record's comment count and whether a photograph came with it, by record. */
export function threadsOf(comments: Record<string, string>[], photos: Record<string, string>[]): Map<string, HsRecordThread> {
	const threads = new Map<string, HsRecordThread>();
	const threadOf = (recordId: string) => threads.get(recordId) ?? { ...noThread };
	for (const { HsRecordId = '' } of comments) {
		const thread = threadOf(HsRecordId);
		threads.set(HsRecordId, { ...thread, commentCount: thread.commentCount + 1 });
	}
	for (const { HsRecordId = '' } of photos) threads.set(HsRecordId, { ...threadOf(HsRecordId), hasPhoto: true });
	return threads;
}

/** The corrective actions, closed ones last, the rest by due day with undated ones after. */
export function actionsOf(records: ArchivedHsRecord[]): ArchivedHsRecord[] {
	const actions = records.filter(({ isCorrectiveAction }) => isCorrectiveAction);
	return actions.sort((first, second) => Number(!first.isOpen) - Number(!second.isOpen) || dueOrderOf(first.dueAt, second.dueAt));
}

/** Everything else on the register, newest raised first. */
export function registerOf(records: ArchivedHsRecord[]): ArchivedHsRecord[] {
	const others = records.filter(({ isCorrectiveAction }) => !isCorrectiveAction);
	return others.sort((first, second) => second.raisedAt.localeCompare(first.raisedAt));
}

function ownerOf(fields: Record<string, string>): string {
	const name = (fields.AssignedToName ?? '').trim();
	return name === '' ? (fields.AssignedToEmail ?? '') : name;
}

function threadTextOf(commentCount: number): string {
	if (commentCount === 0) return '—';
	return commentCount === 1 ? '1 comment' : `${commentCount} comments`;
}

function dueOrderOf(first: string, second: string): number {
	if (first === second) return 0;
	if (first === '') return 1;
	if (second === '') return -1;
	return first.localeCompare(second);
}

function dayOf(isoMoment: string): string {
	return isoMoment.slice(0, isoDayLength);
}
