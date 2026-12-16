export type LegalSection = {
	heading: string;
	paragraphs: string[];
	listItems?: string[];
	namedItems?: LegalNamedItem[];
	links?: LegalLink[];
};

/** A thing the reader may meet by its exact name, such as a cookie, and what it is. */
export type LegalNamedItem = {
	name: string;
	description: string;
};

export type LegalLink = {
	label: string;
	href: string;
};

export type LegalDocument = {
	title: string;
	metaDescription: string;
	lastUpdatedOn: string;
	sections: LegalSection[];
};
