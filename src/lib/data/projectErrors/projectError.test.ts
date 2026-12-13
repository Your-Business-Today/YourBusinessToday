import { describe, expect, it } from 'vitest';
import { errorLogOrder, type ProjectError } from './projectError';

function errorSeen(id: string, lastSeenAt: string, status: ProjectError['status']): ProjectError {
	return { id, projectId: 'p', whatFailed: id, whereFailed: '/', release: '', signedInRole: '', occurrenceCount: 1, firstSeenAt: lastSeenAt, lastSeenAt, status, resolvedAt: null };
}

describe('the order of a project error log', () => {
	it('puts the open errors first, then the resolved, each the most recently seen first', () => {
		const errors = [errorSeen('old open', '2026-12-01T00:00:00Z', 'open'), errorSeen('new resolved', '2026-12-12T00:00:00Z', 'resolved'), errorSeen('new open', '2026-12-10T00:00:00Z', 'open')];
		expect(errorLogOrder(errors).map((error) => error.id)).toEqual(['new open', 'old open', 'new resolved']);
	});
});
