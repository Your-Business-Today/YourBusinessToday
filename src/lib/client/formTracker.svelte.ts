import type { ActionResult, SubmitFunction } from '@sveltejs/kit';
import { actionResultTypes } from './actionResultTypes';

type FormUpdate = (options?: { reset?: boolean }) => Promise<void>;
type SuccessStep = () => unknown;
type SubmitOptions = { shouldKeepFields?: boolean };

const fallbackErrorMessage = 'Something went wrong — please try again.';

const savedShownForMilliseconds = 2000;

/**
 * Per-form save state: exposes isSaving while a submission is in flight,
 * isSaved for two seconds after it succeeds with savedAt kept beside it,
 * blocks double submits, and captures the server's fail() message (or a
 * fallback) into errorMessage for inline display.
 */
export class FormTracker {
	isSaving = $state(false);
	isSaved = $state(false);
	savedAt = $state<Date | null>(null);
	private savedTimer: ReturnType<typeof setTimeout> | undefined;
	errorMessage = $state<string | null>(null);
	failureData = $state<Record<string, unknown> | null>(null);

	reset(): void {
		this.errorMessage = null;
		this.failureData = null;
	}

	/**
	 * Build the use:enhance submit function. onSuccess runs as soon as the save is
	 * confirmed, and is awaited when it navigates; shouldKeepFields leaves what was
	 * typed in place after the response, for forms whose failure the user should be
	 * able to retry without retyping.
	 */
	submit(onSuccess?: SuccessStep, options: SubmitOptions = {}): SubmitFunction {
		return ({ cancel }) => {
			if (this.isSaving) {
				cancel();
				return;
			}
			this.isSaving = true;
			this.isSaved = false;
			this.reset();
			return async ({ update, result }) => {
				try {
					await this.settle(result, update, onSuccess, options);
				} finally {
					this.isSaving = false;
				}
			};
		};
	}

	/**
	 * onSuccess (usually "close the modal") runs BEFORE update(): update() resets the
	 * form fields and then awaits a data refetch, so running it first flashed a
	 * blanked-out form inside the still-open modal before the modal finally closed.
	 * A step that navigates is awaited first: a refresh started while it is in flight
	 * overtakes it, and SvelteKit then leaves the page showing it is still loading.
	 */
	private async settle(
		result: ActionResult,
		update: FormUpdate,
		onSuccess: SuccessStep | undefined,
		options: SubmitOptions
	): Promise<void> {
		const succeeded =
			result.type !== actionResultTypes.failure && result.type !== actionResultTypes.error;
		if (succeeded) await onSuccess?.();
		await update({ reset: options.shouldKeepFields !== true });
		this.errorMessage = errorMessageFor(result);
		this.failureData = failureDataOf(result);
		if (succeeded) this.showSaved();
	}

	private showSaved(): void {
		clearTimeout(this.savedTimer);
		this.isSaved = true;
		this.savedAt = new Date();
		this.savedTimer = setTimeout(() => (this.isSaved = false), savedShownForMilliseconds);
	}
}

function errorMessageFor(result: ActionResult): string | null {
	if (result.type === actionResultTypes.failure) {
		const failureData = result.data as { message?: unknown } | undefined;
		return typeof failureData?.message === 'string' ? failureData.message : fallbackErrorMessage;
	}
	if (result.type === actionResultTypes.error) return fallbackErrorMessage;
	return null;
}

function failureDataOf(result: ActionResult): Record<string, unknown> | null {
	if (result.type !== actionResultTypes.failure) return null;
	return (result.data as Record<string, unknown> | undefined) ?? null;
}
