import { manualViewsForAudience, type ManualAudience } from './manualViews';

const keptTrue = 'true';
const keptNone = '';
const slugSeparator = ',';

/** The controls the office kept on a module: who owned and approved it, when it was reviewed, where it was published, what it linked to. */
export type ManualModuleControls = {
	ownerEmail: string;
	approverEmail: string;
	approvedAt: string;
	approvedByEmail: string;
	nextReviewAt: string;
	audience: ManualAudience;
	viewsLine: string;
	linkedFormSlugs: string[];
	linkedStandards: string;
	changeSummary: string;
	sourceSections: string;
};

/** A module's controls from its kept row. */
export function manualModuleControlsOf(fields: Record<string, string>): ManualModuleControls {
	const audience = audienceOf(fields);
	return {
		ownerEmail: fields.OwnerEmail ?? keptNone,
		approverEmail: fields.ApproverEmail ?? keptNone,
		approvedAt: fields.ApprovedAt ?? keptNone,
		approvedByEmail: fields.ApprovedByEmail ?? keptNone,
		nextReviewAt: fields.NextReviewAt ?? keptNone,
		audience,
		viewsLine: viewsLineOf(audience),
		linkedFormSlugs: linkedFormSlugsOf(fields.LinkedFormSlugs ?? keptNone),
		linkedStandards: fields.LinkedStandards ?? keptNone,
		changeSummary: fields.ChangeSummary ?? keptNone,
		sourceSections: fields.SourceSections ?? keptNone
	};
}

function linkedFormSlugsOf(kept: string): string[] {
	const slugs = kept.split(slugSeparator).map((slug) => slug.trim());
	return slugs.filter((slug) => slug !== keptNone);
}

function audienceOf(fields: Record<string, string>): ManualAudience {
	const isFor = (column: string) => (fields[column] ?? keptTrue).toLowerCase() === keptTrue;
	return {
		isForSiteManagers: isFor('IsForSiteManagers'),
		isForHealthAndSafetyOfficer: isFor('IsForHealthAndSafetyOfficer'),
		isForForemen: isFor('IsForForemen')
	};
}

function viewsLineOf(audience: ManualAudience): string {
	const labels = manualViewsForAudience(audience).map(({ shortLabel }) => shortLabel);
	return labels.length === 0 ? 'Office only' : labels.join(' · ');
}
