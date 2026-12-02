import { describe, expect, it } from 'vitest';
import { confirmLinkFor } from './confirmLinkFor';
import { readEmailLink } from './emailLink';

function readerOf(query: string) {
	const parameters = new URLSearchParams(query);
	return (field: string) => parameters.get(field);
}

describe('readEmailLink', () => {
	it('reads back the link the site emailed', () => {
		const emailed = new URL(
			confirmLinkFor(
				'https://yourbusiness.today',
				{ hashed_token: 'hash', verification_type: 'recovery' },
				'/account/set-password'
			)
		);
		const link = readEmailLink((field) => emailed.searchParams.get(field));
		expect(link).toEqual({ tokenHash: 'hash', linkType: 'recovery', next: '/account/set-password' });
	});

	it('refuses a link with no token', () => {
		expect(readEmailLink(readerOf('type=recovery'))).toBeNull();
	});

	it('refuses a link of a kind the site never sends', () => {
		expect(readEmailLink(readerOf('token_hash=hash&type=phone_change'))).toBeNull();
	});
});
