import { renderInviteEmail } from './inviteEmailShell';

export const passwordResetEmailSubject = 'Set a new password for Your Business Today';

const heading = 'Set a new password';
const body =
	'We have sent you this link so you can get back into your account. Open it, choose a ' +
	'new password, and you will be signed in. If you were not expecting this, you can ' +
	'ignore it — nothing changes until the link is used.';

export function renderPasswordResetEmail(setPasswordUrl: string): string {
	return renderInviteEmail(heading, body, setPasswordUrl, 'Set your password');
}
