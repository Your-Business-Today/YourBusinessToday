import { isStillEngaged, type ArchivedRightToWorkCheck } from './archivedRightToWorkCheck';
import { keepsEveryRow, type RegisterFilter } from './registerFilters';

/** The register's chips as the portal had them: the people still engaged, those who had left, everything. */
export const rightToWorkFilters: RegisterFilter<ArchivedRightToWorkCheck>[] = [
	{ key: 'current', label: 'Current', keeps: isStillEngaged, isCounted: true },
	{ key: 'left', label: 'Left', keeps: (check) => !isStillEngaged(check), isCounted: false },
	{ key: 'all', label: 'Everything', keeps: keepsEveryRow, isCounted: false }
];
