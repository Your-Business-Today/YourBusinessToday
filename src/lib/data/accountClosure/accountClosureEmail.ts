import { consultingMailbox } from '$lib/data/emailToSendRules';
import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import type { ServiceEndEmail } from '$lib/data/serviceEnding/serviceEndConfirmation';
import type { ClosurePerson } from './accountClosureConfirmation';

/** What the confirmation says: who it greets, whose account closed, at which organisation and on what day. */
export type AccountClosure = { managerName: string; closed: ClosurePerson; organisationName: string; closedOn: string };

const nameSeparator = /\s+/;

/** The confirmation's words, the day written in full. */
export function writeAccountClosureEmail(closure: AccountClosure): ServiceEndEmail {
	const { closed, organisationName } = closure;
	const closedOn = dayInWords(closure.closedOn);
	return { subject: `Your Business Today: ${closed.name}'s access to ${organisationName} ended on ${closedOn}`, paragraphs: paragraphsOf(closure) };
}

function paragraphsOf(closure: AccountClosure): string[] {
	const firstName = closure.managerName.trim().split(nameSeparator)[0];
	const { closed, organisationName } = closure;
	return [
		`Hi ${firstName},`,
		`This confirms that ${closed.name} (${closed.email}) was taken off ${organisationName} on Your Business Today, and their access ended on ${dayInWords(closure.closedOn)}. From that day they cannot sign in to ${organisationName} or see any of its projects.`,
		'Nothing they wrote or did while they were on it is deleted: it stays with your organisation.',
		`If this was not meant to happen, a manager of ${organisationName} can invite them again at any time, or reply to this email and we will help.`,
		`Many thanks,\nYour Business Today\n${consultingMailbox}`
	];
}
