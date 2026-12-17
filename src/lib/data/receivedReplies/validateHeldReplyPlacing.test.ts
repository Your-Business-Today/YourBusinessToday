import { describe, expect, it } from 'vitest';
import { validateHeldReplyPlacing } from './validateHeldReplyPlacing';

const replyId = '6f1c2b8e-1d2a-4c3b-9e8f-0a1b2c3d4e5f';

describe('a held reply and the firm it is put on', () => {
	it('is taken with a reply id and a company number', () => {
		expect(validateHeldReplyPlacing(replyId, '01234567')).toEqual({ replyId, companyNumber: '01234567' });
	});

	it('refuses an id that is not a reply’s', () => {
		expect(validateHeldReplyPlacing('r-1', '01234567')).toContain('replyId');
	});

	it('refuses a company number that is not one', () => {
		expect(validateHeldReplyPlacing(replyId, 'not a number')).toContain('companyNumber');
	});
});
