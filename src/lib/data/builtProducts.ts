export type BuiltProduct = {
	id: string;
	name: string;
	stage: string;
	forWhom: string;
	headline: string;
	summary: string;
	boundary: string;
	websiteAddress: string;
	websiteHost: string;
};

export const whatWeHaveBuiltPath = '/what-we-have-built';

export const whatWeHaveBuiltLabel = 'What we have built';

export const ProductStage = {
	inTrial: 'In trial'
} as const;

/**
 * Products Your Business Today has built and runs under its own name, each said only in words its own site uses.
 * A product joins when it is finished or plainly in trial, never while on hold; a portal built for a client joins only
 * with that company's written permission, and no client or building is named (James, 18 Dec 2026).
 */
export const builtProducts: BuiltProduct[] = [
	{
		id: 'entwined',
		name: 'Entwined',
		stage: ProductStage.inTrial,
		forWhom: 'For accountable persons, RMCs, RTMs and managing agents',
		headline: 'Building safety records for occupied higher-risk buildings.',
		summary:
			'The record you run your building from. Every check, certificate, report and resident request is tied to the building itself, and stays there when the agent, the contractor or the owner moves on.',
		boundary: 'Entwined keeps records. It does not give legal advice or make submissions to the Building Safety Regulator.',
		websiteAddress: 'https://entwined.pro',
		websiteHost: 'entwined.pro'
	}
];
