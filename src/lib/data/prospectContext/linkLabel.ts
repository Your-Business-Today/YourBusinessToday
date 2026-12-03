const wwwPrefix = /^www\./;

/** The site a link goes to, as the label a person's links show: linkedin.com for a LinkedIn profile. */
export function linkLabelOf(address: string): string {
	const host = new URL(address).hostname;
	return host.replace(wwwPrefix, '');
}
