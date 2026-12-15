/** What the portal says around a client's own brain. */
export function portalBrainWords(organisationName: string) {
	return {
		title: 'Your business brain',
		introduction: `What Your Business Today has written down about ${organisationName}, a page for each subject, with where each came from.`,
		sendExport: 'Send us an export to add to it',
		nothingYet: `Nothing has been written down about ${organisationName} yet.`
	};
}
