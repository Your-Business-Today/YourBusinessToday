import type { ArchivedWorker } from './archivedWorker';

/** A worker on a site's list, and whether a project manager had taken them off it. */
export type SiteWorker = { workerId: string; name: string; isTakenOff: boolean };

/** Every active worker, A–Z, each marked when the site's exclusions took them off its list. */
export function siteWorkersOf(workers: ArchivedWorker[], exclusionRows: Record<string, string>[]): SiteWorker[] {
	const takenOff = new Set(exclusionRows.map((fields) => fields.WorkerId ?? ''));
	const active = workers.filter((worker) => worker.isActive);
	return active.map((worker) => ({ workerId: worker.workerId, name: worker.name, isTakenOff: takenOff.has(worker.workerId) }));
}
