import { escapeHtml } from '$lib/data/escapeHtml';
import type { CallReport } from '$lib/data/phoneLines/callReport';
import {
	callDetailLabel,
	callLengthInWords,
	callOutcomeInWords,
	callTimeInWords,
	filledCallDetails,
	safeRecordingLink,
	ukLocalNumber
} from '$lib/data/phoneLines/callReportWords';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { emailColours, emailFonts } from './emailLook';

const styles = {
	frame: `font-family:${emailFonts.text};max-width:640px;color:${emailColours.ink};`,
	heading: 'margin:0 0 4px;',
	byline: `margin:0 0 16px;color:${emailColours.inkSubtle};`,
	table: 'border-collapse:collapse;font-size:14px;',
	label: `padding:4px 12px 4px 0;color:${emailColours.inkSubtle};vertical-align:top;`,
	value: 'padding:4px 0;',
	section: 'margin:20px 0 6px;',
	summary: 'font-size:14px;white-space:pre-wrap;',
	link: `font-size:13px;color:${emailColours.action};`,
	transcript: `font-size:12px;color:${emailColours.inkMuted};white-space:pre-wrap;`
} as const;

function detailRow(label: string, value: string): string {
	return `<tr><td style="${styles.label}">${escapeHtml(label)}</td><td style="${styles.value}">${escapeHtml(value)}</td></tr>`;
}

function lineByline(line: PhoneLine, report: CallReport): string {
	const lineLabel = report.lineLabel || line.name;
	const answeredBy = report.agentName === '' ? '' : ` &middot; answered by ${escapeHtml(report.agentName)}`;
	return `<p style="${styles.byline}">${escapeHtml(`${lineLabel} (${ukLocalNumber(line.number)})`)}${answeredBy}</p>`;
}

function callRows(report: CallReport): string {
	const outcome = callOutcomeInWords(report.endedReason);
	const rows = [
		detailRow('Caller number', report.caller),
		detailRow('When', callTimeInWords(report.startedAt)),
		detailRow('Duration', callLengthInWords(report.durationSeconds)),
		outcome === '' ? '' : detailRow('Outcome', outcome),
		...filledCallDetails(report).map(([name, value]) => detailRow(callDetailLabel(name), value))
	];
	return `<table style="${styles.table}">${rows.join('')}</table>`;
}

function recordingParagraph(report: CallReport): string {
	const link = safeRecordingLink(report.recordingLink);
	if (link === '') return '';
	return `<p style="${styles.link}"><a href="${escapeHtml(link)}">Listen to the recording</a></p>`;
}

/** The email the line's team gets once the voice agent has taken a call: who rang, when, what they said and the transcript. */
export function callMessageEmailHtml(line: PhoneLine, report: CallReport): string {
	const summary = report.summary || 'No summary available.';
	const transcript = report.transcript || 'No transcript available.';
	return [
		`<div style="${styles.frame}">`,
		`<h2 style="${styles.heading}">New call message - ${escapeHtml(line.companyName)}</h2>`,
		lineByline(line, report),
		callRows(report),
		`<h3 style="${styles.section}">Summary</h3><p style="${styles.summary}">${escapeHtml(summary)}</p>`,
		recordingParagraph(report),
		`<h3 style="${styles.section}">Full transcript</h3><p style="${styles.transcript}">${escapeHtml(transcript)}</p>`,
		'</div>'
	].join('');
}
