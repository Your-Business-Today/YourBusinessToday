import { parsePublicUrl } from '$lib/server/clients/parsePublicUrl';

const mostLinksTried = 6;
const goneStatuses = [404, 410];
const firstServerFailureStatus = 500;
const linkTimeoutMilliseconds = 5000;
const linkPattern = /(?:href|src)=["']([^"'#]+)["']/gi;
const pageLinkPattern = /\.(?:css|js|ico|woff2?)(?:\?|$)|^(?:mailto|tel|javascript|data):/i;

/** How many of the first links and images on the page, on the same site, do not answer. */
export async function countBrokenLinks(page: URL, html: string): Promise<number> {
	const links = sameSiteLinks(page, html).slice(0, mostLinksTried);
	const answers = await Promise.all(links.map(isLinkBroken));
	return answers.filter((isBroken) => isBroken).length;
}

function sameSiteLinks(page: URL, html: string): URL[] {
	const addresses = [...html.matchAll(linkPattern)].map((match) => match[1].trim());
	const links = addresses
		.filter((address) => !pageLinkPattern.test(address))
		.map((address) => (URL.canParse(address, page) ? parsePublicUrl(new URL(address, page).href) : null))
		.filter((link): link is URL => link !== null && link.hostname === page.hostname && link.href !== page.href);
	return [...new Map(links.map((link) => [link.href, link])).values()];
}

async function isLinkBroken(link: URL): Promise<boolean> {
	const signal = AbortSignal.timeout(linkTimeoutMilliseconds);
	const response = await fetch(link, { method: 'HEAD', redirect: 'follow', signal }).catch(() => null);
	if (response === null) return true;
	const isGone = goneStatuses.includes(response.status);
	return isGone || response.status >= firstServerFailureStatus;
}
