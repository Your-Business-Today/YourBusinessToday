import { outcomes, refusalBeforeSending, uploadDescriptionOf } from './boxFiles.js';
import { performStep, steps } from './boxSteps.js';
import { putIntoStorage, putOutcomes } from './storagePut.js';

/**
 * @typedef {import('./boxFiles.js').StepOutcome} StepOutcome
 * @typedef {import('./boxFiles.js').OpenBox} OpenBox
 * @typedef {import('./storagePut.js').PutWatching} PutWatching
 */

const bytesPerSlice = 32_768;
const tooBigForHere = {
	outcome: outcomes.needsUploadPage,
	reason: 'Too big to send from here — use the upload page below.'
};
const stoppedSending = { outcome: outcomes.stopped };
const tooBigForTheChat = {
	outcome: outcomes.refused,
	reason: 'Too big to send from here — ask Claude for the upload page of its task.'
};

let canReachStorage = true;

/**
 * Sends one file to the task: straight to storage where the host allows it, through the
 * connector when it is small enough, and otherwise says the upload page is the way.
 * @param {OpenBox} box
 * @param {File} file
 * @param {PutWatching} [watching] follows the bytes to storage, and can stop them
 * @returns {Promise<StepOutcome>}
 */
export async function sendFile(box, file, watching = {}) {
	const refusal = refusalBeforeSending(box, file);
	if (refusal !== null) return refusal;
	const sentStraight = await sendStraightToStorage(box, file, watching);
	if (sentStraight !== null) return sentStraight;
	if (file.size > box.largestRelayedFileBytes) return box.isChatBox ? tooBigForTheChat : tooBigForHere;
	return sendThroughConnector(box, file);
}

/**
 * @param {OpenBox} box
 * @param {File} file
 * @param {PutWatching} watching
 * @returns {Promise<StepOutcome | null>} null when storage cannot be reached from here
 */
async function sendStraightToStorage(box, file, watching) {
	if (!canReachStorage) return null;
	const upload = uploadDescriptionOf(file);
	const grant = await performStep(box.place, steps.grant, upload);
	if (grant.outcome !== outcomes.granted) return grant;
	const sending = await putIntoStorage(grant.uploadUrl, file, upload.mimeType, watching);
	if (sending === putOutcomes.stopped) return stoppedSending;
	if (sending === putOutcomes.unreachable) canReachStorage = false;
	if (sending !== putOutcomes.arrived) return null;
	return performStep(box.place, steps.record, { uploadId: grant.uploadId });
}

/**
 * @param {OpenBox} box
 * @param {File} file
 */
async function sendThroughConnector(box, file) {
	const contentBase64 = await base64Of(file);
	const fields = { ...uploadDescriptionOf(file), contentBase64 };
	return performStep(box.place, steps.attach, fields);
}

/**
 * The bytes go into text a slice at a time: a whole file handed over at once is more than a call may take.
 * @param {File} file
 */
async function base64Of(file) {
	const bytes = new Uint8Array(await file.arrayBuffer());
	let binaryText = '';
	for (let start = 0; start < bytes.length; start += bytesPerSlice) {
		binaryText += String.fromCharCode(...bytes.subarray(start, start + bytesPerSlice));
	}
	return btoa(binaryText);
}
