import { companyDetails } from '$lib/data/companyDetails';
import { escapeHtml } from '$lib/data/escapeHtml';
import { preOnboardingQuestions } from '$lib/data/preOnboarding/preOnboardingQuestions';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

const paragraphStyle = 'margin:0 0 14px;font-size:15px;line-height:1.6;';
const brandColours = { signal: '#ff4d5e', night: '#0b0e16' } as const;
const buttonStyle = `display:inline-block;padding:12px 20px;background-color:${brandColours.signal};color:${brandColours.night};border-radius:8px;text-decoration:none;font-weight:700;`;
const questionCount = preOnboardingQuestions.length;

/** The page the prospect answers on, named by the invitation's own token, so it opens with no sign-in and for no one else. */
export function answersPageAddress(token: string): string {
	return `${companyDetails.websiteUrl}/approach/meet/${token}`;
}

function paragraph(words: string): string {
	return `<p style="${paragraphStyle}">${escapeHtml(words)}</p>`;
}

function emailOf(toEmail: string, subject: string, opening: string[], token: string): TransactionalEmail {
	const link = answersPageAddress(token);
	const button = `<p style="${paragraphStyle}"><a href="${link}" style="${buttonStyle}">Answer and choose a time</a></p>`;
	const closing = paragraph(`Thank you, ${companyDetails.tradingName}.`);
	return { to: toEmail, subject, html: `${opening.map(paragraph).join('')}${button}${closing}`, replyTo: companyDetails.consultingEmail };
}

/** The questions and the booking link, sent once a firm replied wanting to hear more. */
export function invitationEmailOf(toEmail: string, token: string): TransactionalEmail {
	const opening = [
		'Thank you for your reply.',
		`Before we meet, there are ${questionCount} short questions about how the business runs today: the hours that go on the office work, the software you pay for and what you would fix first. They take about five minutes on a phone, and any you would rather not answer can be left blank.`,
		'Your answers let us come to the meeting with what it could mean for your business in hours and pounds, rather than a pitch. On the same page you choose a time to meet that suits you.'
	];
	return emailOf(toEmail, 'A few questions before we meet, and a time that suits you', opening, token);
}

/** The one reminder, sent when nothing has come back a few days after the invitation. */
export function reminderEmailOf(toEmail: string, token: string): TransactionalEmail {
	const opening = [
		'A short reminder of the questions we sent after your reply, and the page where you can choose a time to meet.',
		'It takes about five minutes, and we will not remind you again.'
	];
	return emailOf(toEmail, 'Reminder: a time to meet, and a few questions first', opening, token);
}
