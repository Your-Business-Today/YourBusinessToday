import { describe, expect, it } from 'vitest';
import { validateStarlingToken } from './bankFeedRules';

const pastedToken = 'eyJhbGciOiJQUzI1NiJ9.a-token_body.signature';

describe('a Starling token as pasted', () => {
	it('is taken exactly as pasted', () => {
		expect(validateStarlingToken(pastedToken)).toEqual({ token: pastedToken });
	});

	it('is refused when nothing was pasted', () => {
		expect(validateStarlingToken('')).toBe('Paste the Starling personal access token into the box.');
	});

	it('is refused when too short to be a token, saying how long it was', () => {
		expect(validateStarlingToken('short')).toBe('A Starling token is 20 to 4000 characters; 5 were pasted.');
	});

	it('is refused, never trimmed, when it carries a space or line break', () => {
		expect(validateStarlingToken(`${pastedToken} `)).toMatch(/space, line break/);
		expect(validateStarlingToken(`${pastedToken}\n`)).toMatch(/space, line break/);
	});
});
