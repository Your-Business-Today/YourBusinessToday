import { outcomes, refusedBecause } from './boxFiles.js';
import { performStep, steps } from './boxSteps.js';
import { sendFile } from './boxUploads.js';
import { addFileRow, showRowOutcome, showRowProgress, showRowRemoving, showRowStillThere } from './boxRows.js';
import { offerToTellClaude, withdrawTellingClaude } from './boxEvents.js';
import { noteFilesForClaude, tellClaudeTheyAreIn } from './boxRequests.js';

/**
 * @typedef {import('./boxFiles.js').OpenBox} OpenBox
 * @typedef {import('./boxFiles.js').AttachedFile} AttachedFile
 */

const couldNotRead = refusedBecause('That file could not be read.');
const couldNotDelete = 'That file could not be deleted — try again, or ask Claude to remove it.';
const notListed = -1;

let filesBeingSent = Promise.resolve();
/** @type {AttachedFile[]} */
const attachedFiles = [];

/**
 * Lists the file at once and sends it when the files before it have gone; its cross cancels it.
 * @param {OpenBox} box
 * @param {File} file
 */
export function queueFile(box, file) {
	const stopper = new AbortController();
	const row = addFileRow(file.name, () => {
		stopper.abort();
		row.remove();
	});
	filesBeingSent = filesBeingSent.then(() => sendOne(box, file, row, stopper.signal));
}

/**
 * @param {OpenBox} box
 * @param {File} file
 * @param {HTMLElement} row
 * @param {AbortSignal} signal
 */
async function sendOne(box, file, row, signal) {
	if (signal.aborted) return;
	const onProgress = (/** @type {number} */ fraction) => showRowProgress(row, fraction);
	const outcome = await sendFile(box, file, { onProgress, signal }).catch(() => couldNotRead);
	if (outcome.outcome === outcomes.stopped) return;
	const { attachmentId, filename, size } = outcome;
	const attachedFile = { attachmentId, filename, size };
	showRowOutcome(row, outcome, () => removeFile(box, attachedFile, row));
	if (outcome.outcome !== outcomes.attached) return;
	const wasCancelledWhileSaving = signal.aborted;
	if (wasCancelledWhileSaving) {
		await removeFile(box, attachedFile, row);
		return;
	}
	attachedFiles.push(attachedFile);
	keepClaudeInTheLoop(box);
}

/**
 * @param {OpenBox} box
 * @param {AttachedFile} attachedFile
 * @param {HTMLElement} row
 */
async function removeFile(box, attachedFile, row) {
	showRowRemoving(row);
	const removal = await performStep(box.place, steps.remove, { attachmentId: attachedFile.attachmentId });
	if (removal.outcome !== outcomes.removed) {
		showRowStillThere(row, removal.reason ?? couldNotDelete);
		return;
	}
	row.remove();
	const position = attachedFiles.indexOf(attachedFile);
	if (position !== notListed) attachedFiles.splice(position, 1);
	keepClaudeInTheLoop(box);
}

/** @param {OpenBox} box */
function keepClaudeInTheLoop(box) {
	noteFilesForClaude(box, attachedFiles);
	if (attachedFiles.length === 0) {
		withdrawTellingClaude();
		return;
	}
	offerToTellClaude(() => tellClaudeTheyAreIn(box, attachedFiles));
}
