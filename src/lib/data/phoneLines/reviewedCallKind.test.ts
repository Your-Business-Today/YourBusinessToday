import { describe, expect, it } from 'vitest';
import { noMessageWords, reviewedCallKind, reviewedCallText, silentWords, type CallToReview } from './reviewedCallKind';
import { oneLine, whoCalled } from './reviewedCallWords';

const spoke = 'AI: Hello, Ellie speaking.\nUser: Hi, I need someone to look at a fire door please.';

function call(details: Record<string, unknown>, extra: Partial<CallToReview> = {}): CallToReview {
	return { summary: 'A caller asked for a fire door quote.', details, transcript: spoke, endedReason: 'customer-ended-call', ...extra };
}

describe('reviewedCallKind', () => {
	const cases: [string, CallToReview, string][] = [
		['a caller who said nothing is silent', call({ call_type: 'sales call' }, { transcript: 'AI: Hello, Ellie speaking.' }), 'silent'],
		['a sales call is noise', call({ call_type: 'Sales call', urgent: 'yes' }), 'noise'],
		['a recorded message is noise', call({ call_type: 'wrong number or recorded message' }), 'noise'],
		['a call put through is put through', call({ call_type: 'enquiry' }, { endedReason: 'assistant-forwarded-call' }), 'transferred'],
		['an urgent call put through is urgent', call({ urgent: true }, { endedReason: 'assistant-forwarded-call' }), 'urgent'],
		['an urgent message is urgent', call({ urgent: 'Yes', action_needed: 'none' }), 'urgent'],
		['a hang-up before a message waits on a call back', call({ call_type: 'no message left' }), 'callBack'],
		['a message needing action waits on a call back', call({ action_needed: 'Send a quote' }), 'callBack'],
		['a call with no details at all waits on a call back', call({}), 'callBack'],
		['a message needing nothing is a message', call({ call_type: 'enquiry', action_needed: 'No action' }), 'message']
	];

	it.each(cases)('%s', (_, reviewed, kind) => {
		expect(reviewedCallKind(reviewed)).toBe(kind);
	});
});

describe('reviewedCallText', () => {
	it('says a silent caller hung up, and a hang-up before a message says so', () => {
		expect(reviewedCallText(call({}), 'silent')).toBe(silentWords);
		expect(reviewedCallText(call({ call_type: 'no message left' }), 'callBack')).toBe(noMessageWords);
	});

	it("falls back from the summary to the reason noted, then to the caller's first real words", () => {
		expect(reviewedCallText(call({ reason: 'A quote' }, { summary: '' }), 'message')).toBe('A quote');
		expect(reviewedCallText(call({}, { summary: '', transcript: 'User: Hi\nUser: I need a fire door quote' }), 'callBack')).toBe('I need a fire door quote');
	});

	it('cuts a long line at 140 characters with an ellipsis', () => {
		const cut = oneLine('word '.repeat(40));
		expect(cut.length).toBe(140);
		expect(cut.endsWith('…')).toBe(true);
	});
});

describe('whoCalled', () => {
	it('names the caller and their company, then who they asked for and the site', () => {
		const details = { caller_name: 'Lisa', caller_company: 'Victoria Plumbing', site_or_property: '64 Ravenswood Avenue' };
		expect(whoCalled(details)).toBe('Lisa, Victoria Plumbing (64 Ravenswood Avenue)');
		expect(whoCalled({ asked_for: 'Jeremy' })).toBe('Caller (asked for Jeremy)');
		expect(whoCalled({})).toBe('');
	});
});
