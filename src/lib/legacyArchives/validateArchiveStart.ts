import { LegacyArchiveLimits } from './legacyArchiveLimits';
import { textWithin } from './manifestFieldChecks';

const { longestSourceSystem, longestExportReference } = LegacyArchiveLimits;

/** What names an export before its pieces are declared: the system it came from, its own reference and when it was built. */
export type ArchiveStartGiven = { sourceSystem: string; exportReference: string; exportBuiltAt: string };

const sourceSystemRefusal = `sourceSystem is the system the export came from, such as Jewel Bespoke Build portal: required, at most ${longestSourceSystem} characters`;
const exportReferenceRefusal = `exportReference is the export's own reference or name, as its README.md gives it: required, at most ${longestExportReference} characters`;
const builtAtRefusal = 'exportBuiltAt is when the export was built, as an ISO date and time such as 2026-12-03T14:05:00Z';

const isoDateTime = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

/** The export named, each value checked against its column, or the first that does not fit. */
export function validateArchiveStart(input: Record<string, unknown>): ArchiveStartGiven | string {
	const sourceSystem = textWithin(trimmed(input.sourceSystem), 1, longestSourceSystem);
	if (sourceSystem === null) return sourceSystemRefusal;
	const exportReference = textWithin(trimmed(input.exportReference), 1, longestExportReference);
	if (exportReference === null) return exportReferenceRefusal;
	const exportBuiltAt = trimmed(input.exportBuiltAt);
	const isDateTime = typeof exportBuiltAt === 'string' && isoDateTime.test(exportBuiltAt) && !Number.isNaN(Date.parse(exportBuiltAt));
	if (!isDateTime) return builtAtRefusal;
	return { sourceSystem, exportReference, exportBuiltAt };
}

function trimmed(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	return value.trim();
}
