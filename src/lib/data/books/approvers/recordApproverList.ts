import { payRunApprover, type ApproverRole, type ChoosableRecordKind, type RecordApprover } from './recordApprovers';

/** Every kind of record with who approves it and the people who hold that role: the chosen kinds, then the pay run. */
export function recordApproverListOf(
	chosen: Record<ChoosableRecordKind, ApproverRole>,
	people: Record<ApproverRole, string[]>
): RecordApprover[] {
	const choosable = (kind: ChoosableRecordKind): RecordApprover => ({ kind, role: chosen[kind], isFixed: false, people: people[chosen[kind]] });
	const payRun: RecordApprover = { kind: 'pay_run', role: payRunApprover, isFixed: true, people: people[payRunApprover] };
	return [choosable('invoice'), choosable('bill'), payRun];
}
