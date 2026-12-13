/**
 * What the portal template's stamp kept apart (portals/portals.json in Your-Business-Today/portal-template, read
 * 13 Dec 2026), carried here so that making or comparing a customer portal depends on no template. Folders are as
 * the reference portal names them: api, web, contracts, worker and tests.
 */
export const portalStampLists = {
	excluded: [
		'api/Features/Domain/',
		'api/Data/Entities/Domain/',
		'api/Data/Migrations/',
		'api/Migrations/',
		'contracts/Domain/',
		'web/Pages/Domain/',
		'web/Features/Domain/',
		'web/wwwroot/branding/',
		'/bin/',
		'/obj/',
		'/node_modules/'
	],
	portalOwned: [
		'contracts/Models/Role.cs',
		'contracts/Models/SharePointRoles.cs',
		'api/Gates/',
		'web/Services/Gates/',
		'web/Services/Navigation/',
		'web/Models/RolePresentation',
		'web/Features/Privacy/',
		'web/tailwind.config.js',
		'web/wwwroot/manifest.webmanifest',
		'web/wwwroot/index.html',
		'api/Features/Documents/DocumentBranding.cs',
		'contracts/Models/RecordType.cs',
		'api/Features/MailboxIntake/Graph/TriageCategories.cs',
		'web/Features/RecordLinks/RecordPageLinks.cs',
		'web/Features/ControlCentre/RecordLinkVocabulary.cs',
		'web/Components/RoleHome.Domain.cs',
		'web/Components/RoleHome.Tiles.cs',
		'contracts/Ai/SkillDisciplines.cs'
	],
	carried: [
		'the solution file, global.json, .gitignore and .config/dotnet-tools.json',
		'.github/workflows/, .github/scripts/ and scripts/',
		'infra/: the Azure, Key Vault, SQL, alerts, custom domain, invite email and SharePoint setup scripts',
		'tools/scaffold/ and tools/audit/parity.py',
		'docs/Portal-From-Folders-Plan.md and docs/discovery/inference-rules.md',
		'the Custom record numbers, record documents, list sorting, filters and the domain directory under Domain/Custom/'
	]
};

/** The lists as lines of a prompt. */
export function portalStampListLines(): string {
	const { excluded, portalOwned, carried } = portalStampLists;
	return [
		`Never copied, the company's own domain, data and brand: ${excluded.join(', ')}.`,
		`Each portal's own, written fresh for the new company and never copied from another: ${portalOwned.join(', ')}.`,
		`Carried as they are, with the company's names and words put in: ${carried.join('; ')}.`
	].join('\n');
}
