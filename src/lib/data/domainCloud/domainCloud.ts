import type { SubdomainKind } from '$lib/data/businessBrainDomain';

/** One record, detail or group the business keeps, as a word of its cloud: what it is, where it sits, what it touches and what governs it. */
export type DomainCloudWord = {
	slug: string;
	title: string;
	summary: string;
	areaTitle: string;
	areaKind: SubdomainKind;
	touches: string[];
	ruleCount: number;
	eventTitles: string[];
};

/** A business's domain as a word cloud: every thing it keeps, and how many areas they sit in. */
export type DomainCloud = { words: DomainCloudWord[]; areaCount: number };
