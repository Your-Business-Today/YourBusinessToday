/** The two second steps a person can choose: a code from an authenticator app, or a code emailed to their sign-in address. */
export const secondStepMethods = { authenticatorApp: 'authenticator_app', emailedCode: 'emailed_code' } as const;

export type SecondStepMethod = (typeof secondStepMethods)[keyof typeof secondStepMethods];

/** The limits on a second-step code, mirrored by migration 0395. */
export const secondStepCodeRules = {
	digits: 6,
	minutesToUse: 10,
	mostWrongTries: 5,
	secondsBetweenEmails: 60
} as const;

export const secondStepCodePattern = `[0-9]{${secondStepCodeRules.digits}}`;

const wholeCode = new RegExp(`^${secondStepCodePattern}$`);

/** Why a typed code cannot be checked, or null when it is the right shape. */
export function problemWithSecondStepCode(code: string): string | null {
	if (wholeCode.test(code)) return null;
	return `The code is ${secondStepCodeRules.digits} digits.`;
}

/** The page where a person sets up or gives their second step. */
export const secondStepPath = '/account/second-step';
