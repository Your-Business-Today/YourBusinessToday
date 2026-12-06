import { emailButtonHtml, fallbackLinkHtml, renderEmailFrame } from './emailFrame';
import { emailStyles } from './emailLook';

/**
 * The frame every invitation email shares: the heading, the one button, and the link spelled out beneath it,
 * with anything an invitation adds after the button.
 */
export function renderInviteEmail(
	heading: string,
	body: string,
	openUrl: string,
	buttonLabel: string,
	afterButtonHtml = ''
): string {
	return renderEmailFrame(`
		<h1 style="${emailStyles.heading}">${heading}</h1>
		<p style="${emailStyles.text}margin-bottom:24px;">${body}</p>
		${emailButtonHtml(openUrl, buttonLabel)}
		${afterButtonHtml}
		${fallbackLinkHtml(openUrl)}`);
}

/** What the invited person does next: a newcomer sets a password; someone with an account signs in. */
export function arrivalInstruction(isNewAccount: boolean, whatIsWaiting: string): string {
	if (isNewAccount) return `Set a password to get in; ${whatIsWaiting} will be waiting.`;
	return `Sign in with the account you already have and ${whatIsWaiting} will be on your projects page.`;
}

export function arrivalButtonLabel(isNewAccount: boolean, openLabel: string): string {
	return isNewAccount ? 'Set your password' : openLabel;
}
