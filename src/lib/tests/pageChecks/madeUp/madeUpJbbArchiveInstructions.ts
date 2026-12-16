import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import { requestTables } from './madeUpJbbArchiveRequests';
import { approvedVariationId, variationTables } from './madeUpJbbArchiveVariations';
import type { MadeUpData } from '../standIn/madeUpData';

const keptDate = (day: string) => `${day}T09:00:00.0000000+00:00`;

const madeUpArchitectInstruction = (instructionId: string, number: string, title: string, more: Record<string, string>) => ({
	ArchitectInstructionId: instructionId,
	ProjectId: alderRowId,
	Number: number,
	Reference: `AI-000${number}`,
	InstructionRef: '',
	Title: title,
	Notes: '',
	InstructedAt: '',
	ReceivedAt: keptDate('2026-10-02'),
	IssuedByEmail: '',
	Source: '0',
	FileName: '',
	BlobRef: '',
	...more
});

const madeUpSiteInstruction = (instructionId: string, number: string, title: string, more: Record<string, string>) => ({
	SiteInstructionId: instructionId,
	ProjectId: alderRowId,
	Number: number,
	Title: title,
	Instruction: '',
	Location: '',
	CreatedAt: keptDate('2026-10-06'),
	GivenBy: '',
	GivenOn: '',
	IsVerbal: 'false',
	ProgressUpdateId: '',
	...more
});

const instructionTables: MadeUpExport = {
	ArchitectInstructions: [
		madeUpArchitectInstruction('mu-ai-1', '1', 'Made-up lintel instruction', {
			InstructionRef: 'MU-AI-07',
			InstructedAt: keptDate('2026-10-08'),
			IssuedByEmail: 'architect@made-up.example',
			Source: '1',
			Notes: 'Made-up deeper section agreed on site.',
			FileName: 'made-up-ai-07.pdf',
			BlobRef: 'architect-instructions/mu-ai-1/made-up-ai-07.pdf'
		}),
		madeUpArchitectInstruction('mu-ai-2', '2', 'Made-up rainwater pipe instruction', {})
	],
	ArchitectInstructionVariations: [
		{
			ArchitectInstructionVariationId: 'mu-ai-link-1',
			ArchitectInstructionId: 'mu-ai-1',
			VariationOrderId: approvedVariationId,
			LinkedAt: keptDate('2026-10-09'),
			LinkedByEmail: 'robin@made-up.example'
		}
	],
	SiteInstructions: [
		madeUpSiteInstruction('mu-si-a', '1', 'Made-up move the skip', {
			Instruction: 'Made-up: move the skip to the front drive.',
			Location: 'Made-up front drive'
		}),
		madeUpSiteInstruction('mu-si-b', '2', 'Made-up raise the cill', {
			Instruction: 'Made-up: raise the kitchen cill by one course.',
			Location: 'Made-up kitchen',
			GivenBy: 'Made-up architect',
			GivenOn: keptDate('2026-10-07'),
			IsVerbal: 'true',
			ProgressUpdateId: 'mu-progress-1'
		})
	]
};

/** The archive's project keeping a made-up export with one project's instructions: two from the architect, one covering V1, and two given on site. */
export function jbbArchiveInstructionsHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...requestTables, ...variationTables, ...instructionTables });
}
