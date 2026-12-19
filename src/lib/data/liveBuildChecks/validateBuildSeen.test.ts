import { describe, expect, it } from 'vitest';
import { buildSeenOutcomes } from './buildSeenRules';
import { buildSeenMessage, fixDetailsFor, fixTitleFor } from './buildSeenWording';
import { validateBuildSeen } from './validateBuildSeen';

const passed = { line: 'The search bar is on every register', outcome: buildSeenOutcomes.passed, seen: 'It is above Jobs, Quotes and Clients' };
const failed = { line: 'The Role menu opens on a phone', outcome: buildSeenOutcomes.failed, seen: 'The menu button does nothing at 390 pixels wide' };
const checkedAt = '2026-12-19T09:05:00Z';

describe('what a check says it saw of a live build', () => {
	it('is taken as sent when every line fits', () => {
		expect(validateBuildSeen({ lines: [passed, failed] })).toEqual([passed, failed]);
	});

	it('is refused by name when a value does not fit, and never cut to fit', () => {
		expect(validateBuildSeen({ lines: [] })).toEqual({ refusal: 'lines is a list of 1 to 30 lines.' });
		expect(validateBuildSeen({ lines: [{ ...passed, outcome: 'Fine' }] })).toEqual({ refusal: 'outcome is one of Passed, Failed, Could not check.' });
		expect(validateBuildSeen({ lines: [{ ...passed, seen: 's'.repeat(1001) }] })).toEqual({ refusal: 'seen is between 1 and 1000 characters.' });
		expect(validateBuildSeen({ lines: [{ ...passed, screenshot: 'x' }] })).toEqual({ refusal: 'screenshot is not a field of a line: send only line, outcome, seen.' });
		expect(validateBuildSeen({ lines: [passed], taskId: 'x' })).toEqual({ refusal: 'taskId is not a field of a check: send only lines.' });
	});
});

describe('what a check leaves behind', () => {
	it('puts every line on the task with its outcome and what was seen, in UK time', () => {
		const message = buildSeenMessage([passed, failed], checkedAt);
		expect(message).toContain('Looked at on the live site, 19 Dec, 09:05:');
		expect(message).toContain('- **Passed**: The search bar is on every register — It is above Jobs, Quotes and Clients');
		expect(message).toContain('- **Failed**: The Role menu opens on a phone');
	});

	it('raises a FIX titled with the first failed line, naming the build and only what failed', () => {
		expect(fixTitleFor([passed, failed])).toBe('FIX: not seen working on the live site: The Role menu opens on a phone');
		const details = fixDetailsFor({ id: 'task-1', title: 'Role menus' }, [passed, failed], checkedAt);
		expect(details).toContain('**The build**: Role menus (task task-1)');
		expect(details).toContain('The menu button does nothing at 390 pixels wide');
		expect(details).not.toContain('The search bar');
	});
});
