import { captureFileTypes } from '../captureRules';
import { isWebAddress } from '../webAddress';

/** What can be added to a firm: a link kept as a link, a note, or a file. */
export const contextKinds = { link: 'link', note: 'note', file: 'file' } as const;

export type ContextKind = (typeof contextKinds)[keyof typeof contextKinds];

/** The column limits of prospect_context (0315), stated once for the door, the box and the migration. */
export const contextLimits = { longestBody: 5000, longestFilename: 255, largestByteCount: 26214400, largestMegabytes: 25 } as const;

/** The files the box keeps: pictures and PDFs, as screenshots are kept on people. */
export const contextFileTypes = captureFileTypes;

const singleWebAddress = /^https?:\/\/\S+$/i;

/** What was typed into the box, read as a link when it is one web address and nothing else, otherwise as a note. */
export type AddedText = { kind: typeof contextKinds.link | typeof contextKinds.note; body: string };

export const contextRefusals = {
	empty: 'Add something: paste a link, type a note or drop a file. Nothing was kept.',
	tooLong: `That is too long: a link or note holds at most ${contextLimits.longestBody} characters. Nothing was kept.`,
	fileType: 'That kind of file cannot be kept here: add a picture (PNG, JPEG, WebP or GIF) or a PDF. Nothing was kept.',
	fileSize: `That file is too large: a file here may be at most ${contextLimits.largestMegabytes} MB. Nothing was kept.`,
	filename: `The file's name holds at most ${contextLimits.longestFilename} characters. Nothing was kept.`
} as const;

/** The text as kept, or the refusal naming the limit; never cut to fit. */
export function readAddedText(text: string): AddedText | string {
	const trimmed = text.trim();
	if (trimmed === '') return contextRefusals.empty;
	if (trimmed.length > contextLimits.longestBody) return contextRefusals.tooLong;
	const isLink = singleWebAddress.test(trimmed) && isWebAddress(trimmed);
	const kind = isLink ? contextKinds.link : contextKinds.note;
	return { kind, body: trimmed };
}

/** The file as described when it is sent, checked before any link to send it is signed. */
export type ContextFileGiven = { filename: string; mimeType: string; byteCount: number };

/** Why the file cannot be kept, or null when it fits the column limits. */
export function refusalForFile(file: ContextFileGiven): string | null {
	if (!contextFileTypes.includes(file.mimeType)) return contextRefusals.fileType;
	const isSized = Number.isInteger(file.byteCount) && file.byteCount >= 1;
	if (!isSized || file.byteCount > contextLimits.largestByteCount) return contextRefusals.fileSize;
	const { filename } = file;
	const isNamed = filename.length >= 1 && filename.length <= contextLimits.longestFilename;
	return isNamed ? null : contextRefusals.filename;
}
