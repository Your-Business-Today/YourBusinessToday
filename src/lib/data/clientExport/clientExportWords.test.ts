import { describe, expect, it } from 'vitest';
import { exportPrompt, exportPromptOpening } from './clientExportWords';

describe('the prompt a business runs in its own Claude', () => {
	it('opens the same for everyone and asks for one file', () => {
		expect(exportPrompt.startsWith(exportPromptOpening)).toBe(true);
		expect(exportPrompt).toContain('Give me the document as one file to download.');
	});

	it('asks for what a Before map is drawn from: who does each step, from what, to what, and where', () => {
		expect(exportPrompt).toContain('who does it, what they start from');
		expect(exportPrompt).toContain('the system or tool they do it in');
	});

	it('has every statement say whether it was read or told, and keeps secrets and personal data out', () => {
		expect(exportPrompt).toContain('the system you read it in, or "told by" and my name');
		expect(exportPrompt).toContain('Leave out passwords, bank details and anything personal');
	});

	it('needs no connector of ours', () => {
		expect(exportPrompt).not.toMatch(/connector/i);
	});
});
