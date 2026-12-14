import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedClaimOf, claimsNewestFirst, type ArchivedClaim } from '$lib/legacyArchives/jbb/valuations/archivedClaim';
import { archivedValuationInvoiceOf, invoicesNewestFirst } from '$lib/legacyArchives/jbb/valuations/archivedValuationInvoice';
import { statementLabelOf, statementLinesOf, type ClaimStatementRows } from '$lib/legacyArchives/jbb/valuations/claimStatement';
import { statementSectionsOf } from '$lib/legacyArchives/jbb/valuations/statementSections';
import { depositBalanceOf, summaryRowsOf } from '$lib/legacyArchives/jbb/valuations/valuationSummary';
import { readFieldsOf } from '../progress/progressTables';
import { readRowsOfProject } from '../projects/archivedProjectsReader';
import { ValuationTables } from './valuationTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** A project's valuation page: its claims, the asked claim's statement (else the newest) and its invoices; none for no such project. */
export async function readValuationOfProject(supabase: SupabaseClient, archive: LegacyArchive, projectId: string, askedClaim: string | null) {
	const ofProject = (tableName: string) => readRowsOfProject(supabase, archive, tableName, projectId);
	const [projectRows, claimRows, invoiceRows, lineItems, claimLines] = await Promise.all([
		ofProject(ValuationTables.projects),
		ofProject(ValuationTables.claims),
		ofProject(ValuationTables.invoices),
		ofProject(ValuationTables.lineItems),
		readFieldsOf(supabase, archive.id, ValuationTables.claimLines)
	]);
	const [projectFields] = projectRows;
	if (projectFields === undefined) return null;
	const claims = claimsNewestFirst(claimRows.map(archivedClaimOf));
	const claim = claims.find(({ claimId }) => claimId === askedClaim) ?? claims[0] ?? null;
	return {
		project: archivedProjectOf(projectFields),
		claims,
		statement: claim === null ? null : statementOf(claim, { claimLines, lineItems }),
		invoices: invoicesNewestFirst(invoiceRows.map(archivedValuationInvoiceOf))
	};
}

function statementOf(claim: ArchivedClaim, rows: ClaimStatementRows) {
	const lines = statementLinesOf(claim, rows);
	return {
		claim,
		label: statementLabelOf(claim),
		sections: statementSectionsOf(lines),
		summary: summaryRowsOf(claim),
		deposit: depositBalanceOf(claim, lines)
	};
}
