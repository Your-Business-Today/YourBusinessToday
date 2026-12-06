export type NoticeTone = 'done' | 'information';

export type NoticeInput = { message: string; tone?: NoticeTone; onUndo?: () => void };

export type Notice = { key: number; message: string; tone: NoticeTone; onUndo?: () => void };

const noticeShownForMilliseconds = 5000;

/**
 * The good news that finishes and leaves: sent, created, deleted with Undo.
 * Each notice rises into the bottom corner and leaves after five seconds.
 * Bad news is never a notice: it stays on its form.
 */
class NoticeBoard {
	notices = $state<Notice[]>([]);
	private nextKey = 0;

	announce(input: NoticeInput): void {
		const key = this.nextKey++;
		this.notices = [...this.notices, { key, message: input.message, tone: input.tone ?? 'done', onUndo: input.onUndo }];
		setTimeout(() => this.dismiss(key), noticeShownForMilliseconds);
	}

	dismiss(key: number): void {
		this.notices = this.notices.filter((notice) => notice.key !== key);
	}
}

export const noticeBoard = new NoticeBoard();
