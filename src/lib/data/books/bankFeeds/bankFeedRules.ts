/** The limits of a Starling personal access token as the Bank page takes it, and of books_bank_feeds (migration 0317). */
export const bankFeedLimits = { shortestToken: 20, longestToken: 4000, accountNameLength: 200, noteLength: 2000 } as const;

/** The read-only permissions the token needs, as Starling names them on its developer site. */
export const starlingReadScopes = ['account:read', 'balance:read', 'transaction:read'] as const;

const tokenCharacters = /^[A-Za-z0-9._~+/=-]+$/;

/** The token as pasted, or why it cannot be a Starling token: never trimmed, since a token changed by one character is another. */
export function validateStarlingToken(token: unknown): string | { token: string } {
	if (typeof token !== 'string' || token === '') return 'Paste the Starling personal access token into the box.';
	const { shortestToken, longestToken } = bankFeedLimits;
	const isTooShort = token.length < shortestToken;
	const isTooLong = token.length > longestToken;
	if (isTooShort || isTooLong) return `A Starling token is ${shortestToken} to ${longestToken} characters; ${token.length} were pasted.`;
	if (!tokenCharacters.test(token)) return 'The token has a space, line break or other character a Starling token never holds. Copy it again from Starling.';
	return { token };
}
