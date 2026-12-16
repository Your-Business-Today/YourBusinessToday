import type { CompanyDeadline } from '$lib/data/companyDeadlines/companyDeadline';
import type { RegisterRow } from '$lib/data/renewalsRegister/renewalEntry';

/** One sum expected this week, from the cashflow's own records: where it comes from, the day and how much. */
export type BriefMoneyLine = { source: string; day: string; amount: number };

/** What the books say this morning: the cash at bank, and the money due in and out in the week of today. */
export type BriefMoney = {
	cashAtBank: number;
	weekOf: string;
	weekEnds: string;
	dueIn: BriefMoneyLine[];
	dueOut: BriefMoneyLine[];
	totalIn: number;
	totalOut: number;
};

/** The kinds of thing that wait on an approver, as the brief names them. */
export const briefApprovalKinds = {
	invoice: 'Invoice',
	schedule: 'Billing schedule',
	bill: 'Bill',
	holiday: 'Holiday'
} as const;

export type BriefApprovalKind = (typeof briefApprovalKinds)[keyof typeof briefApprovalKinds];

/** One thing waiting on its approver, with the page where it is decided. */
export type BriefApproval = { kind: BriefApprovalKind; name: string; href: string };

/** The deadlines due soon and the renewals expiring soon, as the Deadlines page lists them. */
export type BriefDeadlines = { deadlines: CompanyDeadline[]; renewals: RegisterRow[] };

/** One person off today, never saying why. */
export type BriefPersonOff = { staffMemberId: string; fullName: string };

/** A chat room with messages the reader has not read yet. */
export type BriefUnreadRoom = { roomId: string; name: string; unreadCount: number; href: string };

/**
 * The morning brief: a reading of records the company already keeps, for one reader on one day. A part is null when
 * its module is off or the reader may not use it, so the brief leaves it out rather than showing it empty.
 */
export type MorningBrief = {
	organisationId: string;
	organisationName: string;
	today: string;
	money: BriefMoney | null;
	approvals: BriefApproval[] | null;
	deadlines: BriefDeadlines | null;
	peopleOff: BriefPersonOff[] | null;
	unreadRooms: BriefUnreadRoom[] | null;
};
