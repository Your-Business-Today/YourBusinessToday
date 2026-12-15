import type { KeptRow } from '../financials/financialsExport';

type Words = (event: KeptRow) => string;

const stageArrow = ' → ';

const joined = (words: string, joining: string): Words => (event) => {
	const reference = event.RecordReference ?? '';
	return reference === '' ? words : `${words} ${joining} ${reference}`;
};

const named = (words: string): Words => (event) => {
	const reference = event.RecordReference ?? '';
	return reference === '' ? words : `${words}: ${reference}`;
};

const plain = (words: string): Words => () => words;

const stageMove: Words = (event) => {
	const [, stageAfter = ''] = (event.Detail ?? '').split(stageArrow);
	return stageAfter === '' ? 'moved the project on' : `marked ${stageAfter}`;
};

/** What each audit event the portal's activity feed showed says, by its kept event type; an event type not here was never on the feed. */
const auditWordsByType = new Map<string, Words>([
	['83', stageMove],
	['84', plain("updated the project's details")],
	['67', plain('changed the legal hold')],
	['0', joined('filed an email', 'to')],
	['1', joined('filed an email', 'to')],
	['2', named('raised a record from an email')],
	['13', joined('sent an email', 'about')],
	['7', joined('drafted an email', 'about')],
	['23', joined('posted a message', 'on')],
	['37', joined('posted a message', 'on')],
	['17', joined('filed a document', 'to')],
	['54', plain("exported the Contractor's Report")],
	['24', named('added a to-do')],
	['25', named('ticked off a to-do')],
	['8', named('locked the valuation')],
	['27', named('approved a work order')],
	['28', named('rejected a work order')],
	['29', named('cancelled a work order')],
	['20', plain('deleted a draft work order')],
	['62', named('issued a payment certificate')],
	['63', named('approved a payment certificate')],
	['31', plain('set a cost code budget')]
]);

/** What an audit event says on the feed; none when the feed never showed its kind. */
export function auditWordsOf(event: KeptRow): string | null {
	const words = auditWordsByType.get((event.EventType ?? '').trim());
	if (words === undefined) return null;
	return words(event);
}
