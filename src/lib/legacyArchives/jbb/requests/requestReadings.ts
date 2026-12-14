import { formatBritishDate } from '$lib/data/britishDate';
import type { BadgeTone } from '$lib/components/site/badgeTones';
import type { ArchivedRequest } from './archivedRequest';

const noValueMark = '—';
const statusTones: Record<string, BadgeTone> = {
	'0': 'warning',
	'1': 'progress',
	'4': 'neutral',
	'6': 'warning'
};

/** A kept date as the portal's pages wrote it; a dash where none was kept. */
export function keptDateOf(isoDate: string): string {
	if (isoDate === '') return noValueMark;
	return formatBritishDate(isoDate);
}

/** Days outstanding as the register's Days Out column read them; a dash where none could be counted. */
export function daysOutOf(request: ArchivedRequest): string {
	if (request.daysOutstanding === null) return noValueMark;
	return String(request.daysOutstanding);
}

/** The colour of the request's status pill. */
export function statusToneOf(request: ArchivedRequest): BadgeTone {
	return statusTones[request.status] ?? 'neutral';
}

/** A kept text as the portal showed it; a dash where none was written. */
export function keptTextOf(text: string | undefined): string {
	const kept = (text ?? '').trim();
	return kept === '' ? noValueMark : kept;
}

/** What an attachment is called: its file's name, else the drawing and revision it points at. */
export function attachmentNameOf(attachment: Record<string, string>): string {
	const fileName = (attachment.FileName ?? '').trim();
	if (fileName !== '') return fileName;
	const revision = (attachment.RevisionLabel ?? '').trim();
	const drawing = keptTextOf(attachment.DrawingCode);
	return revision === '' ? drawing : `${drawing} rev ${revision}`;
}
