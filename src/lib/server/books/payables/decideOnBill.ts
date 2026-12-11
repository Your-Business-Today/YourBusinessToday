import type { SupabaseClient } from '@supabase/supabase-js';
import { billDecisionRefusals, type BillDecision } from '$lib/data/books/payables/billDecisions';
import { findExpense, type Expense } from '$lib/server/books/expenses';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { passApproverGate, type DecisionAsked } from '$lib/server/books/approvals/approverGate';
import { billOf, findBills } from '$lib/server/books/suppliers/bills';
import { billFingerprintOf } from './billFingerprint';
import { keepBillDecision } from './billDecisionRecords';

async function fingerprintNow(supabase: SupabaseClient, organisationId: string, expense: Expense): Promise<string> {
	const bills = await findBills(supabase, organisationId, [expense.id]);
	return billFingerprintOf(expense, billOf(bills, expense.id));
}

/** Approves an unpaid bill as it stands, or holds it with the reason, when the decider holds the role that approves bills. */
export async function decideOnBill(supabase: SupabaseClient, asked: DecisionAsked): Promise<Expense> {
	const { organisationId } = asked;
	const expense = await findExpense(supabase, organisationId, asked.recordId);
	const isUnpaid = expense.paidOn === null;
	refuseWhen(isUnpaid ? null : billDecisionRefusals.alreadyPaid);
	const decider = await passApproverGate(supabase, asked, 'bill');
	const fingerprint = await fingerprintNow(supabase, organisationId, expense);
	const decision = asked.decision as BillDecision;
	const kept = { organisationId, expenseId: expense.id, decision, reason: asked.reason.trim(), fingerprint };
	await keepBillDecision(supabase, { ...kept, role: decider.role, decidedBy: asked.accountId, decidedByName: decider.name });
	return expense;
}
