import { isKeptTrue } from '../labour/labourFigures';

const referenceDigits = 4;
const referencePadding = '0';

/** One site instruction as the portal's SiteInstructions table kept it. */
export type ArchivedSiteInstruction = {
	instructionId: string;
	number: number;
	reference: string;
	title: string;
	instruction: string;
	location: string;
	createdAt: string;
	givenBy: string;
	givenOn: string;
	isFromTheDailyLog: boolean;
	needsWrittenConfirmation: boolean;
};

/** A site instruction from its kept row, referenced SI-0001 as the portal referenced it. */
export function archivedSiteInstructionOf(fields: Record<string, string>): ArchivedSiteInstruction {
	const number = Number(fields.Number ?? '');
	const createdAt = fields.CreatedAt ?? '';
	const givenOn = (fields.GivenOn ?? '').trim();
	return {
		instructionId: fields.SiteInstructionId ?? '',
		number,
		reference: `SI-${String(number).padStart(referenceDigits, referencePadding)}`,
		title: fields.Title ?? '',
		instruction: fields.Instruction ?? '',
		location: fields.Location ?? '',
		createdAt,
		givenBy: fields.GivenBy ?? '',
		givenOn: givenOn === '' ? createdAt : givenOn,
		isFromTheDailyLog: (fields.ProgressUpdateId ?? '').trim() !== '',
		needsWrittenConfirmation: isKeptTrue(fields.IsVerbal)
	};
}

/** The instructions highest number first, as the register listed them. */
export function siteInstructionsInRegisterOrder(instructions: ArchivedSiteInstruction[]): ArchivedSiteInstruction[] {
	return [...instructions].sort((first, second) => second.number - first.number);
}
