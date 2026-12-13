import { isSameHash } from './secondStepCodes';
import { secondStepCodeRules } from '$lib/data/secondStep/secondStepRules';
import type { KeptSecondStepCode } from './latestSecondStepCode';

/** What a typed code earns: the session proved, a wrong try counted against the code, or a refusal that counts nothing. */
export const verdictKinds = { right: 'right', wrong: 'wrong', refused: 'refused' } as const;

export type EmailedCodeVerdict =
	| { kind: typeof verdictKinds.right }
	| { kind: typeof verdictKinds.wrong; message: string }
	| { kind: typeof verdictKinds.refused; message: string };

const askFirst = 'Ask for a code first: press Email me a code.';
const usedUp = 'That code has already been used. Ask for a new one.';
const runOut = 'That code has run out. Ask for a new one.';
const tooManyTries = 'That code has had too many wrong tries. Ask for a new one.';
const notRight = 'That code is not right. Check the latest email from us.';

/** Judges the typed code, as its hash, against the last code emailed for this session. */
export function verdictOnEmailedCode(kept: KeptSecondStepCode | null, typedHash: string, now: Date): EmailedCodeVerdict {
	if (kept === null) return { kind: 'refused', message: askFirst };
	if (kept.used_at !== null) return { kind: 'refused', message: usedUp };
	if (new Date(kept.expires_at) <= now) return { kind: 'refused', message: runOut };
	if (kept.wrong_tries >= secondStepCodeRules.mostWrongTries) return { kind: 'refused', message: tooManyTries };
	if (!isSameHash(kept.code_hash, typedHash)) return { kind: 'wrong', message: notRight };
	return { kind: 'right' };
}
