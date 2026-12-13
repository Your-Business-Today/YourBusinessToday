import { wordsFor } from '../projects/archivedProjectWords';

/** The kinds of request the portal kept, by the number its export gives them. */
export const RequestKinds = { rfi: '0', general: '7' } as const;

/** The request statuses the portal's pages read by number. */
export const RequestStatuses = { closed: '4' } as const;

/** The days a request had for its answer when no response date was set, as the portal counted them. */
export const defaultResponseWindowDays = 7;

const kindShortNames: Record<string, string> = {
	'0': 'RFI',
	'1': 'RFA',
	'2': 'RFC',
	'3': 'NOD',
	'4': 'RFQ',
	'5': 'RFP',
	'6': 'EOT',
	'7': 'General'
};

const kindLongNames: Record<string, string> = {
	'0': 'Request for Information',
	'1': 'Request for Approval',
	'2': 'Request for Change',
	'3': 'Notice of Delay',
	'4': 'Request for Quotation',
	'5': 'Request for Proposal',
	'6': 'Extension of Time',
	'7': 'General Request'
};

const statusNames: Record<string, string> = {
	'0': 'Needs action',
	'1': 'Open / Awaiting response',
	'4': 'Closed',
	'6': 'Needs variation'
};

/** A kind's short name, as the register's Kind column showed it. */
export const kindShortNameOf = (kind: string): string => wordsFor(kindShortNames, kind);

/** A kind's name in full, as the portal gave it on hover. */
export const kindLongNameOf = (kind: string): string => wordsFor(kindLongNames, kind);

export const statusNameOf = (status: string): string => wordsFor(statusNames, status);
