import { companyDetails } from '$lib/data/companyDetails';
import { escapeHtml } from '$lib/data/escapeHtml';
import { scoreboardPath, weekInWords } from '$lib/data/salesScoreboard/scoreboardWeekWords';
import { scoreboardRowsOf, stalledMark, type ScoreboardRow } from '$lib/data/salesScoreboard/scoreboardRows';
import type { SalesScoreboard } from '$lib/data/salesScoreboard/salesScoreboard';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

const cellStyle = 'padding:6px 10px;border-bottom:1px solid #ddd;font-size:14px;text-align:left;';
const stalledStyle = 'color:#b42318;font-weight:600;';
const paragraphStyle = 'font-size:15px;line-height:1.6;';
const headings = ['Step', 'Last week', 'To date', 'Owner', ''];

function cells(values: string[], extraStyle: string): string {
	return values.map((value) => `<td style="${cellStyle}${extraStyle}">${escapeHtml(value)}</td>`).join('');
}

function rowOf(row: ScoreboardRow): string {
	const standing = row.isStalled ? stalledMark : '';
	const style = row.isStalled ? stalledStyle : '';
	return `<tr>${cells([row.label, row.week, row.toDate, row.owner, standing], style)}</tr>`;
}

function headRow(): string {
	return `<tr>${headings.map((heading) => `<th style="${cellStyle}">${heading}</th>`).join('')}</tr>`;
}

/** The scoreboard as one email to one director: the table, and the page that shows the same numbers. */
export function scoreboardEmailOf(scoreboard: SalesScoreboard, to: string): TransactionalEmail {
	const words = weekInWords(scoreboard.week);
	const rows = [headRow(), ...scoreboardRowsOf(scoreboard).map(rowOf)].join('');
	const intro = `<p style="${paragraphStyle}">The sales pipeline for ${escapeHtml(words)}, read from the site's own records. A stalled step moved nothing while firms waited at it: ask its owner.</p>`;
	const link = `<p style="${paragraphStyle}"><a href="${companyDetails.websiteUrl}${scoreboardPath}">Open the scoreboard</a></p>`;
	const html = `${intro}<table style="border-collapse:collapse;">${rows}</table>${link}`;
	return { to, subject: `Sales scoreboard, ${words}`, html };
}
