/** What a lead holds with us, counted as lead_material_counts counts it (migration 0490). */
export type LeadMaterialCounts = Record<LeadMaterialKind, number>;

export type LeadMaterialKind = keyof typeof leadMaterialWords;

/** Each kind of material in the words the certificate of deletion uses. */
export const leadMaterialWords = {
	brainPages: 'pages of its business brain',
	brainSources: 'sources its brain was built from',
	brainFiles: 'files it sent, its exports among them',
	workflowMaps: 'versions of its workflow maps',
	domainVersions: 'versions of its domain',
	connectors: 'connectors it named',
	documents: 'documents kept for it',
	chatMessages: 'chat messages',
	exports: 'exports made of its data',
	members: "people's access to its organisation",
	preOnboardingAnswers: 'sets of its pre-onboarding answers'
} as const;

const leadMaterialKinds = Object.keys(leadMaterialWords) as LeadMaterialKind[];

/** The counts a database answer gives, every kind there, a missing one as none. */
export function parseLeadMaterialCounts(answer: unknown): LeadMaterialCounts {
	const given = (answer ?? {}) as Record<string, unknown>;
	const counts = leadMaterialKinds.map((kind) => [kind, Number(given[kind] ?? 0)]);
	return Object.fromEntries(counts) as LeadMaterialCounts;
}

/** One line for each kind it held: "12 pages of its business brain". */
export function describeLeadMaterial(counts: LeadMaterialCounts): string[] {
	const held = leadMaterialKinds.filter((kind) => counts[kind] > 0);
	return held.map((kind) => `${counts[kind]} ${leadMaterialWords[kind]}`);
}
