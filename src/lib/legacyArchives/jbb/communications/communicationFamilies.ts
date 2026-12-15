import { archiveHref } from '../jbbArchiveSite';

/** One category of a record-less communication family: the record the portal filed its emails to, and its slug in the address. */
export type CommunicationCategory = { recordId: string; chipLabel: string; slug: string };

/**
 * One record-less communication family as the portal's Communications page read it
 * (jewel-portal `contracts/RecordLinks/CommunicationFamily.cs`): the general record and its categories.
 */
export type CommunicationFamily = {
	label: string;
	pathway: string;
	portalPath: string;
	generalRecordId: string;
	categories: CommunicationCategory[];
};

const category = (recordId: string, chipLabel: string, slug: string): CommunicationCategory => ({ recordId, chipLabel, slug });

/** The three families, by the folder their page sits under. */
export const communicationFamilies = {
	subcontractors: {
		label: 'Subcontractor communication',
		pathway: 'Subcontractor',
		portalPath: '/subcontractors/communications',
		generalRecordId: 'subcontractor-comms',
		categories: [
			category('subcontractor-comms', 'General', 'subcontractor-communication'),
			category('subcontractor-comms-chase', 'Chaser', 'chaser'),
			category('subcontractor-comms-info', 'Info request', 'info-request'),
			category('subcontractor-comms-hs', 'H&S', 'h-s')
		]
	},
	suppliers: {
		label: 'Supplier communication',
		pathway: 'Supplier',
		portalPath: '/suppliers/communications',
		generalRecordId: 'supplier-comms',
		categories: [category('subcontractor-comms-materials', 'Materials', 'materials'), category('supplier-comms-finishes', 'Finishes', 'finishes')]
	},
	internal: {
		label: 'Internal communication',
		pathway: 'Internal',
		portalPath: '/internal/communications',
		generalRecordId: 'internal-comms',
		categories: [category('internal-comms', 'General', 'internal-communication')]
	}
} as const satisfies Record<string, CommunicationFamily>;

/** The category a family's address names; none for the whole family, or for a slug the family does not have. */
export function categoryOfSlug(family: CommunicationFamily, slug: string | undefined): CommunicationCategory | null {
	return family.categories.find((known) => known.slug === slug) ?? null;
}

/** Whether an email filed to a record belongs on the family's page: its general record or any of its categories, whichever pathway filed it. */
export function isFiledToFamily(family: CommunicationFamily, recordId: string): boolean {
	return recordId === family.generalRecordId || family.categories.some((known) => known.recordId === recordId);
}

/** The chips across a family's page: All, then each category, with the address that narrows the page to it. */
export function categoryTabsOf(family: CommunicationFamily, picked: CommunicationCategory | null) {
	const allTab = { key: 'all', label: 'All', count: null, href: archiveHref(family.portalPath) };
	const categoryTabs = family.categories.map(({ slug, chipLabel }) => ({ key: slug, label: chipLabel, count: null, href: archiveHref(`${family.portalPath}/${slug}`) }));
	return { tabs: [allTab, ...categoryTabs], selectedKey: picked?.slug ?? allTab.key };
}
