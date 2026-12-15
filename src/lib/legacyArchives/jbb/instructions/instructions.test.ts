import { describe, expect, it } from 'vitest';
import { archivedArchitectInstructionOf, documentHrefOf, instructionLinksOf, instructionsInRegisterOrder } from './architectInstructions';
import { archivedSiteInstructionOf, siteInstructionsInRegisterOrder } from './siteInstructions';
import { archivedVariationOf } from '../variations/archivedVariation';

const variation = archivedVariationOf({ VariationOrderQuoteId: 'v-1', ProjectId: 'p-1', Number: '4', VariationRef: 'V4', Status: '2', Title: 'Made-up kerb' });

describe("an Architect's Instruction", () => {
	it('shows the architect’s own reference with the portal’s beneath it', () => {
		const instruction = archivedArchitectInstructionOf({ Reference: 'AI-0001', InstructionRef: ' MU-7 ', ReceivedAt: '2026-10-01' }, []);
		expect(instruction.displayReference).toBe('MU-7');
		expect(instruction.isOwnReferenceShown).toBe(true);
		expect(instruction.instructedAt).toBe('2026-10-01');
		expect(instruction.sourceName).toBe('Uploaded');
	});

	it('shows the portal’s reference alone when the architect gave none', () => {
		const instruction = archivedArchitectInstructionOf({ Reference: 'AI-0002', Source: '1' }, []);
		expect(instruction.displayReference).toBe('AI-0002');
		expect(instruction.isOwnReferenceShown).toBe(false);
		expect(instruction.sourceName).toBe('From email');
	});

	it('links the variations it covers and ignores one the export lost', () => {
		const links = instructionLinksOf(
			[
				{ ArchitectInstructionId: 'ai-1', VariationOrderId: 'v-1', LinkedAt: '2026-10-02' },
				{ ArchitectInstructionId: 'ai-1', VariationOrderId: 'v-gone', LinkedAt: '2026-10-01' }
			],
			[variation]
		);
		expect(links.get('ai-1')).toEqual([{ variationId: 'v-1', displayNumber: variation.displayNumber, title: 'Made-up kerb', href: '/archive/jbb/projects/p-1/variations/v-1' }]);
	});

	it('lists newest instructed first and opens a kept document only', () => {
		const older = archivedArchitectInstructionOf({ ArchitectInstructionId: 'a', InstructedAt: '2026-10-01', BlobRef: 'kept.pdf' }, []);
		const newer = archivedArchitectInstructionOf({ ArchitectInstructionId: 'b', InstructedAt: '2026-10-05', BlobRef: 'lost.pdf' }, []);
		expect(instructionsInRegisterOrder([older, newer]).map(({ instructionId }) => instructionId)).toEqual(['b', 'a']);
		const fileIds = new Map([['kept.pdf', 'f-1']]);
		expect(documentHrefOf(older, fileIds)).toBe('/archive/jbb/files/f-1');
		expect(documentHrefOf(newer, fileIds)).toBeNull();
	});
});

describe('a site instruction', () => {
	it('reads one from the daily log that needs confirming in writing', () => {
		const instruction = archivedSiteInstructionOf({ Number: '12', CreatedAt: '2026-10-06', ProgressUpdateId: 'pu-1', IsVerbal: 'true' });
		expect(instruction.reference).toBe('SI-0012');
		expect(instruction.givenOn).toBe('2026-10-06');
		expect(instruction.isFromTheDailyLog).toBe(true);
		expect(instruction.needsWrittenConfirmation).toBe(true);
	});

	it('lists highest number first', () => {
		const ordered = siteInstructionsInRegisterOrder([archivedSiteInstructionOf({ Number: '1' }), archivedSiteInstructionOf({ Number: '3' })]);
		expect(ordered.map(({ number }) => number)).toEqual([3, 1]);
	});
});
