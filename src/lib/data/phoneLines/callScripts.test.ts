import { describe, expect, it } from 'vitest';
import { isPressToAnswer, ringTheTeamScript, screeningScript } from './callScripts';

describe('what the phone network is told to do', () => {
	it('rings every phone in the group at once for the ring time, then moves on', () => {
		const script = ringTheTeamScript({
			lineNumber: '+447700900141',
			numbers: ['+447700900150', '+447700900151'],
			ringSeconds: 20,
			afterRingingAddress: 'https://ybt.example/api/phone-lines/after-ringing',
			screeningAddress: 'https://ybt.example/api/phone-lines/screening?line=2041&x=1'
		});
		expect(script).toContain('timeout="20" answerOnBridge="true" action="https://ybt.example/api/phone-lines/after-ringing"');
		expect(script).toContain('<Number url="https://ybt.example/api/phone-lines/screening?line=2041&amp;x=1" method="POST">+447700900150</Number>');
		expect(script).toContain('+447700900151</Number></Dial>');
	});

	it("shows the line's own number on the team's phones, so they know which company the call is for", () => {
		const script = ringTheTeamScript({ lineNumber: '+447700900141', numbers: ['+447700900150'], ringSeconds: 20, afterRingingAddress: 'a', screeningAddress: 's' });
		expect(script).toContain('<Dial callerId="+447700900141" timeout="20"');
	});

	it('asks a team member to press to take the call, and hangs up their leg when nobody presses', () => {
		const script = screeningScript('Harbour Lane & Co', 'https://ybt.example/answered');
		expect(script).toContain('A call for Harbour Lane &amp; Co. Press 1 to take it.');
		expect(script).toMatch(/<\/Gather><Hangup\/><\/Response>$/);
	});

	it('takes the call only on the answering key', () => {
		expect(isPressToAnswer('1')).toBe(true);
		expect(isPressToAnswer('')).toBe(false);
		expect(isPressToAnswer('2')).toBe(false);
	});
});
