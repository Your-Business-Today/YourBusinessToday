import { LegacyArchiveLimits } from './legacyArchiveLimits';

/** A stored file a value may name: its path, and its container where the value gives one. */
export type FileReference = { container: string | null; filePath: string };

/** A stored file as a reference is matched against it. */
export type ReferencedFile = { container: string; filePath: string };

const webAddress = /^https?:\/\/[^/]+\/([^?#]+)/i;
const fileNameWithExtension = /\.[A-Za-z0-9]{1,10}$/;

/**
 * The stored files a field's value may name: the value as a path, or its first folder as the container and the rest as
 * the path, from a plain path or from the address the system served the file at.
 */
export function fileReferencesIn(value: string): FileReference[] {
	const path = pathNamedBy(value.trim());
	const isFilePath = path !== '' && path.length <= LegacyArchiveLimits.longestFilePath && fileNameWithExtension.test(path);
	if (!isFilePath) return [];
	const [firstFolder, ...rest] = path.split('/');
	const whole = { container: null, filePath: path };
	if (rest.length === 0) return [whole];
	return [whole, { container: firstFolder, filePath: rest.join('/') }];
}

/** The stored file a value names, a reference that gives its container first. */
export function fileNamedBy<File extends ReferencedFile>(value: string, files: File[]): File | null {
	const references = fileReferencesIn(value).sort((one, other) => Number(other.container !== null) - Number(one.container !== null));
	for (const reference of references) {
		const found = files.find((file) => isReferenceTo(reference, file));
		if (found !== undefined) return found;
	}
	return null;
}

function isReferenceTo(reference: FileReference, file: ReferencedFile): boolean {
	const isSameContainer = reference.container === null || reference.container === file.container;
	return isSameContainer && reference.filePath === file.filePath;
}

function pathNamedBy(value: string): string {
	const addressPath = webAddress.exec(value)?.[1];
	const path = addressPath === undefined ? value : decodedPath(addressPath);
	return path.replace(/^\/+/, '');
}

function decodedPath(path: string): string {
	try {
		return decodeURIComponent(path);
	} catch {
		return path;
	}
}
