import { describe, expect, it } from 'vitest';
import { writeAccountClosureEmail } from './accountClosureEmail';

const closure = {
	managerName: 'Jo Prentice',
	closed: { name: 'Sam Carter', email: 'sam@prentice.example' },
	organisationName: 'Prentice Builders',
	closedOn: '2026-12-03'
};

describe('the confirmation that one person’s account closed', () => {
	it('names the person, the organisation and the day access ended', () => {
		const email = writeAccountClosureEmail(closure);
		expect(email.subject).toBe("Your Business Today: Sam Carter's access to Prentice Builders ended on 3 December 2026");
		expect(email.paragraphs[1]).toContain('Sam Carter (sam@prentice.example)');
		expect(email.paragraphs[1]).toContain('ended on 3 December 2026');
	});

	it('greets the manager by their first name', () => {
		expect(writeAccountClosureEmail(closure).paragraphs[0]).toBe('Hi Jo,');
	});
});
