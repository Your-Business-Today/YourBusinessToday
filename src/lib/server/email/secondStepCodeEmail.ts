import { renderEmailFrame } from './emailFrame';
import { emailStyles } from './emailLook';
import { secondStepCodeRules } from '$lib/data/secondStep/secondStepRules';

export const secondStepCodeEmailSubject = 'Your sign-in code for Your Business Today';

const explanation =
	`Type this code on the sign-in page to finish signing in. It works once, for ${secondStepCodeRules.minutesToUse} minutes. ` +
	'If you were not signing in, someone has your password: change it, and tell us.';

export function renderSecondStepCodeEmail(code: string): string {
	return renderEmailFrame(`
		<h1 style="${emailStyles.heading}">Your sign-in code</h1>
		<p style="${emailStyles.prompt}font-size:28px;letter-spacing:6px;text-align:center;">${code}</p>
		<p style="${emailStyles.smallPrint}">${explanation}</p>`);
}

export function secondStepCodeText(code: string): string {
	return `Your sign-in code for Your Business Today is ${code}.\n\n${explanation}`;
}
