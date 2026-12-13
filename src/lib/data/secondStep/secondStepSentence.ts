import { secondStepMethods, type SecondStepMethod } from './secondStepRules';

/** Whether a person's two-step sign-in is on and how, as the account page and who_am_i both say it. */
export function secondStepSentence(method: SecondStepMethod | null, emailAddress: string): string {
	if (method === secondStepMethods.authenticatorApp) return 'On, with an authenticator app';
	if (method === secondStepMethods.emailedCode) return `On, with a code emailed to ${emailAddress}`;
	return 'Off: your password alone signs you in';
}
