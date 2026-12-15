import { toPence } from '$lib/data/books/money';
import { ledgerTables } from './booksLedgerDatabase.fixture';
import { journalDebitPence, postStepJournal, rowsOf } from './booksStepJournal.fixture';

type Row = Record<string, unknown>;

const costOf = (args: Row) => rowsOf('books_expenses').find((cost) => cost.id === args.target_expense_id);

function refuseUnlessPosts(journal: Row, amount: unknown): void {
	const postedPence = journalDebitPence(journal.id);
	const costPence = toPence(Number(amount));
	if (postedPence === costPence) return;
	throw { message: `Journal ${journal.id} posts another amount than the cost's ${amount}` };
}

function reclaimedPence(journalId: unknown, accountId: unknown): number {
	const lines = rowsOf('books_journal_lines').filter((line) => line.journal_id === journalId && line.account_id === accountId);
	return lines.reduce((total, line) => total + toPence(Number(line.debit)), 0);
}

function owedPence(journalId: unknown, accountId: unknown): number {
	const lines = rowsOf('books_journal_lines').filter((line) => line.journal_id === journalId && line.account_id === accountId);
	return lines.reduce((total, line) => total + toPence(Number(line.credit)), 0);
}

const isReverseChargeVat = (vat: Row) => String(vat.vat_rate).startsWith('reverse_');

/** 0441's VAT kept beside the journal, refused unless the journal reclaims, and under the reverse charge owes, exactly that VAT. */
function costVatKept(journal: Row): Row {
	const given = (journal.cost_vat ?? {}) as Row;
	const vat = { vat_rate: given.vat_rate ?? 'none', vat_percent: given.vat_percent ?? 0, vat_amount: given.vat_amount ?? 0 };
	const vatPence = toPence(Number(vat.vat_amount));
	const isReclaimedAsKept = reclaimedPence(journal.id, given.reclaimed_on_account_id) === vatPence;
	const isOwedAsKept = owedPence(journal.id, given.owed_on_account_id) === (isReverseChargeVat(vat) ? vatPence : 0);
	if (!isReclaimedAsKept || !isOwedAsKept) throw { message: `Journal ${journal.id} reclaims or owes another VAT than the cost's ${vat.vat_amount}` };
	return vat;
}

/** The debits a cost's journal posts: the cost, and its VAT as well under the reverse charge. */
function debitsOfCost(args: Row): number {
	const vat = ((args.recorded_journal as Row).cost_vat ?? {}) as Row;
	if (!isReverseChargeVat(vat)) return Number(args.amount);
	return (toPence(Number(args.amount)) + toPence(Number(vat.vat_amount))) / 100;
}

/** 0198's recording step, as 0441 left it: the cost's journal with its lines, and the cost kept with it and its VAT. */
export function recordCostStep(args: Row): boolean {
	const journal = args.recorded_journal as Row;
	postStepJournal(args.target_organisation_id, journal);
	refuseUnlessPosts(journal, debitsOfCost(args));
	const { expense_date, supplier, description, amount, expense_account_id, cost_centre_id, paid_on } = args;
	const cost = { expense_date, supplier, description, amount, expense_account_id, cost_centre_id, paid_on, ...costVatKept(journal) };
	const kept = { id: args.new_expense_id, organisation_id: args.target_organisation_id, ...cost, recorded_journal_id: journal.id, payment_journal_id: null };
	ledgerTables.books_expenses = [...rowsOf('books_expenses'), kept];
	return true;
}

/** 0228's step: an open loan account of these books pays the cost, kept as 0198 keeps it, with who paid it. */
export function recordLoanPaidCostStep(args: Row): boolean {
	const loan = rowsOf('books_loan_accounts').find((held) => held.id === args.paying_loan_account_id);
	const isOpenHere = loan !== undefined && loan.organisation_id === args.target_organisation_id && loan.is_closed !== true;
	if (!isOpenHere) throw { message: `Loan account ${args.paying_loan_account_id} is closed or not in these books` };
	recordCostStep(args);
	const kept = rowsOf('books_expenses').find((cost) => cost.id === args.new_expense_id) as Row;
	kept.paid_by_loan_account_id = args.paying_loan_account_id;
	return true;
}

/** 0198's payment step: a cost still unpaid under its lock is paid with its journal; one gone or paid already is not. */
export function payCostStep(args: Row): boolean {
	const cost = costOf(args);
	if (cost === undefined || (cost.paid_on ?? null) !== null) return false;
	const journal = args.payment_journal as Row;
	postStepJournal(args.target_organisation_id, journal);
	refuseUnlessPosts(journal, cost.amount);
	Object.assign(cost, { paid_on: args.payment_paid_on, payment_journal_id: journal.id });
	return true;
}

/** 0198's set step: every journal with its lines, in the order given. */
export function postJournalSetStep(args: Row): boolean {
	for (const journal of args.journals as Row[]) postStepJournal(args.target_organisation_id, journal);
	return true;
}
