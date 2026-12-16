import { daysBetween } from '$lib/data/days';
import { keptDayOf } from '../labour/labourFigures';
import { keptDateOf } from '../requests/requestReadings';
import type { RegisterPill } from './registerPill';

const expiringSoonDays = 30;
const notChased = '—';

/** One ticket or certificate on the training register, as the portal kept it. */
export type ArchivedTrainingRecord = {
	recordId: string;
	personName: string;
	email: string;
	course: string;
	provider: string;
	certificateNumber: string;
	completedOn: string;
	expiresOn: string;
	certificateUploadId: string;
	lastChasedOn: string;
	chaseCount: number;
	endedOn: string;
};

/** A certificate from its archived row. */
export function archivedTrainingRecordOf(fields: Record<string, string>): ArchivedTrainingRecord {
	return {
		recordId: fields.TrainingRecordId ?? '',
		personName: fields.PersonName ?? '',
		email: fields.Email ?? '',
		course: fields.Course ?? '',
		provider: fields.Provider ?? '',
		certificateNumber: fields.CertificateNumber ?? '',
		completedOn: keptDayOf(fields.CompletedOn),
		expiresOn: keptDayOf(fields.ExpiresOn),
		certificateUploadId: fields.CertificateUploadId ?? '',
		lastChasedOn: keptDayOf(fields.LastChasedAt),
		chaseCount: Number(fields.ChaseCount ?? 0),
		endedOn: keptDayOf(fields.EndedOn)
	};
}

/** Where a certificate stood on the day the export was built, as the register's Standing pill read it. */
export function trainingStandingOf(record: ArchivedTrainingRecord, asAtDay: string): RegisterPill {
	if (record.endedOn !== '') return { label: 'Ended', tone: 'neutral' };
	if (record.expiresOn === '') return { label: 'No expiry', tone: 'neutral' };
	const daysLeft = daysBetween(asAtDay, record.expiresOn);
	if (daysLeft < 0) return { label: 'Expired', tone: 'negative' };
	if (daysLeft <= expiringSoonDays) return { label: 'Expiring soon', tone: 'warning' };
	return { label: 'Valid', tone: 'positive' };
}

/** Whether a certificate was expired or expiring soon on the day the export was built. */
export function needsRenewing(record: ArchivedTrainingRecord, asAtDay: string): boolean {
	if (record.endedOn !== '' || record.expiresOn === '') return false;
	return daysBetween(asAtDay, record.expiresOn) <= expiringSoonDays;
}

/** The Renewal asked column: how many times the holder was asked, and when last. */
export function chaseTextOf(record: ArchivedTrainingRecord): string {
	if (record.lastChasedOn === '') return notChased;
	return `${record.chaseCount}× · ${keptDateOf(record.lastChasedOn)}`;
}

/** The register's order: soonest expiry first, those with none last, then by name. */
export function byExpiry(one: ArchivedTrainingRecord, other: ArchivedTrainingRecord): number {
	const lastOfAll = '9999-12-31';
	const byDay = (one.expiresOn || lastOfAll).localeCompare(other.expiresOn || lastOfAll);
	if (byDay !== 0) return byDay;
	return one.personName.localeCompare(other.personName);
}
