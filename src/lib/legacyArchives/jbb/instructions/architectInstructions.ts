import { photoHrefOf } from '../progress/archivedProgressPhoto';
import { variationHrefOf } from '../variations/variationRegister';
import type { ArchivedVariation } from '../variations/archivedVariation';

const fromEmailSource = '1';

/** A variation an instruction covers, as the register's chip showed it. */
export type InstructionVariationLink = { variationId: string; displayNumber: string; title: string; href: string };

/** One Architect's Instruction as the portal's ArchitectInstructions table kept it, with the variations it covers. */
export type ArchivedArchitectInstruction = {
	instructionId: string;
	displayReference: string;
	reference: string;
	isOwnReferenceShown: boolean;
	title: string;
	notes: string;
	instructedAt: string;
	issuedBy: string;
	sourceName: string;
	fileName: string;
	blobRef: string;
	links: InstructionVariationLink[];
};

/** An instruction from its kept row: the architect's own number where they gave one, else the portal's. */
export function archivedArchitectInstructionOf(fields: Record<string, string>, links: InstructionVariationLink[]): ArchivedArchitectInstruction {
	const reference = fields.Reference ?? '';
	const architectsReference = (fields.InstructionRef ?? '').trim();
	const displayReference = architectsReference === '' ? reference : architectsReference;
	const instructedAt = (fields.InstructedAt ?? '').trim();
	return {
		instructionId: fields.ArchitectInstructionId ?? '',
		displayReference,
		reference,
		isOwnReferenceShown: displayReference.toLowerCase() !== reference.toLowerCase(),
		title: fields.Title ?? '',
		notes: (fields.Notes ?? '').trim(),
		instructedAt: instructedAt === '' ? (fields.ReceivedAt ?? '') : instructedAt,
		issuedBy: (fields.IssuedByEmail ?? '').trim(),
		sourceName: fields.Source === fromEmailSource ? 'From email' : 'Uploaded',
		fileName: (fields.FileName ?? '').trim(),
		blobRef: (fields.BlobRef ?? '').trim(),
		links
	};
}

/** Each instruction's variations, in the order they were linked, read from the kept join rows. */
export function instructionLinksOf(joinRows: Record<string, string>[], variations: ArchivedVariation[]): Map<string, InstructionVariationLink[]> {
	const byId = new Map(variations.map((variation) => [variation.variationId, variation]));
	const inLinkedOrder = [...joinRows].sort((first, second) => (first.LinkedAt ?? '').localeCompare(second.LinkedAt ?? ''));
	const links = new Map<string, InstructionVariationLink[]>();
	for (const { ArchitectInstructionId = '', VariationOrderId = '' } of inLinkedOrder) {
		const variation = byId.get(VariationOrderId);
		if (variation === undefined) continue;
		links.set(ArchitectInstructionId, [...(links.get(ArchitectInstructionId) ?? []), linkTo(variation)]);
	}
	return links;
}

/** The instructions newest instructed first, as the register listed them. */
export function instructionsInRegisterOrder(instructions: ArchivedArchitectInstruction[]): ArchivedArchitectInstruction[] {
	return [...instructions].sort((first, second) => second.instructedAt.localeCompare(first.instructedAt));
}

/** Where an instruction's kept document opens, if the archive holds it. */
export function documentHrefOf({ blobRef }: ArchivedArchitectInstruction, fileIds: Map<string, string>): string | null {
	return photoHrefOf(fileIds.get(blobRef) ?? null);
}

function linkTo(variation: ArchivedVariation): InstructionVariationLink {
	const { variationId, displayNumber, title } = variation;
	return { variationId, displayNumber, title, href: variationHrefOf(variation) };
}

/** An instruction as its register row shows it, with where its document opens. */
export type ArchitectInstructionRow = ArchivedArchitectInstruction & { documentHref: string | null };
