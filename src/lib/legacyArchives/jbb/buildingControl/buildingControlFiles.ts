import { photoHrefOf } from '../progress/archivedProgressPhoto';
import { fileKindNameOf, fileSourceWordsOf, photoKind } from './buildingControlWords';

/** One file on a case or an inspection stage, as the portal's BuildingControlAttachments table kept it. */
export type ArchivedBuildingControlFile = {
	fileId: string;
	caseId: string;
	inspectionId: string;
	isPhoto: boolean;
	displayName: string;
	kindName: string;
	sizeText: string;
	sourceWords: string;
	addedAt: string;
	blobRef: string;
	href: string | null;
};

const bytesInKilobyte = 1024;
const bytesInMegabyte = bytesInKilobyte * bytesInKilobyte;
const unknownSize = 'Unknown size';
const unnamedFile = 'Attachment';
const tenthsInOne = 10;

/** A file from its kept row; where it opens is found once the archive's stored files are read. */
export function archivedBuildingControlFileOf(fields: Record<string, string>, fileIds: Map<string, string> = new Map()): ArchivedBuildingControlFile {
	const fileName = (fields.FileName ?? '').trim();
	const blobRef = fields.BlobRef ?? '';
	return {
		fileId: fields.BuildingControlAttachmentId ?? '',
		caseId: fields.BuildingControlCaseId ?? '',
		inspectionId: fields.BuildingControlInspectionId ?? '',
		isPhoto: fields.Kind === photoKind,
		displayName: fileName === '' ? unnamedFile : fileName,
		kindName: fileKindNameOf(fields.Kind ?? ''),
		sizeText: fileSizeTextOf(fields.FileSizeBytes ?? ''),
		sourceWords: fileSourceWordsOf(fields.Source ?? ''),
		addedAt: fields.AddedAt ?? '',
		blobRef,
		href: photoHrefOf(fileIds.get(blobRef) ?? null)
	};
}

/** A file's size as the portal wrote it: "2.4 MB", "310.5 KB", "812 B". */
export function fileSizeTextOf(keptBytes: string): string {
	if (keptBytes.trim() === '') return unknownSize;
	const bytes = Number(keptBytes);
	if (bytes >= bytesInMegabyte) return `${tenthsOf(bytes / bytesInMegabyte)} MB`;
	if (bytes >= bytesInKilobyte) return `${tenthsOf(bytes / bytesInKilobyte)} KB`;
	return `${bytes} B`;
}

/** The files in the order they were added. */
export function filesInAddedOrder(files: ArchivedBuildingControlFile[]): ArchivedBuildingControlFile[] {
	return [...files].sort((first, second) => first.addedAt.localeCompare(second.addedAt));
}

/** The files filed on a case itself rather than on one of its stages. */
export function caseFilesOf(files: ArchivedBuildingControlFile[], caseId: string): ArchivedBuildingControlFile[] {
	return files.filter((file) => file.inspectionId === '' && file.caseId === caseId);
}

/** The files filed on one inspection stage. */
export function inspectionFilesOf(files: ArchivedBuildingControlFile[], inspectionId: string): ArchivedBuildingControlFile[] {
	return files.filter((file) => file.inspectionId === inspectionId);
}

function tenthsOf(amount: number): string {
	return (Math.round(amount * tenthsInOne) / tenthsInOne).toString();
}
