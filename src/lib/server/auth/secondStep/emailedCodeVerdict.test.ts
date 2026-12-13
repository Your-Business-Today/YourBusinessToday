import { describe, expect, it } from 'vitest';
import { hashOfSecondStepCode } from './secondStepCodes';
import { verdictOnEmailedCode } from './emailedCodeVerdict';
import type { KeptSecondStepCode } from './latestSecondStepCode';

const sessionId = 'b0c1d2e3-0000-4000-8000-000000000001';
const now = new Date('2026-12-13T10:05:00Z');
const rightHash = hashOfSecondStepCode(sessionId, '042917');
const wrongHash = hashOfSecondStepCode(sessionId, '111111');

const kept: KeptSecondStepCode = {
	id: 'c0de0000-0000-4000-8000-000000000001',
	code_hash: rightHash,
	wrong_tries: 0,
	expires_at: '2026-12-13T10:10:00Z',
	used_at: null,
	created_at: '2026-12-13T10:00:00Z'
};

describe('a typed emailed code', () => {
	it.each([
		['no code was asked for', null, rightHash, 'refused'],
		['the code was used', { ...kept, used_at: '2026-12-13T10:01:00Z' }, rightHash, 'refused'],
		['the code has run out', { ...kept, expires_at: '2026-12-13T10:04:59Z' }, rightHash, 'refused'],
		['the code had five wrong tries', { ...kept, wrong_tries: 5 }, rightHash, 'refused'],
		['the code typed is wrong', kept, wrongHash, 'wrong'],
		['the code typed is right', kept, rightHash, 'right'],
		['the right code after four wrong tries', { ...kept, wrong_tries: 4 }, rightHash, 'right']
	] as const)('when %s', (_case, keptCode, typedHash, expectedKind) => {
		expect(verdictOnEmailedCode(keptCode, typedHash, now).kind).toBe(expectedKind);
	});
});
