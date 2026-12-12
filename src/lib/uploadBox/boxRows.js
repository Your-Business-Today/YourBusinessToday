import { outcomes } from './boxFiles.js';

/** @typedef {import('./boxFiles.js').StepOutcome} StepOutcome */

const rowStates = { sending: 'sending', attached: 'attached', removing: 'removing', failed: 'failed' };
const couldNotSend = 'That file could not be sent from here.';
const cancelMark = '×';
const wholePercent = 100;

/** @param {HTMLElement} row @param {string} partName */
function rowPart(row, partName) {
	return /** @type {HTMLElement} */ (row.querySelector(`.file-${partName}`));
}

/**
 * @param {string} tag
 * @param {string} partName
 * @param {string} [text]
 */
function makePart(tag, partName, text = '') {
	const part = document.createElement(tag);
	part.className = `file-${partName}`;
	part.textContent = text;
	return part;
}

/**
 * A file's row, waiting its turn, with a bar for how far it has got and a cross that cancels it.
 * @param {string} filename
 * @param {() => void} onCancel
 * @returns {HTMLElement}
 */
export function addFileRow(filename, onCancel) {
	const row = makePart('li', 'row');
	const head = makePart('div', 'head');
	const button = /** @type {HTMLButtonElement} */ (makePart('button', 'button', cancelMark));
	const bar = makePart('div', 'bar');
	row.classList.add('file');
	row.dataset.state = rowStates.sending;
	button.type = 'button';
	button.setAttribute('aria-label', `Cancel “${filename}”`);
	button.onclick = onCancel;
	bar.append(makePart('div', 'fill'));
	head.append(makePart('span', 'name', filename), button);
	row.append(head, makePart('p', 'status', 'Waiting…'), bar);
	/** @type {HTMLElement} */ (document.getElementById('files')).append(row);
	return row;
}

/**
 * @param {HTMLElement} row
 * @param {number} fraction how much of the file has reached storage, from 0 to 1
 */
export function showRowProgress(row, fraction) {
	const percent = Math.round(fraction * wholePercent);
	rowPart(row, 'fill').style.width = `${percent}%`;
	rowPart(row, 'status').textContent = `Sending… ${percent}%`;
}

/**
 * What became of the file: on the task with a button to delete it again, or why not, with the cross to clear it.
 * @param {HTMLElement} row
 * @param {StepOutcome} outcome
 * @param {() => void} onDelete
 */
export function showRowOutcome(row, outcome, onDelete) {
	const button = /** @type {HTMLButtonElement} */ (rowPart(row, 'button'));
	const filename = rowPart(row, 'name').textContent;
	if (outcome.outcome !== outcomes.attached) {
		row.dataset.state = rowStates.failed;
		rowPart(row, 'status').textContent = outcome.reason ?? couldNotSend;
		button.setAttribute('aria-label', `Clear “${filename}”`);
		return;
	}
	row.dataset.state = rowStates.attached;
	rowPart(row, 'status').textContent = `On the task · ${outcome.size}`;
	button.textContent = 'Delete';
	button.setAttribute('aria-label', `Delete “${filename}”`);
	button.onclick = onDelete;
}

/** @param {HTMLElement} row */
export function showRowRemoving(row) {
	row.dataset.state = rowStates.removing;
	rowPart(row, 'status').textContent = 'Deleting…';
	/** @type {HTMLButtonElement} */ (rowPart(row, 'button')).disabled = true;
}

/**
 * The file could not be deleted, so it is still there, and the button is offered again.
 * @param {HTMLElement} row
 * @param {string} reason
 */
export function showRowStillThere(row, reason) {
	row.dataset.state = rowStates.attached;
	rowPart(row, 'status').textContent = reason;
	/** @type {HTMLButtonElement} */ (rowPart(row, 'button')).disabled = false;
}
