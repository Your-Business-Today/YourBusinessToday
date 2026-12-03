/** How two people or organisations are connected, as a screenshot shows it. */
export type ConnectionHow =
	| 'worked_together'
	| 'mutual_contact'
	| 'recommended'
	| 'studied_together'
	| 'same_body'
	| 'client_of'
	| 'supplier_of'
	| 'partner_of';

export const connectionHows: ConnectionHow[] = [
	'worked_together',
	'mutual_contact',
	'recommended',
	'studied_together',
	'same_body',
	'client_of',
	'supplier_of',
	'partner_of'
];

export const connectionHowLabels: Record<ConnectionHow, string> = {
	worked_together: 'worked together',
	mutual_contact: 'connected',
	recommended: 'recommended',
	studied_together: 'studied together',
	same_body: 'in the same body',
	client_of: 'client of',
	supplier_of: 'supplier of',
	partner_of: 'partner of'
};

/** The limits migration 0311 and the People register put on a connection, stated once. */
export const networkConnectionLimits = { mostConnections: 100, longestPersonName: 200, mostNamesToMatch: 50 } as const;
