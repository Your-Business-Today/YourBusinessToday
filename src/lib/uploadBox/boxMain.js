import { askHost, listenToHost, onHostNotification, tellHost } from './hostChannel.js';
import { outcomes, uploadPageIn } from './boxFiles.js';
import { performStep, steps } from './boxSteps.js';
import { showClosedBox, showOpenBox, showReadyForFiles, showUploadPage } from './boxView.js';
import { queueFile } from './boxFileSending.js';
import { applyHostLook } from './boxLook.js';
import { whenPasteIsPressed } from './boxPasting.js';
import { whenFilesArrive, whenSizeChanges, whenUploadPageIsAsked } from './boxEvents.js';
import { openThroughHost } from './boxRequests.js';

/**
 * @typedef {import('./boxFiles.js').OpenBox} OpenBox
 */

const protocolVersion = '2026-01-26';
const boxInformation = { name: 'Your Business Today upload box', version: '1.0.0' };
const boxCapabilities = { availableDisplayModes: ['inline'] };
const couldNotOpen = 'This box could not open the task.';

/** @type {OpenBox | null} */
let openBox = null;
let hasBeenAskedToOpen = false;

/** @param {{ arguments?: { taskId?: string } }} toolInput the task to open on, or none for the whole chat */
async function openOnTask({ arguments: toolArguments = {} }) {
	const { taskId = '' } = toolArguments;
	if (hasBeenAskedToOpen) return;
	hasBeenAskedToOpen = true;
	const isChatBox = taskId === '';
	const place = isChatBox ? { isChatBox } : { taskId };
	const opened = await performStep(place, steps.open);
	if (opened.outcome !== outcomes.opened) {
		showClosedBox(opened.reason ?? couldNotOpen);
		return;
	}
	const { placeName, uploadPage, largestFile, largestFileBytes, largestRelayedFileBytes } = opened;
	const sizes = { largestFile, largestFileBytes, largestRelayedFileBytes };
	openBox = { place, isChatBox, placeName, uploadPage, ...sizes };
	showOpenBox(openBox);
}

/**
 * Keeps the page Claude was given, for a box that cannot open the task itself.
 * @param {{ content?: { text?: string }[] }} toolResult
 */
function rememberUploadPage({ content = [] }) {
	const words = content.map((block) => block.text ?? '').join('\n');
	const address = uploadPageIn(words);
	if (address !== null && openBox === null) showUploadPage(address);
}

/** @param {File[]} files */
function takeFiles(files) {
	const box = openBox;
	if (box === null) return;
	showReadyForFiles();
	for (const file of files) queueFile(box, file);
}

async function startUploadBox() {
	listenToHost();
	onHostNotification('ui/notifications/tool-input', openOnTask);
	onHostNotification('ui/notifications/tool-result', rememberUploadPage);
	onHostNotification('ui/notifications/host-context-changed', applyHostLook);
	whenFilesArrive(takeFiles);
	whenPasteIsPressed(takeFiles);
	whenUploadPageIsAsked(openThroughHost);
	const hostGreeting = { appInfo: boxInformation, appCapabilities: boxCapabilities, protocolVersion };
	const { hostContext = {} } = await askHost('ui/initialize', hostGreeting);
	applyHostLook(hostContext);
	tellHost('ui/notifications/initialized', {});
	whenSizeChanges((size) => tellHost('ui/notifications/size-changed', size));
}

startUploadBox();
