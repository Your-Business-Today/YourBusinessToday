import { approvedInWeekOf, decisionLinesOf, variationLinesOf } from './reportRegisters';
import { approvedSentenceOf } from './reportWording';
import { buildingControlLineOf, subcontractorLinesOf } from './reportSite';
import { instructionLinesOf } from './reportInstructions';
import { printedSectionsOf, type PrintedSection, type ReportRegisters } from './reportSections';
import { reportDaysOf, type WeekSources } from './reportWeek';
import type { ArchivedContractorsReport } from './archivedContractorsReport';

type Fields = Record<string, string>;

/** Every register of the project the report was composed from, as the export kept their rows. */
export type ProjectRegisters = WeekSources & {
	requests: Fields[];
	variations: Fields[];
	instructions: Fields[];
	buildingControlCases: Fields[];
	workOrders: Fields[];
	subcontractors: Fields[];
};

/** The registers' part of the report, worded for its week, as the portal composed it at the time it was read. */
export function reportRegistersOf(report: ArchivedContractorsReport, registers: ProjectRegisters): ReportRegisters {
	const { periodStart, periodEnd } = report;
	const approved = approvedInWeekOf(registers.variations, periodStart, periodEnd);
	const instructionSources = { instructions: registers.instructions, approved, requests: registers.requests };
	return {
		days: reportDaysOf(report, registers),
		instructions: instructionLinesOf(instructionSources, periodStart, periodEnd),
		decisions: decisionLinesOf(registers.requests, report.dateOfIssue),
		variations: variationLinesOf(registers.variations),
		approvedSentence: approvedSentenceOf(approved),
		buildingControlLine: buildingControlLineOf(registers.buildingControlCases, report.buildingControlContact),
		subcontractors: subcontractorLinesOf(report, registers.workOrders, registers.subcontractors)
	};
}

/** The report's nine sections as its preview printed them. */
export function composedReportOf(report: ArchivedContractorsReport, registers: ProjectRegisters): PrintedSection[] {
	return printedSectionsOf(report, reportRegistersOf(report, registers));
}
