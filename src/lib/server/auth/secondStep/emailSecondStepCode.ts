import { expiryOfCodeSentAt, freshSecondStepCode, hashOfSecondStepCode, isTooSoonAfter } from './secondStepCodes';
import { latestCodeFor } from './latestSecondStepCode';
import { renderSecondStepCodeEmail, secondStepCodeEmailSubject, secondStepCodeText } from '$lib/server/email/secondStepCodeEmail';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { emailDeliveries } from '$lib/data/emailDelivery';
import type { SecondStepStanding } from './secondStepStanding';

/** What the person is told once a code has been asked for: that it is on its way, or why it is not. */
export type CodeSending = { isSent: boolean; message: string };

const sentMessage = 'We have emailed you a code. It works for ten minutes.';
const tooSoon = 'A code was sent under a minute ago. Check your inbox, or ask again in a minute.';
const signInAgain = 'This sign-in cannot be sent a code. Sign out and sign in again.';
const couldNotSend = 'The code could not be emailed just now. Try again in a minute.';

/** Emails a fresh code to the person's sign-in address for this sign-in session. */
export async function emailSecondStepCode(standing: SecondStepStanding): Promise<CodeSending> {
	const { accountId, sessionId, emailAddress } = standing;
	if (accountId === null || sessionId === null || emailAddress === '') return refused(signInAgain);
	const now = new Date();
	const latest = await latestCodeFor(accountId, sessionId);
	if (latest !== null && isTooSoonAfter(latest.created_at, now)) return refused(tooSoon);
	const code = freshSecondStepCode();
	await keepCode({ accountId, sessionId, codeHash: hashOfSecondStepCode(sessionId, code), sentAt: now });
	const delivery = await sendTransactionalEmail({
		to: emailAddress,
		subject: secondStepCodeEmailSubject,
		html: renderSecondStepCodeEmail(code),
		text: secondStepCodeText(code)
	});
	if (delivery !== emailDeliveries.sent) return refused(couldNotSend);
	return { isSent: true, message: sentMessage };
}

type CodeToKeep = { accountId: string; sessionId: string; codeHash: string; sentAt: Date };

async function keepCode({ accountId, sessionId, codeHash, sentAt }: CodeToKeep): Promise<void> {
	const { error } = await supabaseServiceClient().from('emailed_second_step_codes').insert({
		account_id: accountId,
		session_id: sessionId,
		code_hash: codeHash,
		created_at: sentAt.toISOString(),
		expires_at: expiryOfCodeSentAt(sentAt).toISOString()
	});
	if (error) throw error;
}

function refused(message: string): CodeSending {
	return { isSent: false, message };
}
