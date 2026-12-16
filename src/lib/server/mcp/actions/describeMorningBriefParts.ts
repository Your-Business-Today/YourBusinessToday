import { formatPoundsAndPence } from '$lib/data/books/money';
import { briefHeadings } from '$lib/data/morningBrief/briefHeadings';
import { renewalKindLabels } from '$lib/data/renewalsRegister/renewalEntryRules';
import type { BriefApproval, BriefDeadlines, BriefMoney, BriefMoneyLine, BriefPersonOff, BriefUnreadRoom } from '$lib/data/morningBrief/morningBrief';


const nothingWaiting = '- Nothing.';

function listOr<Item>(items: Item[], lineOf: (item: Item) => string): string[] {
	if (items.length === 0) return [nothingWaiting];
	return items.map(lineOf);
}

function moneyLine(line: BriefMoneyLine): string {
	return `  - ${line.day}: ${line.source}, ${formatPoundsAndPence(line.amount)}`;
}

export function describeMoney(money: BriefMoney): string[] {
	const week = `${money.weekOf} to ${money.weekEnds}`;
	return [
		`## ${briefHeadings.money}`,
		`- ${briefHeadings.cashAtBank}: ${formatPoundsAndPence(money.cashAtBank)}`,
		`- ${briefHeadings.dueIn} (${week}): ${formatPoundsAndPence(money.totalIn)}`,
		...money.dueIn.map(moneyLine),
		`- ${briefHeadings.dueOut} (${week}): ${formatPoundsAndPence(money.totalOut)}`,
		...money.dueOut.map(moneyLine)
	];
}

export function describeApprovals(approvals: BriefApproval[], origin: string): string[] {
	return [`## ${briefHeadings.approvals}`, ...listOr(approvals, (approval) => `- ${approval.kind}: ${approval.name} (${origin}${approval.href})`)];
}

export function describeDeadlines(part: BriefDeadlines): string[] {
	const deadlines = listOr(part.deadlines, (deadline) => `- ${deadline.dueOn}: ${deadline.title}`);
	const renewals = listOr(part.renewals, (row) => `- ${row.expiresOn}: ${renewalKindLabels[row.kind]}, ${row.title} (owner ${row.ownerName})`);
	return [`## ${briefHeadings.deadlines}`, ...deadlines, '', `## ${briefHeadings.renewals}`, ...renewals];
}

export function describePeopleOff(people: BriefPersonOff[]): string[] {
	return [`## ${briefHeadings.peopleOff}`, ...listOr(people, (person) => `- ${person.fullName}`)];
}

export function describeUnread(rooms: BriefUnreadRoom[], origin: string): string[] {
	return [`## ${briefHeadings.unread}`, ...listOr(rooms, (room) => `- ${room.name}: ${room.unreadCount} unread (${origin}${room.href})`)];
}
