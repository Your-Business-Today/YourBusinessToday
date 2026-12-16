/** How the Clients and Architects pages, and the directory's two groups of them, named what they listed. */
export type PartyPageWords = {
	title: string;
	nameLabel: string;
	contactLabel: string;
	summaryOf: (count: number) => string;
	awaitingMessage: string;
};

const plural = (count: number, one: string, many: string) => (count === 1 ? one : many);

export const clientPageWords: PartyPageWords = {
	title: 'Clients',
	nameLabel: 'Client',
	contactLabel: 'Primary contact',
	summaryOf: (count) => `${count} ${plural(count, 'client', 'clients')} · when a client was a project's party, request documents went to the primary contact here.`,
	awaitingMessage: 'Once it is taken in, every client account and its contacts are listed here.'
};

export const architectPageWords: PartyPageWords = {
	title: 'Architects',
	nameLabel: 'Practice',
	contactLabel: 'Contact',
	summaryOf: (count) =>
		`${count} ${plural(count, 'architect', 'architects')} · when an architect was a project's party, RFIs and other request documents went to the contact email here.`,
	awaitingMessage: 'Once it is taken in, every architect practice and its contacts are listed here.'
};
