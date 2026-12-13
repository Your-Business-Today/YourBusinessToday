import { counted } from '../requests/requestRegister';
import { progressHeadingOf, ReportWording, reportedOf } from './reportWording';
import type { ArchivedContractorsReport } from './archivedContractorsReport';
import type { ReportDay } from './reportWeek';

/** One printed section: its heading, its sentences, any headed groups of lines, then its own lines. */
export type PrintedSection = { title: string; paragraphs: string[]; groups: { heading: string; lines: string[] }[]; lines: string[] };

/** What the registers said for the week, already worded, beside the report's own entered fields. */
export type ReportRegisters = {
	days: ReportDay[];
	instructions: string[];
	decisions: string[];
	variations: string[];
	approvedSentence: string;
	buildingControlLine: string;
	subcontractors: string[];
};

const section = (title: string, paragraphs: string[], lines: string[] = [], groups: PrintedSection['groups'] = []): PrintedSection => ({
	title,
	paragraphs: paragraphs.filter((paragraph) => paragraph !== ''),
	groups,
	lines
});

/** The nine sections of the report as its preview set them out. */
export function printedSectionsOf(report: ArchivedContractorsReport, registers: ReportRegisters): PrintedSection[] {
	return [
		progressSectionOf(report, registers),
		lookAheadSectionOf(report),
		listed('3. Decisions / Instructions Needed', registers.decisions, ReportWording.decisionsOpening, ReportWording.noDecisions),
		variationsSectionOf(registers),
		section('5. Neighbours', [reportedOf(report.neighbours)]),
		section('6. Health & Safety', [reportedOf(report.healthAndSafety)]),
		section('7. Building Control', [registers.buildingControlLine, reportedOf(report.buildingControlLiaison)]),
		listed('8. Specialist Subcontractors', registers.subcontractors, '', ReportWording.noSubcontractors),
		photographsSectionOf(registers.days)
	];
}

function progressSectionOf(report: ArchivedContractorsReport, registers: ReportRegisters): PrintedSection {
	const days = registers.days.map((day) => ({ heading: day.heading, lines: day.entries.flat() }));
	const instructionLines = registers.instructions;
	const instructions = instructionLines.length === 0 ? [] : [{ heading: ReportWording.instructionsHeading, lines: instructionLines }];
	return section(progressHeadingOf(report.programmeReference), [ReportWording.progressOpening], [], [...days, ...instructions]);
}

function lookAheadSectionOf(report: ArchivedContractorsReport): PrintedSection {
	const open = report.lookAhead.filter((item) => !item.isDone).map((item) => item.text);
	return listed('2. Look Ahead — Next Two Weeks', open, '', ReportWording.noLookAhead);
}

function variationsSectionOf(registers: ReportRegisters): PrintedSection {
	const variations = registers.variations;
	const opening = variations.length === 0 ? ReportWording.noVariations : ReportWording.variationsOpening;
	return section('4. Variations', [opening, registers.approvedSentence], variations);
}

function photographsSectionOf(days: ReportDay[]): PrintedSection {
	const withPhotos = days.filter((day) => day.photoCount > 0);
	const groups = withPhotos.map((day) => ({ heading: `${day.heading} (${counted(day.photoCount, 'photograph')})`, lines: [] }));
	return section('9. Site Photographs', withPhotos.length === 0 ? [ReportWording.nothingToReport] : [], [], groups);
}

function listed(title: string, lines: string[], opening: string, whenNone: string): PrintedSection {
	if (lines.length === 0) return section(title, [whenNone]);
	return section(title, [opening], lines);
}
