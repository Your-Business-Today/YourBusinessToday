import { describe, expect, it } from 'vitest';
import { describeDiscussion, isWaitingOnClaude, type DiscussionMessage } from './discussionMessage';
import { discussionKinds, discussionLimits, discussionRefusals, messageRefusal } from './discussionRules';

const said = (body: string, isFromClaude: boolean, kind: DiscussionMessage['kind'] = discussionKinds.said): DiscussionMessage => ({
	id: body,
	kind,
	body,
	isFromClaude,
	authorName: 'James',
	createdAt: '2026-12-05T10:00:00Z',
	replaced: null
});

describe('the discussion on an approach email', () => {
	it('waits on a Claude only when a person had the last word', () => {
		expect(isWaitingOnClaude([])).toBe(false);
		expect(isWaitingOnClaude([said('Open with the award.', false)])).toBe(true);
		expect(isWaitingOnClaude([said('Open with the award.', false), said('Done.', true, discussionKinds.redrafted)])).toBe(false);
	});

	it('reads to a Claude with who spoke, what they did and that an answer is owed', () => {
		const text = describeDiscussion([said('Shortened the opening.', true, discussionKinds.redrafted), said('Now name the award.', false)]);
		expect(text).toContain('James’s Claude rewrote the email: Shortened the opening.');
		expect(text).toContain('James: Now name the award.');
		expect(text).toContain('A person had the last word');
	});

	it('says so when nothing has been said', () => {
		expect(describeDiscussion([])).toContain('nothing said yet');
	});

	it('refuses an empty or overlong message rather than cutting it', () => {
		expect(messageRefusal('   ')).toBe(discussionRefusals.empty);
		expect(messageRefusal('a'.repeat(discussionLimits.longestBody + 1))).toBe(discussionRefusals.tooLong);
		expect(messageRefusal('a'.repeat(discussionLimits.longestBody))).toBeNull();
	});
});
