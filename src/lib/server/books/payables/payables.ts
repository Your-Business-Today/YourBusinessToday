import type { SupabaseClient } from '@supabase/supabase-js';
import type { ApproverRole } from '$lib/data/books/approvers/recordApprovers';
import type { BillDecisionRecord } from '$lib/data/books/payables/billDecisions';
import { billStandingOf } from '$lib/data/books/payables/billStanding';
import { inDueOrder, isOverdueOn, type Payable } from '$lib/data/books/payables/payable';
import { ukClockAt } from '$lib/data/ukClock';
import { readChosenApprovers } from '$lib/server/books/approvers/chosenApprovers';
import { findExpenses, type Expense } from '$lib/server/books/expenses';
import { billOf, findBills } from '$lib/server/books/suppliers/bills';
import { billFingerprintOf } from './billFingerprint';
import { readLatestBillDecisions } from './billDecisionRecords';

const unpaidOnly = true;

/** What every bill on the list is read against: the role that approves bills, the bills kept, the decisions and today. */
type ListingContext = {
	role: ApproverRole;
	bills: Awaited<ReturnType<typeof findBills>>;
	decisions: Map<string, BillDecisionRecord>;
	today: string;
};

function payableOf(expense: Expense, context: ListingContext): Payable {
	const bill = billOf(context.bills, expense.id);
	const latest = context.decisions.get(expense.id) ?? null;
	const standing = billStandingOf({ role: context.role, latest, fingerprint: billFingerprintOf(expense, bill) });
	const { id, expenseDate, supplier, description, amount } = expense;
	return { expenseId: id, expenseDate, supplier, description, amount, ...bill, isOverdue: isOverdueOn(bill.dueOn, context.today), standing };
}

/** Every unpaid bill in the organisation's books, soonest due first, overdue ones marked, each with where it stands. */
export async function readPayables(supabase: SupabaseClient, organisationId: string): Promise<Payable[]> {
	const [expenses, chosen] = await Promise.all([findExpenses(supabase, organisationId, unpaidOnly), readChosenApprovers(supabase, organisationId)]);
	const expenseIds = expenses.map((expense) => expense.id);
	const [bills, decisions] = await Promise.all([
		findBills(supabase, organisationId, expenseIds),
		readLatestBillDecisions(supabase, organisationId, expenseIds)
	]);
	const context = { role: chosen.bill, bills, decisions, today: ukClockAt(new Date()).date };
	return inDueOrder(expenses.map((expense) => payableOf(expense, context)));
}
