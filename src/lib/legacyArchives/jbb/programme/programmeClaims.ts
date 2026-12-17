import { inRegisterOrder } from '../requests/requestRegisterOrder';
import { RequestKinds } from '../requests/requestWords';
import { extensionOfTimeKind } from './programmeExtensions';
import { noticeOfDelayKind } from './programmeBanner';
import { inRaisedOrder, type LadClaim } from './programmeLadClaims';
import type { ArchivedRequest } from '../requests/archivedRequest';

/** An Extension of Time on the Claims view, with the Notice of Delay it arose from where that is still kept. */
export type ClaimedExtension = { eot: ArchivedRequest; fromNoticeReference: string | null; daysText: string };

/** The project's claims as the Claims view listed them: Jewel's notices and extensions, then the client's LADs. */
export type ProgrammeClaims = {
	notices: ArchivedRequest[];
	extensions: ClaimedExtension[];
	lads: LadClaim[];
	count: number;
};

/** The Claims view of a project's requests and LADs claims. */
export function programmeClaimsOf(requests: ArchivedRequest[], lads: LadClaim[]): ProgrammeClaims {
	const notices = inRegisterOrder(requests.filter((request) => request.kind === noticeOfDelayKind));
	const eots = inRegisterOrder(requests.filter((request) => request.kind === extensionOfTimeKind));
	const extensions = eots.map((eot) => ({ eot, fromNoticeReference: noticeReferenceOf(eot, notices), daysText: claimedDaysTextOf(eot) }));
	return { notices, extensions, lads: inRaisedOrder(lads), count: notices.length + eots.length + lads.length };
}

function noticeReferenceOf(eot: ArchivedRequest, notices: ArchivedRequest[]): string | null {
	const { RelatedNodRequestId: keptNoticeId = '' } = eot.fields;
	const noticeId = keptNoticeId.trim();
	if (noticeId === '') return null;
	const notice = notices.find((candidate) => candidate.requestId === noticeId);
	return notice?.reference ?? null;
}

/** The days an extension claimed, and those granted once answered, as the Claims view wrote them; nothing where none were claimed. */
function claimedDaysTextOf(eot: ArchivedRequest): string {
	const { EotDaysClaimed: claimed = '', EotDaysGranted: granted = '' } = eot.fields;
	if (claimed.trim() === '') return '';
	const grantedText = granted.trim() === '' ? '' : ` · ${granted} d granted`;
	return `${claimed} d claimed${grantedText}`;
}

/** The RFIs tagged critical path, open ones first, then in the register's order. */
export function criticalRfisOf(requests: ArchivedRequest[]): ArchivedRequest[] {
	const tagged = requests.filter((request) => request.kind === RequestKinds.rfi && request.isCriticalPath);
	const inOrder = inRegisterOrder(tagged);
	return [...inOrder.filter((rfi) => !rfi.isClosed), ...inOrder.filter((rfi) => rfi.isClosed)];
}

/** The critical path RFIs still open: the number that still gates the programme. */
export const openCriticalRfiCountOf = (rfis: ArchivedRequest[]): number => rfis.filter((rfi) => !rfi.isClosed).length;
