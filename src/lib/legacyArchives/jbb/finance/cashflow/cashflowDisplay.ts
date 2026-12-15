import { listDayOf } from '../../contractorsReports/reportDates';
import type { KeptRow } from '../../financials/financialsExport';
import { profitMoneyOf } from '../profit/profitDisplay';
import type { RetentionRelease } from './retentionReleases';

const noFigure = '—';
const keptDay = /^(\d{4})-(\d{2})-(\d{2})/;
const percent = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 });
const conclusionKinds: Record<string, string> = { '0': 'Final certificate', '1': 'Settlement agreement', '2': 'Termination by agreement' };

/** A figure added back to the cashflow: a dash at nothing, else "+ £1,200.00". */
export function addBackOf(amount: number): string {
	if (amount === 0) return noFigure;
	return `+ ${profitMoneyOf(amount)}`;
}

/** A percentage as the portal wrote one: "5%", "2.5%". */
export function percentTextOf(amount: number): string {
	return `${percent.format(amount)}%`;
}

/** The first release's note: released, or forecast at practical completion. */
export function completionReleaseNoteOf(terms: KeptRow | null, release: RetentionRelease | undefined): string {
	if (terms === null || release === undefined) return 'No retention terms.';
	if (release.isConfirmed) return releasedNoteOf(release);
	return `${percentTextOf(Number(terms.CompletionReleasePercent ?? 0))} at practical completion${dueOf(release)} (forecast)`;
}

/** The final release's note: released, or forecast after the defects period. */
export function finalReleaseNoteOf(terms: KeptRow | null, release: RetentionRelease | undefined): string {
	if (terms === null || release === undefined) return 'No retention terms.';
	if (release.isConfirmed) return releasedNoteOf(release);
	return `Balance after ${terms.DefectsPeriodMonths ?? '0'} months${dueOf(release)} (forecast)`;
}

function releasedNoteOf(release: RetentionRelease): string {
	return `${profitMoneyOf(release.amount)} released ${listDayOf(release.confirmedOn)} — now part of the claim above`;
}

function dueOf(release: RetentionRelease): string {
	if (release.dueOn === '') return '';
	return ` · due ${listDayOf(release.dueOn)}`;
}

/** A kept day as the bill tables wrote it, "08 Sep 2026"; a dash where none was kept. */
export function tableDayOf(kept: string): string {
	const shown = listDayOf(kept);
	const isOneDigitDay = /^\d /.test(shown);
	return isOneDigitDay ? `0${shown}` : shown;
}

/** The notice's first sentence: which certificate is the final account, how and when. */
export function conclusionSentenceOf(projectFields: Record<string, string>): string {
	const kind = (conclusionKinds[projectFields.ConclusionKind ?? ''] ?? 'Final certificate').toLowerCase();
	return `Certificate ${projectFields.ConcludedAtCertificate ?? ''} is the final account: ${kind} of ${slashDayOf(projectFields.ConcludedOn ?? '')}.`;
}

/** Whether the client keeps the retention, as the notice said it. */
export function retentionSentenceOf(isRelinquished: boolean): string {
	if (isRelinquished) return 'The client keeps the retention.';
	return 'The retention is still to be released.';
}

function slashDayOf(kept: string): string {
	const match = keptDay.exec(kept);
	if (match === null) return noFigure;
	const [, year, month, day] = match;
	return `${day}/${month}/${year}`;
}
