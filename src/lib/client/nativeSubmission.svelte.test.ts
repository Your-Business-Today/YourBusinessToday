import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NativeSubmission } from './nativeSubmission.svelte';

type SubmitListener = (event: SubmitEvent) => void;

/** A form as the browser runs it: each submit listener in turn, the microtasks run between them. */
class BrowserForm {
	private readonly listeners: SubmitListener[] = [];

	addEventListener(_type: string, listener: SubmitListener): void {
		this.listeners.push(listener);
	}

	removeEventListener(): void {}

	async submitFrom(submitter: HTMLButtonElement): Promise<SubmitEvent> {
		const event = new Event('submit', { cancelable: true }) as SubmitEvent;
		Object.defineProperty(event, 'submitter', { value: submitter });
		for (const listener of this.listeners) {
			listener(event);
			await Promise.resolve();
		}
		return event;
	}
}

function buttonOn(form: BrowserForm): HTMLButtonElement {
	return { form } as unknown as HTMLButtonElement;
}

function enhancedReading(submission: NativeSubmission, seenWhileEnhancing: boolean[]): SubmitListener {
	return (event) => {
		event.preventDefault();
		seenWhileEnhancing.push(submission.isSending);
	};
}

beforeEach(() => {
	vi.useFakeTimers();
	vi.stubGlobal('window', new EventTarget());
});

afterEach(() => {
	vi.useRealTimers();
	vi.unstubAllGlobals();
});

describe('a button in a form that use:enhance takes over', () => {
	it('is still enabled when use:enhance reads the form, so its place is sent with it', async () => {
		const form = new BrowserForm();
		const button = buttonOn(form);
		const submission = new NativeSubmission();
		const seenWhileEnhancing: boolean[] = [];
		submission.watch(button);
		form.addEventListener('submit', enhancedReading(submission, seenWhileEnhancing));
		await form.submitFrom(button);
		expect(seenWhileEnhancing).toEqual([false]);
	});

	it('never shows it is sending, so it is not left saying Saving', async () => {
		const form = new BrowserForm();
		const button = buttonOn(form);
		const submission = new NativeSubmission();
		submission.watch(button);
		form.addEventListener('submit', enhancedReading(submission, []));
		await form.submitFrom(button);
		vi.runAllTimers();
		expect(submission.isSending).toBe(false);
	});
});

describe('a button in a form the browser posts by itself', () => {
	it('shows it is sending once the browser has taken the form', async () => {
		const form = new BrowserForm();
		const button = buttonOn(form);
		const submission = new NativeSubmission();
		submission.watch(button);
		await form.submitFrom(button);
		vi.runAllTimers();
		expect(submission.isSending).toBe(true);
	});
});
