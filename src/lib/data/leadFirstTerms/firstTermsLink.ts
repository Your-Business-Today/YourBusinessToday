import { currentFirstTermsVersion } from './firstTermsVersion';

/** One first terms link made for a lead, and its acceptance once the lead has given it. */
export type FirstTermsLink = {
	id: string;
	clientId: string;
	termsVersion: string;
	token: string;
	madeAt: string;
	acceptance: FirstTermsAcceptance | null;
};

export type FirstTermsAcceptance = { acceptedName: string; acceptedRole: string; acceptedAt: string };

export function isAcceptedInForce(link: FirstTermsLink): boolean {
	return link.acceptance !== null && link.termsVersion === currentFirstTermsVersion;
}

export function linkInForce(links: FirstTermsLink[]): FirstTermsLink | null {
	return links.find((link) => link.termsVersion === currentFirstTermsVersion) ?? null;
}

/** The latest acceptance of any version, so a lead asked to accept a new version can be told which it accepted before. */
export function latestAccepted(links: FirstTermsLink[]): FirstTermsLink | null {
	const accepted = links.filter((link) => link.acceptance !== null);
	accepted.sort((first, second) => second.madeAt.localeCompare(first.madeAt));
	return accepted[0] ?? null;
}
