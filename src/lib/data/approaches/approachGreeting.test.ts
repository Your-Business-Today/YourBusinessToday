import { describe, expect, it } from 'vitest';
import { greetedNameOf, greetingFittedTo, greetingRefusal, isMailboxOf } from './approachGreeting';

const body = (greeting: string) => `${greeting}\n\nI'm Nigel from Your Business Today.\n\nNigel Reilly`;

describe('whom an approach greets by name', () => {
	it('reads the first name from the greeting', () => {
		expect(greetedNameOf(body('Hi Alex,'))).toBe('Alex');
		expect(greetedNameOf(body('Dear Alex Smith,'))).toBe('Alex');
	});

	it('finds nobody in a generic greeting', () => {
		expect(greetedNameOf(body('Hello,'))).toBeNull();
		expect(greetedNameOf(body('Hi there,'))).toBeNull();
		expect(greetedNameOf(body('Hi Sheengate team,'))).toBeNull();
		expect(greetedNameOf(body('Dear Sir or Madam,'))).toBeNull();
	});
});

describe('a person’s own mailbox', () => {
	it('carries their name before the @', () => {
		expect(isMailboxOf('alex@sheengate.co.uk', 'Alex')).toBe(true);
		expect(isMailboxOf('alex.smith@sheengate.co.uk', 'Alex')).toBe(true);
		expect(isMailboxOf('smith.alex@sheengate.co.uk', 'Alex')).toBe(true);
	});

	it('is not a shared inbox, nor a word that only holds the name', () => {
		expect(isMailboxOf('sales@sheengate.co.uk', 'Alex')).toBe(false);
		expect(isMailboxOf('sales@sheengate.co.uk', 'Al')).toBe(false);
		expect(isMailboxOf('info@sheengate.co.uk', 'Alex')).toBe(false);
	});
});

describe('a greeting that fits its address', () => {
	it('refuses a name on a shared inbox', () => {
		expect(greetingRefusal(body('Hi Alex,'), 'sales@sheengate.co.uk')).toContain('not Alex\'s own mailbox');
	});

	it('keeps a name on the person’s own mailbox, and a generic greeting anywhere', () => {
		expect(greetingRefusal(body('Hi Alex,'), 'alex@sheengate.co.uk')).toBeNull();
		expect(greetingRefusal(body('Hello,'), 'sales@sheengate.co.uk')).toBeNull();
	});
});

describe('a greeting fitted to a new address', () => {
	it('swaps a name the address does not carry for the generic greeting', () => {
		expect(greetingFittedTo(body('Hi Alex,'), 'sales@sheengate.co.uk')).toBe(body('Hello,'));
	});

	it('leaves a greeting that already fits', () => {
		expect(greetingFittedTo(body('Hi Alex,'), 'alex@sheengate.co.uk')).toBe(body('Hi Alex,'));
		expect(greetingFittedTo(body('Hello,'), 'alex@sheengate.co.uk')).toBe(body('Hello,'));
	});
});
