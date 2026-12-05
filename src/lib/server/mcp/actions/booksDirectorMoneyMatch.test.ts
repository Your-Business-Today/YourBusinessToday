import './booksYourBusinessTodayStandingMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import { booksStanding } from './booksStanding.fixture';
import { ledgerTables } from './booksLedgerDatabase.fixture';
import { heldLine, holdBooksWithAStatement, lineIds, loanId, match } from './booksBankMatchWorld.fixture';
import { organisationId } from './booksBankLineDatabase.fixture';
import { salesId } from './booksInvoicePostingWorld.fixture';

function holdJamesAsADirector(): void {
	const loanAccount = { id: 'james-loan', organisation_id: organisationId, ledger_account_id: loanId, person_name: 'James Beadle', relationship: 'director', is_closed: false };
	ledgerTables.books_loan_accounts = [loanAccount];
}

describe('money a director pays in', () => {
	beforeEach(async () => {
		booksStanding.switchedOn = ['books'];
		await holdBooksWithAStatement();
		holdJamesAsADirector();
	});

	it('is refused as income, naming the loan account it goes to, and posts nothing', async () => {
		const answer = await match(lineIds.james, { account: { accountId: salesId, description: 'Sales' } });
		expect(answer).toContain('£500.00 from BEADLE EM & GJ came from James Beadle, a director, so it is never income');
		expect(answer).toContain('2300 Loan account: James');
		expect(heldLine(lineIds.james).matched_journal_id).toBeNull();
	});

	it('goes to their loan account as before', async () => {
		const answer = await match(lineIds.james, { account: { accountId: loanId, description: 'Loan from James' } });
		expect(answer).toContain('as money moving to or from 2300 Loan account: James');
	});
});
