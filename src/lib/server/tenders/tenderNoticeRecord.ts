/** One open tender from a public contracts feed, as Business News keeps it in a story's line. */
export type TenderNotice = {
	title: string;
	description: string;
	link: string;
	publishedOn: string;
	buyer: string;
	value: { amount: number; currency: string } | null;
	closesOn: string | null;
	cpvCodes: string[];
};

type Fields = Record<string, unknown>;

const cpvScheme = 'CPV';
const buyerRole = 'buyer';
const eightFigureCode = /^[0-9]{8}$/;

/** The releases of one OCDS release package, or none when it holds none. */
export function releasesIn(body: unknown): Fields[] {
	const releases = (body as { releases?: unknown } | null)?.releases;
	return Array.isArray(releases) ? (releases as Fields[]) : [];
}

/** The address of the package's next page, or null on its last. */
export function nextPageOf(body: unknown): string | null {
	const next = (body as { links?: { next?: unknown } } | null)?.links?.next;
	return typeof next === 'string' && next !== '' ? next : null;
}

/** The tender a release describes, linked by the feed's own notice page, or null when it has no title or no notice page. */
export function parseTenderRelease(release: Fields, noticeLinkOf: (release: Fields) => string | null): TenderNotice | null {
	const tender = fieldsOf(release.tender);
	const title = textOf(tender.title);
	const link = noticeLinkOf(release);
	const publishedOn = textOf(release.date).slice(0, 10);
	if (title === '' || link === null || publishedOn === '') return null;
	return {
		title,
		description: textOf(tender.description),
		link,
		publishedOn,
		buyer: buyerOf(release),
		value: valueOf(fieldsOf(tender.value)),
		closesOn: textOf(fieldsOf(tender.tenderPeriod).endDate).slice(0, 10) || null,
		cpvCodes: cpvCodesOf(tender)
	};
}

function buyerOf(release: Fields): string {
	const named = textOf(fieldsOf(release.buyer).name);
	if (named !== '') return named;
	const buyerParty = listOf(release.parties).map(fieldsOf).find((party) => listOf(party.roles).includes(buyerRole));
	return textOf(buyerParty?.name);
}

function valueOf(value: Fields): TenderNotice['value'] {
	const amount = value.amount;
	const currency = textOf(value.currency);
	if (typeof amount !== 'number' || currency === '') return null;
	return { amount, currency };
}

/** The tender's main CPV code and every item's codes, each kept to its eight figures. */
function cpvCodesOf(tender: Fields): string[] {
	const items = listOf(tender.items).map(fieldsOf);
	const classifications = [tender.classification, ...items.flatMap((item) => [item.classification, ...listOf(item.additionalClassifications)])].map(fieldsOf);
	const codes = classifications.filter((classification) => textOf(classification.scheme).toUpperCase() === cpvScheme).map((classification) => textOf(classification.id).slice(0, 8));
	return [...new Set(codes.filter((code) => eightFigureCode.test(code)))];
}

function fieldsOf(value: unknown): Fields {
	return typeof value === 'object' && value !== null ? (value as Fields) : {};
}

function listOf(value: unknown): unknown[] {
	return Array.isArray(value) ? value : [];
}

function textOf(value: unknown): string {
	return typeof value === 'string' ? value.trim() : '';
}
