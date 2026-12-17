import { formatPoundsAndPence } from '$lib/data/books/money';
import { formatBritishDate } from '$lib/data/britishDate';
import { renewalKindLabels } from '$lib/data/renewalsRegister/renewalEntryRules';
import { briefPageAddress, briefPages, type BriefPage } from './briefAddresses';
import { briefHeadings } from './briefHeadings';
import type { BriefApproval, BriefDeadlines, BriefMoney, BriefPersonOff, BriefUnreadRoom, MorningBrief } from './morningBrief';

/** One line of the emailed brief: a plain figure or name, and the page of the site where it is worked. */
export type BriefEmailLine = { text: string; href: string };

/** One heading of the emailed brief with its lines; a part left out of the brief has no section at all. */
export type BriefEmailSection = { heading: string; lines: BriefEmailLine[] };

export const briefEmailWords = {
	nothingWaiting: 'Nothing waits on an approver.',
	nothingDue: 'Nothing due soon.',
	nothingExpiring: 'Nothing expiring soon.',
	nobodyOff: 'Everyone is in today.',
	nothingUnread: 'Nothing unread.'
} as const;

function linesOr<Item>(items: Item[], lineOf: (item: Item) => BriefEmailLine, nothing: BriefEmailLine): BriefEmailLine[] {
	if (items.length === 0) return [nothing];
	return items.map(lineOf);
}

function moneySection(money: BriefMoney, cashflowPage: string): BriefEmailSection {
	const week = `${formatBritishDate(money.weekOf)} to ${formatBritishDate(money.weekEnds)}`;
	const lines = [
		`${briefHeadings.cashAtBank}: ${formatPoundsAndPence(money.cashAtBank)}`,
		`${briefHeadings.dueIn} (${week}): ${formatPoundsAndPence(money.totalIn)}`,
		`${briefHeadings.dueOut} (${week}): ${formatPoundsAndPence(money.totalOut)}`
	];
	return { heading: briefHeadings.money, lines: lines.map((text) => ({ text, href: cashflowPage })) };
}

function approvalsSection(approvals: BriefApproval[], approvalsPage: string): BriefEmailSection {
	const lineOf = (approval: BriefApproval) => ({ text: `${approval.kind}: ${approval.name}`, href: approval.href });
	return { heading: briefHeadings.approvals, lines: linesOr(approvals, lineOf, { text: briefEmailWords.nothingWaiting, href: approvalsPage }) };
}

function deadlinesSections(coming: BriefDeadlines, deadlinesPage: string): BriefEmailSection[] {
	const deadlineLine = (deadline: BriefDeadlines['deadlines'][number]) => ({ text: `${formatBritishDate(deadline.dueOn)}: ${deadline.title}`, href: deadlinesPage });
	const renewalLine = (row: BriefDeadlines['renewals'][number]) => ({ text: `${formatBritishDate(row.expiresOn)}: ${renewalKindLabels[row.kind]}, ${row.title}`, href: deadlinesPage });
	return [
		{ heading: briefHeadings.deadlines, lines: linesOr(coming.deadlines, deadlineLine, { text: briefEmailWords.nothingDue, href: deadlinesPage }) },
		{ heading: briefHeadings.renewals, lines: linesOr(coming.renewals, renewalLine, { text: briefEmailWords.nothingExpiring, href: deadlinesPage }) }
	];
}

function peopleOffSection(people: BriefPersonOff[], staffPage: string): BriefEmailSection {
	const lineOf = (person: BriefPersonOff) => ({ text: person.fullName, href: staffPage });
	return { heading: briefHeadings.peopleOff, lines: linesOr(people, lineOf, { text: briefEmailWords.nobodyOff, href: staffPage }) };
}

function unreadSection(rooms: BriefUnreadRoom[], chatPage: string): BriefEmailSection {
	const lineOf = (room: BriefUnreadRoom) => ({ text: `${room.name}: ${room.unreadCount} unread`, href: room.href });
	return { heading: briefHeadings.unread, lines: linesOr(rooms, lineOf, { text: briefEmailWords.nothingUnread, href: chatPage }) };
}

function present<Part>(part: Part | null, sectionsOf: (present: Part) => BriefEmailSection[]): BriefEmailSection[] {
	if (part === null) return [];
	return sectionsOf(part);
}

/**
 * The brief as the email carries it: each part's plain figures and names, each linked to the page where it is
 * worked, in the order the page shows them. A part left out of the brief, its module off or not the reader's, is
 * left out here too. Every address is on the site, without its origin.
 */
export function briefEmailSectionsOf(brief: MorningBrief): BriefEmailSection[] {
	const pageOf = (page: BriefPage) => briefPageAddress(brief.organisationId, page);
	return [
		...present(brief.money, (money) => [moneySection(money, pageOf(briefPages.cashflow))]),
		...present(brief.approvals, (approvals) => [approvalsSection(approvals, pageOf(briefPages.approvals))]),
		...present(brief.deadlines, (coming) => deadlinesSections(coming, pageOf(briefPages.deadlines))),
		...present(brief.peopleOff, (people) => [peopleOffSection(people, pageOf(briefPages.staff))]),
		...present(brief.unreadRooms, (rooms) => [unreadSection(rooms, pageOf(briefPages.chat))])
	];
}
