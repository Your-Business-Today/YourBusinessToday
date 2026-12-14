import { isWithin, weekdayNameOf } from './reportDates';
import { counted } from '../requests/requestRegister';
import type { ArchivedContractorsReport, AttendanceLine } from './archivedContractorsReport';

type Fields = Record<string, string>;

const releasedOrder = '1';
const completeOrder = '2';
const lapsedCase = '4';

/** Section 7's contact line: the live building control case's body and contact, else the report's own entered line. */
export function buildingControlLineOf(cases: Fields[], enteredContact: string): string {
	const live = cases.filter((fields) => fields.Status !== lapsedCase).sort((first, second) => (second.CreatedAt ?? '').localeCompare(first.CreatedAt ?? ''));
	const [newest] = live;
	if (newest === undefined) return `Building Control Contact: ${dashed(enteredContact)}`;
	return [newest.BodyName, newest.ContactName, newest.ContactEmail, newest.ContactPhone].map((part) => dashed(part ?? '')).join(' · ');
}

function dashed(value: string): string {
	return value.trim() === '' ? '—' : value;
}

/** Section 8's lines: each work order on site in the week that was given days, "Supplier · Scope · Monday, Tuesday". */
export function subcontractorLinesOf(report: ArchivedContractorsReport, orders: Fields[], subcontractors: Fields[]): string[] {
	const companies = new Map(subcontractors.map((fields) => [fields.SubcontractorId ?? '', fields.CompanyName ?? '']));
	const entered = new Map(report.attendance.map((line) => [line.workOrderId, line]));
	return orders
		.filter((fields) => isOnSite(fields, report))
		.sort((first, second) => Number(first.Number ?? '') - Number(second.Number ?? ''))
		.map((fields) => ({ fields, line: entered.get(fields.WorkOrderId ?? '') }))
		.filter(({ line }) => attendanceDaysOf(line) > 0)
		.map(({ fields, line }) => `${companies.get(fields.SubcontractorId ?? '') ?? ''} · ${scopeOf(fields, line)} · ${daysOf(line)}`);
}

function isOnSite(order: Fields, report: ArchivedContractorsReport): boolean {
	if (order.Status === releasedOrder) return true;
	return order.Status === completeOrder && isWithin(order.ScheduledCompletion ?? '', report.periodStart, report.periodEnd);
}

function attendanceDaysOf(line: AttendanceLine | undefined): number {
	if (line === undefined) return 0;
	const ticked = line.daysOnSite;
	return ticked.length > 0 ? ticked.length : (line.attendanceDays ?? 0);
}

function scopeOf(order: Fields, line: AttendanceLine | undefined): string {
	const title = (order.Title ?? '').trim() === '' ? (order.Scope ?? '') : (order.Title ?? '');
	const scope = (line?.scope ?? '').trim();
	return scope === '' ? title : scope;
}

function daysOf(line: AttendanceLine | undefined): string {
	const ticked = [...(line?.daysOnSite ?? [])].sort();
	const hasTickedDays = ticked.length > 0;
	const tickedDays = ticked.map(weekdayNameOf).join(', ');
	if (hasTickedDays) return tickedDays;
	return counted(attendanceDaysOf(line), 'day');
}
