import type { AgedDebts, CustomerDebts } from '../agedDebts/agedDebts';
import { ageBandLabels, ageBands, type AgeBand } from '../agedDebts/ageBands';
import type { BooksStatement } from '../page/booksStatements';
import { StatementRowWeights, totalRow, type StatementRow } from '../page/statementRows';

/** What names an aged report: its key, title, caption and what its lines are, such as customers. */
export type AgedSheetNaming = Pick<BooksStatement, 'key' | 'title' | 'caption' | 'nameLabel'>;

/** The page a customer's or supplier's line opens, or none. */
export type PartyLinker = (partyId: string) => string | null;

const totalLabel = 'Total';
const bandAmounts = (bands: Record<AgeBand, number>, total: number) => [...ageBands.map((band) => bands[band]), total];

function partyRow(party: CustomerDebts, linkParty: PartyLinker): StatementRow {
	const { customerId, customerName, bands, total } = party;
	const href = linkParty(customerId);
	const figures = bandAmounts(bands, total).map((amount) => ({ amount, href: null }));
	return { key: customerId, label: customerName, href, weight: StatementRowWeights.line, figures };
}

/** An aged report as a statement: one line for each customer or supplier, a figure for each band and their total. */
export function agedStatementOf(naming: AgedSheetNaming, aged: AgedDebts, linkParty: PartyLinker): BooksStatement {
	const { customers, bands, total } = aged;
	const rows = [...customers.map((party) => partyRow(party, linkParty)), totalRow(totalLabel, bandAmounts(bands, total))];
	return { ...naming, figureLabels: [...ageBands.map((band) => ageBandLabels[band]), totalLabel], rows };
}
