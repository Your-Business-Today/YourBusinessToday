import { emailStyles } from './emailLook';
import { renderInviteEmail } from './inviteEmailShell';

export function clientInviteEmailSubject(clientName: string): string {
	return `Your ${clientName} account on Your Business Today`;
}

const body =
	'We have opened an account for you so you can see the projects we run for you and ask ' +
	'for changes without writing an email. Set a password to get in.';

export function renderClientInviteEmail(
	contactName: string,
	setPasswordUrl: string,
	portalAddress: string
): string {
	return renderInviteEmail(
		`Hello ${contactName}`,
		body,
		setPasswordUrl,
		'Set your password',
		portalDoorParagraph(portalAddress)
	);
}

function portalDoorParagraph(portalAddress: string): string {
	const portalUrl = new URL(portalAddress);
	const shownAddress = `${portalUrl.host}${portalUrl.pathname}`;
	return `<p style="${emailStyles.text}margin:24px 0 0;">
			After that, your door in is
			<a href="${portalAddress}" style="${emailStyles.link}">${shownAddress}</a>.
		</p>`;
}
