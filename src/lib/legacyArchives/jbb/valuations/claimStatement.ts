import { statementLineOf, type StatementLine } from './statementLine';
import { keptDateOf } from '../requests/requestReadings';
import type { ArchivedClaim } from './archivedClaim';

/** The kept rows a claim's statement is read from. */
export type ClaimStatementRows = { claimLines: Record<string, string>[]; lineItems: Record<string, string>[] };

/**
 * The claim's statement lines: a locked claim's own frozen rows; a draft's working copy, every line of the project's bill
 * with the claim's entry against it where one was made.
 */
export function statementLinesOf(claim: ArchivedClaim, rows: ClaimStatementRows): StatementLine[] {
	const { claimId } = claim;
	const ownRows = rows.claimLines.filter((fields) => fields.ValuationClaimId === claimId);
	const { isDraft } = claim;
	if (!isDraft) return frozenLinesOf(ownRows);
	const entries = new Map(ownRows.map((fields) => [fields.ValuationLineItemId ?? '', fields]));
	const { projectId } = claim;
	const projectLines = rows.lineItems.filter((fields) => fields.ProjectId === projectId);
	return projectLines.map((fields) => statementLineOf(fields, entries.get(fields.ValuationLineItemId ?? '')));
}

function frozenLinesOf(ownRows: Record<string, string>[]): StatementLine[] {
	return ownRows.map((fields) => statementLineOf(fields, fields));
}

/** What the statement is called: the claim's name, marked as a working copy while it is a draft. */
export function statementLabelOf(claim: ArchivedClaim): string {
	return claim.isDraft ? `${claim.displayName} — working copy` : claim.displayName;
}

/** The line above the statement: when it was locked, or that it is still a working copy. */
export function statementBannerOf(claim: ArchivedClaim): string {
	if (claim.isDraft) return `Working copy — ${claim.displayName} is still a draft.`;
	return `Statement locked ${keptDateOf(claim.lockedAt)} — ${claim.displayName}. Read-only.`;
}

/** The claim picker's tabs, newest first, each opening that claim's statement. */
export function claimTabsOf(claims: ArchivedClaim[]) {
	return claims.map(({ claimId, displayName }) => ({ key: claimId, label: displayName, count: null, href: `?claim=${claimId}` }));
}
