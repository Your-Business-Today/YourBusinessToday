import { unworkedProjectStatuses } from '$lib/data/projectStatus';

/** The statuses no AI builds for, written as the list a query's `not in` filter takes: (on_hold,closed). */
export const unworkedProjectStatusList = `(${unworkedProjectStatuses.join(',')})`;
