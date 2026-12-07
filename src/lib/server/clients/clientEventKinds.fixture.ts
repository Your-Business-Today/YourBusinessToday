/** The kinds of client event a migration's check on client_events allows, in the order it lists them. */
export function kindsListedIn(sql: string): string[] {
	const listing = sql.slice(sql.indexOf('client_events_kind_check\n\tcheck (kind in ('));
	const closing = listing.indexOf('))');
	return [...listing.slice(0, closing).matchAll(/'([a-z_]+)'/g)].map((match) => match[1]);
}
