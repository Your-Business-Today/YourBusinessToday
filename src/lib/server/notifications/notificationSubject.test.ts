import { describe, expect, it } from 'vitest';
import { subjectOf } from './notificationSubject';

describe('the subject of a notification', () => {
	it('is the error a project reported, opening the project’s Errors page', () => {
		const subject = subjectOf({ project_error_id: 'e1', project_errors: { what_failed: 'Timed out reading the valuation', project_id: 'p1' } });
		expect(subject).toEqual({ kind: 'error', id: 'e1', title: 'Timed out reading the valuation', projectId: 'p1', organisationId: '', path: '/projects/p1/errors' });
	});
});
