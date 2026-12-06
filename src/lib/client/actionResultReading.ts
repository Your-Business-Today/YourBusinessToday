import type { ActionResult } from '@sveltejs/kit';
import { actionResultTypes } from './actionResultTypes';

const fallbackErrorMessage = 'Something went wrong — please try again.';

export function errorMessageFor(result: ActionResult): string | null {
	if (result.type === actionResultTypes.failure) {
		const failureData = result.data as { message?: unknown } | undefined;
		return typeof failureData?.message === 'string' ? failureData.message : fallbackErrorMessage;
	}
	if (result.type === actionResultTypes.error) return fallbackErrorMessage;
	return null;
}

export function failureDataOf(result: ActionResult): Record<string, unknown> | null {
	if (result.type !== actionResultTypes.failure) return null;
	return (result.data as Record<string, unknown> | undefined) ?? null;
}
