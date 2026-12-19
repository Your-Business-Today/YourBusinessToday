const bytesInKilobyte = 1024;
const bytesInMegabyte = bytesInKilobyte * bytesInKilobyte;

/** How many emails one page of a company's Inbox shows; an older page follows from the last one shown. */
export const inboxPageSize = 50;

/** An email in a company's Inbox, as the list shows it: who sent it, what about, when, and how many files it carried. */
export type CompanyInboxEmail = {
	id: string;
	address: string;
	fromEmail: string;
	subject: string;
	receivedAt: string;
	attachmentCount: number;
};

/** A file an email carried, kept for the company until the email is deleted. */
export type CompanyEmailAttachment = {
	id: string;
	filename: string;
	contentType: string;
	byteCount: number;
	storagePath: string;
};

/** One email in full: who it was sent to, its words, and the files it carried. */
export type CompanyEmail = CompanyInboxEmail & {
	toEmails: string[];
	textBody: string;
	attachments: CompanyEmailAttachment[];
};

/** The subject as a person reads it, with a word in its place when the sender gave none. */
export function subjectShown(subject: string): string {
	return subject.trim() === '' ? '(no subject)' : subject;
}

/** How many files an email carried, in words. */
export function filesCarried(count: number): string {
	if (count === 0) return 'No files';
	return count === 1 ? '1 file' : `${count} files`;
}

/** A file's size as a person reads it, to a tenth of a kilobyte or megabyte. */
export function fileSizeShown(byteCount: number): string {
	const megabytes = (byteCount / bytesInMegabyte).toFixed(1);
	const kilobytes = (byteCount / bytesInKilobyte).toFixed(1);
	if (byteCount >= bytesInMegabyte) return `${megabytes} MB`;
	if (byteCount >= bytesInKilobyte) return `${kilobytes} KB`;
	return `${byteCount} bytes`;
}
