const mapSearchAddress = 'https://www.google.com/maps/search/';

/** The address that shows one place on a map, or null when there is no address to show. */
export function mapSearchHref(address: string): string | null {
	const place = address.trim();
	if (place === '') return null;
	const query = new URLSearchParams({ api: '1', query: place });
	return `${mapSearchAddress}?${query}`;
}
