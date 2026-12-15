import { isOpenableStore, storeNameOf } from './formStores';

/** One file a person sent with a form, as the portal's FormUploads table kept it; its stored file is found by the reader. */
export type ArchivedFormFile = {
	uploadId: string;
	submissionId: string;
	questionKey: string;
	fileName: string;
	blobRef: string;
	isOpenable: boolean;
	isDeleted: boolean;
	fileId: string | null;
};

/** A sent file from its archived row. */
export function archivedFormFileOf(fields: Record<string, string>): ArchivedFormFile {
	return {
		uploadId: fields.FormUploadId ?? '',
		submissionId: fields.FormSubmissionId ?? '',
		questionKey: fields.QuestionKey ?? '',
		fileName: fields.FileName ?? '',
		blobRef: fields.BlobRef ?? '',
		isOpenable: isOpenableStore(storeNameOf(fields.Store ?? '0')),
		isDeleted: (fields.DeletedAt ?? '') !== '',
		fileId: null
	};
}

/** Whose stored file the reader should look for: one the archive may open and the portal had not deleted. */
export function isLookedFor(file: ArchivedFormFile): boolean {
	return file.isOpenable && !file.isDeleted && file.blobRef !== '';
}
