import { CentreFigures } from './centreFigures';
import { codesAcross } from './codeSums';
import { costCentreSummariesOf } from './costCentreSummary';
import type { FinancialsExport } from './financialsExport';
import { byName, lineHeadingsOf, uniqueIgnoringCase, type LineHeading } from './lineHeadings';
import { lineFiguresOf, type LineFigures } from './lineFigures';
import { nettedCentreFigures } from './nettedFigures';
import { packagedScopeOf } from './packagedScope';
import { packageLineOf } from './packageLines';
import { totalWithPackages } from './packageTotals';
import { packagesOf, type PackageRow } from './reconciliationPackages';
import { committedByCode } from './workOrderCommitments';

/** One line of the financials table: a cost centre, a code the master does not know, a roll-up or a package. */
export interface FinancialsLine extends LineHeading {
	isPackage: boolean;
	figures: LineFigures;
	isInPlay: boolean;
	isLocked: boolean;
	dashedColumns: string[];
}

/** The table read one way: its lines, in the portal's default order, and its total. */
export interface FinancialsTable {
	lines: FinancialsLine[];
	total: LineFigures;
}

/** The project's financials: the table with packaged scope netted off and with it gross, the packages, and labour still to approve. */
export interface Financials {
	netted: FinancialsTable;
	gross: FinancialsTable;
	packages: PackageRow[];
	pendingLabour: number;
}

/** The Financials tab as the portal showed it, worked out from the kept rows. */
export function financialsOf(kept: FinancialsExport): Financials {
	const summaries = costCentreSummariesOf(kept);
	const committed = committedByCode(kept);
	const codes = uniqueIgnoringCase(codesAcross([committed]).concat(summaries.map((summary) => summary.code)));
	const headings = lineHeadingsOf(kept, codes);
	const gross = new CentreFigures(summaries, committed);
	const netted = nettedCentreFigures(summaries, committed, packagedScopeOf(kept));
	const packages = packagesOf(kept);
	return {
		netted: {
			lines: [...centreLinesOf(headings, netted), ...packages.map(packageLineOf)],
			total: totalWithPackages(lineFiguresOf(netted, codes), packages)
		},
		gross: { lines: centreLinesOf(headings, gross), total: lineFiguresOf(gross, codes) },
		packages,
		pendingLabour: summaries.reduce((total, summary) => total + summary.pendingLabour, 0)
	};
}

function centreLinesOf(headings: LineHeading[], figures: CentreFigures): FinancialsLine[] {
	return headings.map((heading) => lineWithFigures(heading, lineFiguresOf(figures, heading.codes))).sort((first, second) => byName(first.name, second.name));
}

function lineWithFigures(heading: LineHeading, lineFigures: LineFigures): FinancialsLine {
	return {
		...heading,
		isPackage: false,
		figures: lineFigures,
		isInPlay: heading.isGroup || lineFigures.hasAnyValue,
		isLocked: lineFigures.isAllFinalised,
		dashedColumns: []
	};
}
