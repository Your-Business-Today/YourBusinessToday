import { describe, expect, it } from 'vitest';
import { bankFeedStandingOf } from './bankFeedStanding';

const feed = { bankAccountName: 'Personal', broughtInTo: null, isFailing: false, lastRunNote: '' };

describe('where the Starling feed stands on the Bank page', () => {
	it('asks for a token when none is connected', () => {
		expect(bankFeedStandingOf(null).isConnected).toBe(false);
	});

	it('says the first statement comes in tonight once connected', () => {
		expect(bankFeedStandingOf(feed).sentence).toBe('Connected. The statement first comes in tonight, before 07:00.');
	});

	it('shows red with the reason when last night failed', () => {
		const standing = bankFeedStandingOf({ ...feed, isFailing: true, lastRunNote: 'Starling did not accept the token.' });
		expect(standing.badgeTone).toBe('negative');
		expect(standing.sentence).toBe("Last night's statement did not come in. Starling did not accept the token.");
	});
});
