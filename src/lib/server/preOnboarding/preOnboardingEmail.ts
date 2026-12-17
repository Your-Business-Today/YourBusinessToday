import { companyDetails } from '$lib/data/companyDetails';
import { escapeHtml } from '$lib/data/escapeHtml';
import { questionCount } from '$lib/data/preOnboarding/preOnboardingQuestions';
import { emailButtonHtml } from '$lib/server/email/emailFrame';
import { emailFonts, emailColours } from '$lib/server/email/emailLook';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

const paragraphStyle = `margin:0 0 14px;font-family:${emailFonts.text};font-size:15px;line-height:1.6;color:${emailColours.ink};`;

/** The page the prospect answers on, named by the invitation's own token, so it opens with no sign-in and for no one else. */
export function answersPageAddress(token: string): string {
	return `${companyDetails.websiteUrl}/approach/meet/${token}`;
}

function paragraph(words: string): string {
	return `<p style="${paragraphStyle}">${escapeHtml(words)}</p>`;
}

function emailOf(toEmail: string, subject: string, opening: string[], token: string): TransactionalEmail {
	const link = answersPageAddress(token);
	const button = `<p style="${paragraphStyle}">${emailButtonHtml(link, 'Answer the questions')}</p>`;
	const closing = paragraph(`Thank you, ${companyDetails.tradingName}.`);
	return { to: toEmail, subject, html: `${opening.map(paragraph).join('')}${button}${closing}`, replyTo: companyDetails.consultingEmail };
}

/** The questions and the booking link, sent once a firm replied wanting to hear more. */
export function invitationEmailOf(toEmail: string, token: string): TransactionalEmail {
	const opening = [
		'Thank you for your reply.',
		`There are ${questionCount} short questions about how the business runs today, one tap each and no typing needed. They take about five minutes on a phone, "Not sure" is always a fine answer, and you can save them and come back.`,
		'Your answers let us show you what more time back could mean for your business, rather than a pitch. On the same page you can choose a time to meet, if you would like one.'
	];
	return emailOf(toEmail, 'A few quick questions about your business', opening, token);
}

/** The one reminder, sent when nothing has come back a few days after the invitation. */
export function reminderEmailOf(toEmail: string, token: string): TransactionalEmail {
	const opening = [
		'A short reminder of the questions we sent after your reply. You can pick up where you left off, and choose a time to meet if you would like one.',
		'It takes about five minutes, and we will not remind you again.'
	];
	return emailOf(toEmail, 'Reminder: a few quick questions about your business', opening, token);
}
