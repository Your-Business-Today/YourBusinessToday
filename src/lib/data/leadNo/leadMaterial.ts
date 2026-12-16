/** What a lead holds with us, counted as lead_material_counts counts it (migration 0490). */
export type LeadMaterialCounts = Record<LeadMaterialKind, number>;

export type LeadMaterialKind = keyof typeof leadMaterialWords;

/** Each kind of material in the words the certificate of deletion uses, for one and for more. */
export const leadMaterialWords = {
	brainPages: ['page of its business brain', 'pages of its business brain'],
	brainSources: ['source its brain was built from', 'sources its brain was built from'],
	brainFiles: ['file it sent, such as an export', 'files it sent, its exports among them'],
	workflowMaps: ['version of its workflow maps', 'versions of its workflow maps'],
	domainVersions: ['version of its domain', 'versions of its domain'],
	connectors: ['connector it named', 'connectors it named'],
	documents: ['document kept for it', 'documents kept for it'],
	chatMessages: ['chat message', 'chat messages'],
	exports: ['export made of its data', 'exports made of its data'],
	members: ["person's access to its organisation", "people's access to its organisation"],
	preOnboardingAnswers: ['set of its pre-onboarding answers', 'sets of its pre-onboarding answers']
} as const;

const justOne = 1;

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
	return held.map((kind) => {
		const [one, more] = leadMaterialWords[kind];
		return `${counts[kind]} ${counts[kind] === justOne ? one : more}`;
	});
}
