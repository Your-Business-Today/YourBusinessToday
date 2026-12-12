/**
 * @typedef {{ outcome: string, reason?: string, [detail: string]: any }} StepOutcome
 * @typedef {{ attachmentId: string, filename: string, size: string }} AttachedFile
 * @typedef {{ taskId: string } | { isChatBox: true }} BoxPlace
 * @typedef {{ place: BoxPlace, isChatBox: boolean, placeName: string, uploadPage: string,
 *   largestFile: string, largestFileBytes: number, largestRelayedFileBytes: number }} OpenBox
 */

export const outcomes = {
	opened: 'opened',
	granted: 'granted',
	attached: 'attached',
	removed: 'removed',
	stopped: 'stopped',
	refused: 'refused',
	unreachable: 'unreachable',
	needsUploadPage: 'needsUploadPage'
};

const unknownMimeType = 'application/octet-stream';
const clipboardImageName = 'image.png';
const pngExtension = 'png';
const dateAndTimeLength = 19;
const uploadPagePattern = /https:\/\/[^\s/]+\/upload\/[\w.-]+/;

/**
 * @param {string} reason
 * @returns {StepOutcome}
 */
export function refusedBecause(reason) {
	return { outcome: outcomes.refused, reason };
}

/** @param {File} file */
export function uploadDescriptionOf(file) {
	const mimeType = file.type === '' ? unknownMimeType : file.type;
	return { filename: file.name, mimeType, byteCount: file.size };
}

/**
 * Why a file cannot be sent at all, before anything is tried.
 * @param {OpenBox} box
 * @param {File} file
 * @returns {StepOutcome | null}
 */
export function refusalBeforeSending(box, file) {
	if (file.size === 0) return refusedBecause('That file is empty.');
	if (file.size > box.largestFileBytes) {
		return refusedBecause(`Only a file up to ${box.largestFile} can go on a task.`);
	}
	return null;
}

/**
 * What an image from the clipboard is called: it has no name of its own, so it takes the moment it was pasted.
 * @param {Date} pastedAt
 * @param {string} extension
 */
export function pastedImageName(pastedAt, extension) {
	const dateAndTime = pastedAt.toISOString().slice(0, dateAndTimeLength);
	const timestamp = dateAndTime.replace('T', '-').replaceAll(':', '');
	return `pasted-image-${timestamp}.${extension}`;
}

/**
 * A screenshot pasted with the keyboard arrives called image.png every time, so it is renamed.
 * @param {File} file
 * @param {Date} pastedAt
 */
export function renamedIfFromClipboard(file, pastedAt) {
	if (file.name !== clipboardImageName) return file;
	return new File([file], pastedImageName(pastedAt, pngExtension), { type: file.type });
}

/**
 * The upload page's address, when the words Claude was given carry one.
 * @param {string} text
 * @returns {string | null}
 */
export function uploadPageIn(text) {
	const [address = null] = uploadPagePattern.exec(text) ?? [];
	return address;
}
