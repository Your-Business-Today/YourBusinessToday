import { photoHrefOf } from '../progress/archivedProgressPhoto';
import type { StaffNames } from '../activity/staffNames';

/** A picture sent in a message, and where its kept copy opens; none where the export kept no copy. */
export type ChatImage = { fileName: string; href: string | null };

/** One message as the portal's ConversationMessages table kept it, with its reply, picture and reactions. */
export type ArchivedChatMessage = {
	messageId: string;
	sender: string;
	body: string;
	sentAt: string;
	repliesTo: string | null;
	image: ChatImage | null;
	reactions: string;
};

/** What the messages are read against: the staff they name, and the archive's stored file for each picture kept. */
export type ChatReading = { staffNames: StaffNames; fileIds: Map<string, string> };

const reactionMarks: Record<string, string> = { '1': '👍', '2': '✓' };
const reactionBreak = ' · ';
const nameBreak = ', ';
const quotedLength = 80;
const ellipsis = '…';

/** One conversation's messages, oldest first as the thread read, with each reaction's mark and who gave it. */
export function chatMessagesOf(rows: Record<string, string>[], reactionRows: Record<string, string>[], reading: ChatReading): ArchivedChatMessage[] {
	const { staffNames, fileIds } = reading;
	const ordered = [...rows].sort((first, second) => (first.SentAt ?? '').localeCompare(second.SentAt ?? ''));
	const byId = new Map(ordered.map((fields) => [fields.ChatMessageId ?? '', fields]));
	return ordered.map((fields) => {
		const messageId = fields.ChatMessageId ?? '';
		const repliedTo = byId.get(fields.ReplyToMessageId ?? '');
		return {
			messageId,
			sender: staffNames(fields.SenderEmail ?? ''),
			body: fields.Body ?? '',
			sentAt: fields.SentAt ?? '',
			repliesTo: repliedTo === undefined ? null : quoteOf(repliedTo, staffNames),
			image: imageOf(fields, fileIds),
			reactions: reactionsOf(reactionRows.filter((reaction) => reaction.ChatMessageId === messageId), staffNames)
		};
	});
}

function quoteOf(fields: Record<string, string>, staffNames: StaffNames): string {
	const body = fields.Body ?? '';
	const shortened = body.length > quotedLength ? `${body.slice(0, quotedLength)}${ellipsis}` : body;
	return `${staffNames(fields.SenderEmail ?? '')}: ${shortened}`;
}

function imageOf(fields: Record<string, string>, fileIds: Map<string, string>): ChatImage | null {
	const blobRef = fields.ImageBlobRef ?? '';
	if (blobRef === '') return null;
	return { fileName: fields.ImageFileName || blobRef, href: photoHrefOf(fileIds.get(blobRef) ?? null) };
}

function reactionsOf(reactions: Record<string, string>[], staffNames: StaffNames): string {
	const namesByMark = new Map<string, string[]>();
	for (const { Reaction = '', ReactorEmail = '' } of reactions) {
		const mark = reactionMarks[Reaction] ?? Reaction;
		namesByMark.set(mark, [...(namesByMark.get(mark) ?? []), staffNames(ReactorEmail)]);
	}
	return [...namesByMark].map(([mark, names]) => `${mark} ${names.join(nameBreak)}`).join(reactionBreak);
}
