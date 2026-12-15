import { isHeldUntilFirstTerms, sourceKind, sourceKindWhenUnnamed, type SourceKind } from '$lib/data/sourceKind';
import { trimmedText } from '$lib/data/trimmedText';
import { validateSourceKind } from '$lib/server/businessBrain/validateSourceKind';
import { readFiledSourceKind } from './readFiledSourceKind';

/** A filing's input, or one page of its list, as far as it says where its words came from. */
type SourceNaming = Record<string, unknown>;

const namingFields = ['sourceId', 'sourceTitle', 'sourceKind'] as const;

export const whatALeadCanHaveKept =
	`What is public or was told to you can be kept now: file it with sourceKind ${sourceKind.public} or ${sourceKind.told}.`;

/**
 * Whether a filing brings in anything of the organisation's own systems: it names a source of that kind, new or
 * filed before, beside the filing or on any page of its list, or it names no source at all.
 */
export async function filesOwnSystemsMaterial(organisationId: string, input: SourceNaming): Promise<boolean> {
	const namings = [input, ...pagesListed(input.pages)].filter(namesItsSource);
	if (namings.length === 0) return true;
	const kinds = await Promise.all(namings.map((naming) => kindNamed(organisationId, naming)));
	return kinds.some(isHeldUntilFirstTerms);
}

function pagesListed(pages: unknown): SourceNaming[] {
	if (!Array.isArray(pages)) return [];
	return pages.filter((page): page is SourceNaming => typeof page === 'object' && page !== null);
}

function namesItsSource(naming: SourceNaming): boolean {
	return namingFields.some((fieldName) => trimmedText(naming[fieldName]) !== '');
}

async function kindNamed(organisationId: string, naming: SourceNaming): Promise<SourceKind> {
	const earlierSourceId = trimmedText(naming.sourceId);
	if (earlierSourceId !== '') return readFiledSourceKind(organisationId, earlierSourceId);
	return validateSourceKind(naming.sourceKind) ?? sourceKindWhenUnnamed;
}
