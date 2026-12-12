/**
 * @typedef {{ onProgress?: (fraction: number) => void, signal?: AbortSignal }} PutWatching
 */

export const putOutcomes = {
	arrived: 'arrived',
	refused: 'refused',
	stopped: 'stopped',
	unreachable: 'unreachable'
};

const lowestSuccessStatus = 200;
const highestSuccessStatus = 299;

/** @param {number} status */
function isSuccessStatus(status) {
	return status >= lowestSuccessStatus && status <= highestSuccessStatus;
}

/**
 * Sends a file to its signed storage address, saying how far it has got as it goes, and stops
 * the moment the signal is raised. A request the page's host forbids comes back unreachable.
 * @param {string} uploadUrl
 * @param {File} file
 * @param {string} mimeType
 * @param {PutWatching} [watching]
 * @returns {Promise<string>} one of putOutcomes
 */
export function putIntoStorage(uploadUrl, file, mimeType, watching = {}) {
	const { onProgress = () => {}, signal } = watching;
	if (signal?.aborted === true) return Promise.resolve(putOutcomes.stopped);
	return new Promise((settle) => {
		const request = new XMLHttpRequest();
		request.upload.onprogress = (progress) => {
			if (progress.lengthComputable) onProgress(progress.loaded / progress.total);
		};
		request.onload = () => settle(isSuccessStatus(request.status) ? putOutcomes.arrived : putOutcomes.refused);
		request.onerror = () => settle(putOutcomes.unreachable);
		request.onabort = () => settle(putOutcomes.stopped);
		signal?.addEventListener('abort', () => request.abort());
		try {
			request.open('PUT', uploadUrl);
			request.setRequestHeader('content-type', mimeType);
			request.send(file);
		} catch {
			settle(putOutcomes.unreachable);
		}
	});
}
