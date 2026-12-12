/** One file given to the upload page, and where it has got to on its way onto the task. */
export type SentFileStatus = 'waiting' | 'sending' | 'onTheTask' | 'removing' | 'failed';

export const sentFileStatuses = {
	waiting: 'waiting',
	sending: 'sending',
	onTheTask: 'onTheTask',
	removing: 'removing',
	failed: 'failed'
} as const;

export type SentFile = {
	key: number;
	name: string;
	byteCount: number;
	status: SentFileStatus;
	sentFraction: number;
	problem: string | null;
	uploadId: string | null;
	signal: AbortSignal;
	stopSending: () => void;
};
