import {
	describeUpload,
	uploadOutcomeStatuses,
	uploadPageActions,
	uploadThroughSignedLink
} from '$lib/components/projects/uploadThroughSignedLink';
import { removeUploadFromTask } from './removeUploadFromTask';
import { sentFileStatuses, type SentFile } from './sentFile';
import { validateAttachmentUpload } from '$lib/data/validateAttachmentUpload';
import type { AttachmentUploadOutcome } from '$lib/components/projects/uploadThroughSignedLink';

const couldNotBeSent: AttachmentUploadOutcome = {
	status: uploadOutcomeStatuses.failed,
	message: 'That file could not be sent — check your connection and try it again.'
};

/**
 * The files a person has given the upload page, sent one after another, each with what became
 * of it: one still waiting or sending can be cancelled, and one on the task can be deleted again.
 */
export class UploadPageFiles {
	sentFiles = $state<SentFile[]>([]);
	hasFiles = $derived(this.sentFiles.length > 0);
	private filesBeingSent: Promise<void> = Promise.resolve();
	private nextKey = 0;

	send(files: File[]): void {
		for (const file of files) {
			const sentFile = this.listed(file);
			this.filesBeingSent = this.filesBeingSent.then(() => this.sendOne(file, sentFile));
		}
	}

	cancel(sentFile: SentFile): void {
		sentFile.stopSending();
		this.takeOffTheList(sentFile);
	}

	async remove(sentFile: SentFile): Promise<void> {
		sentFile.status = sentFileStatuses.removing;
		sentFile.problem = null;
		const problem = await removeUploadFromTask(sentFile.uploadId ?? '');
		if (problem === null) {
			this.takeOffTheList(sentFile);
			return;
		}
		sentFile.status = sentFileStatuses.onTheTask;
		sentFile.problem = problem;
	}

	private listed(file: File): SentFile {
		const key = this.nextKey++;
		const { name, size: byteCount } = file;
		const stopper = new AbortController();
		const stopping = { signal: stopper.signal, stopSending: () => stopper.abort() };
		const waiting = { status: sentFileStatuses.waiting, sentFraction: 0, problem: null, uploadId: null };
		this.sentFiles.push({ key, name, byteCount, ...stopping, ...waiting });
		return this.sentFiles[this.sentFiles.length - 1];
	}

	private takeOffTheList(sentFile: SentFile): void {
		this.sentFiles = this.sentFiles.filter((listedFile) => listedFile.key !== sentFile.key);
	}

	private async sendOne(file: File, sentFile: SentFile): Promise<void> {
		const { signal } = sentFile;
		if (signal.aborted) return;
		sentFile.status = sentFileStatuses.sending;
		const outcome = await this.outcomeOfSending(file, sentFile);
		if (outcome.status === uploadOutcomeStatuses.stopped) return;
		if (outcome.status === uploadOutcomeStatuses.failed) {
			sentFile.status = sentFileStatuses.failed;
			sentFile.problem = outcome.message;
			return;
		}
		sentFile.uploadId = outcome.uploadedId;
		sentFile.status = sentFileStatuses.onTheTask;
		const wasCancelledWhileSaving = signal.aborted;
		if (wasCancelledWhileSaving) await this.remove(sentFile);
	}

	private async outcomeOfSending(file: File, sentFile: SentFile): Promise<AttachmentUploadOutcome> {
		const problem = validateAttachmentUpload(describeUpload(file));
		if (problem !== null) return { status: uploadOutcomeStatuses.failed, message: problem };
		const watching = {
			signal: sentFile.signal,
			onProgress: (fraction: number) => (sentFile.sentFraction = fraction)
		};
		return uploadThroughSignedLink(file, uploadPageActions, {}, watching).catch(() => couldNotBeSent);
	}
}
