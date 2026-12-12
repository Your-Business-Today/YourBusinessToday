/**
 * @typedef {import('./boxFiles.js').AttachedFile} AttachedFile
 * @typedef {import('./boxFiles.js').OpenBox} OpenBox
 */

const nothingLeftFromTheBox =
	'The person deleted every file they had added through the upload box, so nothing from it is there now.';
const chatBoxNextSteps =
	'Call list_held_uploads to see them and read_held_upload to look at each, then ' +
	'file_held_upload to put each on the task it belongs to, saying what it shows.';

/** @param {AttachedFile[]} attachedFiles */
export function namesOf(attachedFiles) {
	return attachedFiles.map((file) => `${file.filename} (${file.size})`).join(', ');
}

/**
 * What Claude is told has arrived, so it need not ask.
 * @param {OpenBox} box
 * @param {AttachedFile[]} attachedFiles
 */
export function attachedSummary(box, attachedFiles) {
	if (attachedFiles.length === 0) return nothingLeftFromTheBox;
	const names = namesOf(attachedFiles);
	if (box.isChatBox) {
		return `Through the upload box for the whole chat the person has added ${names}. ${chatBoxNextSteps}`;
	}
	return (
		`Through the upload box the person has put these files on "${box.placeName}": ` +
		`${names}. Call read_task to see them, and read_task_attachment to open one.`
	);
}

/**
 * What the person says in the conversation once the files are in.
 * @param {OpenBox} box
 * @param {AttachedFile[]} attachedFiles
 */
export function filesAreInWords(box, attachedFiles) {
	const where = box.isChatBox ? 'the upload box for the whole chat' : 'the task through the upload box';
	return `I have added ${namesOf(attachedFiles)} to ${where}.`;
}
