import { needsRenewing, type ArchivedTrainingRecord } from './archivedTrainingRecord';
import { keepsEveryRow, type RegisterFilter } from './registerFilters';

const isStillHeld = (record: ArchivedTrainingRecord): boolean => record.endedOn === '';

/** The training register's chips as the portal had them, read on the day the export was built. */
export function trainingFiltersOn(asAtDay: string): RegisterFilter<ArchivedTrainingRecord>[] {
	return [
		{ key: 'renewing', label: 'Needs renewing', keeps: (record) => needsRenewing(record, asAtDay), isCounted: true },
		{ key: 'current', label: 'Current', keeps: isStillHeld, isCounted: false },
		{ key: 'left', label: 'Left', keeps: (record) => !isStillHeld(record), isCounted: false },
		{ key: 'all', label: 'Everything', keeps: keepsEveryRow, isCounted: false }
	];
}
