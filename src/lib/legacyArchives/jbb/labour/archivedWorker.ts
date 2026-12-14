import { twoPlacesOf } from './labourMoney';

const keptTrue = 'true';
const standardDayHours = 8;

/** One worker as the portal's Workers table kept them, with the company they came through. */
export type ArchivedWorker = {
	workerId: string;
	name: string;
	portalEmail: string;
	companyName: string;
	isSoleTrader: boolean;
	hourlyRate: string;
	dayRate: string;
	isActive: boolean;
	isRetired: boolean;
};

/** A worker from its archived row; the reader names the company by its subcontractor id. */
export function archivedWorkerOf(fields: Record<string, string>, companyNames: Map<string, string>): ArchivedWorker {
	const hourlyRate = fields.HourlyRate ?? '';
	return {
		workerId: fields.WorkerId ?? '',
		name: fields.Name ?? '',
		portalEmail: fields.ContactEmail ?? '',
		companyName: companyNames.get(fields.SubcontractorId ?? '') ?? '',
		isSoleTrader: (fields.SubcontractorId ?? '') === '' && fields.IsSoleTrader === keptTrue,
		hourlyRate: twoPlacesOf(hourlyRate),
		dayRate: dayRateOf(hourlyRate),
		isActive: fields.IsActive === keptTrue,
		isRetired: (fields.RetiredAt ?? '') !== ''
	};
}

function dayRateOf(hourlyRate: string): string {
	if (hourlyRate.trim() === '') return '—';
	return twoPlacesOf(String(Number(hourlyRate) * standardDayHours));
}

/** The portal email column: the address, or "— not linked —" where the worker has none. */
export function portalEmailOf(worker: ArchivedWorker): string {
	if (worker.portalEmail === '') return '— not linked —';
	return worker.portalEmail;
}

/** The subcontractor column: the company's name, or "—" where there is none and they are not a sole trader. */
export function companyOf(worker: ArchivedWorker): string {
	if (worker.companyName === '') return '—';
	return worker.companyName;
}

/** Whether the worker was active, as the registry wrote it. */
export function workerStatusOf(worker: ArchivedWorker): string {
	if (worker.isActive) return 'Active';
	return 'Inactive';
}

/** Workers A–Z by name, as the registry listed them. */
export function workersByName(workers: ArchivedWorker[]): ArchivedWorker[] {
	return [...workers].sort((first, second) => first.name.localeCompare(second.name));
}
