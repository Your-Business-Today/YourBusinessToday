import { describe, expect, it } from 'vitest';
import { endOfCallMessage, parseCallReport } from '$lib/data/phoneLines/callReport';
import { endOfCallReportFor, jewelLines } from '$lib/data/phoneLines/jewelLines.fixture';
import { callMessageEmailHtml } from './callMessageEmail';

const passiveFireLine = jewelLines[2];

function htmlFor(changes: Record<string, unknown>, details: Record<string, unknown> = {}, endedReason?: string): string {
	const webhook = endOfCallReportFor(passiveFireLine, details, endedReason);
	Object.assign(webhook.message, changes);
	return callMessageEmailHtml(passiveFireLine, parseCallReport(endOfCallMessage(webhook) ?? {}));
}

describe('the call email the line’s team reads', () => {
	it('shows the line, caller, time, length, outcome, summary, recording and transcript', () => {
		const html = htmlFor({}, { caller_name: 'Craig' });
		expect(html).toContain('New call message - Jewel Passive Fire Protection');
		expect(html).toContain('Jewel Passive Fire 1013 (07782 240395) &middot; answered by Ellie');
		expect(html).toContain('+447700900999');
		expect(html).toContain('25/11/2026, 14:43');
		expect(html).toContain('2m 11s');
		expect(html).toContain('Ellie closed the call after taking the message');
		expect(html).toContain('Caller name (as heard)');
		expect(html).toContain('Asked for a call back about &lt;the&gt; &quot;invoice&quot;.');
		expect(html).toContain('<a href="https://storage.vapi.ai/recording.wav">Listen to the recording</a>');
		expect(html).toContain('User: Hi, it is Craig.');
	});

	it('hides call details the agent left blank and spells the rest out as words', () => {
		const html = htmlFor({}, { asked_for: 'Nigel Reilly', company_name: '', site: null });
		expect(html).toContain('Asked for');
		expect(html).not.toContain('Company name');
		expect(html).not.toContain('Site');
	});

	it('shows only an https recording link', () => {
		expect(htmlFor({ recordingUrl: 'javascript:alert(1)' })).not.toContain('Listen to the recording');
		expect(htmlFor({ recordingUrl: 'http://storage.vapi.ai/a.wav' })).not.toContain('Listen to the recording');
	});

	it('tells the team to call back when Ellie only tried to put the caller through', () => {
		expect(htmlFor({}, {}, 'assistant-forwarded-call')).toContain('if nobody has spoken to them, call them back');
	});

	it('says so when the agent gave no summary or transcript', () => {
		const html = htmlFor({ analysis: {}, transcript: '' });
		expect(html).toContain('No summary available.');
		expect(html).toContain('No transcript available.');
	});
});
