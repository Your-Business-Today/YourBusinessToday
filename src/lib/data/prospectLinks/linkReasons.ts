/** Why two picked firms are taken to be the same business, as prospect_link_pairs (0316) names it. */
export const linkReasons = {
	sameEmail: 'same_email',
	sameEmailDomain: 'same_email_domain',
	sharedDirector: 'shared_director',
	linkedByHand: 'linked_by_hand'
} as const;

export type LinkReason = (typeof linkReasons)[keyof typeof linkReasons];

/** One reason a pair is linked, with what they share: the address, the domain or the director's name. */
export type LinkSignal = { reason: LinkReason; detail: string };

type ReasonWriter = (detail: string) => string;

const reasonWriters: Record<LinkReason, ReasonWriter> = {
	[linkReasons.sameEmail]: (detail) => `the same email address, ${detail}`,
	[linkReasons.sameEmailDomain]: (detail) => `an email address at ${detail} as well`,
	[linkReasons.sharedDirector]: (detail) => `${detail} is a director of both`,
	[linkReasons.linkedByHand]: () => 'linked by hand'
};

/** What a firm reached only through another linked firm says in place of a reason of its own. */
export const linkedThroughAnother = 'linked through another of these companies';

/** The reason as the card and a Claude read it: "the same email address, office@firm.co.uk". */
export function describeLinkSignal({ reason, detail }: LinkSignal): string {
	return reasonWriters[reason](detail);
}
