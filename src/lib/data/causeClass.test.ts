import { describe, expect, it } from 'vitest';
import { causeClassLimits, causeClassRefusals, validateNewCauseClass, unknownCauseClassRefusal } from './causeClass';

const classes = [{ id: 'data', projectId: 'project', name: 'Data shape', description: '' }];

describe('a new cause class', () => {
	it('is refused when its name is taken in any case', () => {
		expect(validateNewCauseClass('data SHAPE', '', classes)).toBe(causeClassRefusals.nameTaken);
	});

	it('is refused, never cut short, when its name is too long', () => {
		const longName = 'x'.repeat(causeClassLimits.name + 1);
		expect(validateNewCauseClass(longName, '', classes)).toBe(causeClassRefusals.nameTooLong);
	});

	it('is accepted when it is new and fits', () => {
		expect(validateNewCauseClass('Copied logic', 'The same rule written twice', classes)).toBeNull();
	});

	it('names the classes a project has when one asked for is not among them', () => {
		expect(unknownCauseClassRefusal('Timing', classes)).toContain('Data shape');
	});
});
