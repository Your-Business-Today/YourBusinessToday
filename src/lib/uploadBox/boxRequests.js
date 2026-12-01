import { askHost } from './hostChannel.js';
import { attachedSummary, filesAreInWords } from './boxSummaries.js';

/**
 * @typedef {import('./boxFiles.js').AttachedFile} AttachedFile
 * @typedef {import('./boxFiles.js').OpenBox} OpenBox
 */

const textKind = 'text';

/**
 * Asks the host to do something on the box's behalf, and says whether it did.
 * @param {string} method
 * @param {Record<string, unknown>} params
 */
async function hostDoes(method, params) {
	try {
		const answer = await askHost(method, params);
		return answer.isError !== true;
	} catch {
		return false;
	}
}

/**
 * Lets Claude know what has arrived, for its next turn, without a word from the person.
 * @param {OpenBox} box
 * @param {AttachedFile[]} attachedFiles
 */
export function noteFilesForClaude(box, attachedFiles) {
	const summary = [{ type: textKind, text: attachedSummary(box, attachedFiles) }];
	return hostDoes('ui/update-model-context', { content: summary });
}

/**
 * Says in the conversation, as the person, that the files are in.
 * @param {OpenBox} box
 * @param {AttachedFile[]} attachedFiles
 */
export function tellClaudeTheyAreIn(box, attachedFiles) {
	const words = filesAreInWords(box, attachedFiles);
	return hostDoes('ui/message', { role: 'user', content: [{ type: textKind, text: words }] });
}

/**
 * Has the host open an address, which a sandboxed page cannot do by itself.
 * @param {string} url
 */
export function openThroughHost(url) {
	return hostDoes('ui/open-link', { url });
}
