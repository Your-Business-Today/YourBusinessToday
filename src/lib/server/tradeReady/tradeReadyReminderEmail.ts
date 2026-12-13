import { companyDetails } from '$lib/data/companyDetails';
import { statementReminderKind, type ReminderDue } from '$lib/data/tradeReady/account/remindersDue';
import { formatShortDate } from '$lib/data/tradeReady/tradeReadyFormatting';
import { tradeReadyPaths } from '$lib/data/tradeReady/tradeReadyPaths';
import { wordingIn, type Language } from '$lib/data/tradeReady/wording/languages';
import type { KeyDatesWording } from '$lib/data/tradeReady/wording/keyDatesWordingType';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

const accountLink = `${companyDetails.websiteUrl}${tradeReadyPaths.account}`;

/** The plain-text reminder emailed the day before, in the person's language, naming each date due tomorrow and how to stop. */
export function tradeReadyReminderEmail(to: string, reminders: ReminderDue[], language: Language): TransactionalEmail {
	const { account, keyDates } = wordingIn[language];
	const { email: wording } = account;
	const lines = reminders.map((reminder) => wording.line(titleOf(reminder, keyDates), formatShortDate(reminder.dueOn)));
	const [first] = reminders;
	const subject = wording.subject(titleOf(first, keyDates), formatShortDate(first.dueOn));
	const text = [wording.opening, '', ...lines, '', wording.guidance, '', wording.stopping(accountLink)].join('\n');
	return { to, subject, text, headers: { 'List-Unsubscribe': `<${accountLink}>` } };
}

function titleOf({ kind }: ReminderDue, keyDates: KeyDatesWording): string {
	if (kind === statementReminderKind) return keyDates.statementTitle;
	const { title } = keyDates.kinds[kind];
	return title;
}
