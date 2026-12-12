import type { StaffDocumentKind } from './staffRules';

/** A file kept on a person's record: what kind it is, what it is called, and when it arrived. */
export type StaffDocument = {
	id: string;
	staffMemberId: string;
	kind: StaffDocumentKind;
	title: string;
	filename: string;
	byteCount: number;
	recordedAt: string;
};

/** A document described before its file is sent: what it is, and the file that will be sent. */
export type StaffDocumentGiven = {
	kind: StaffDocumentKind;
	title: string;
	filename: string;
	mimeType: string;
	byteCount: number;
};
