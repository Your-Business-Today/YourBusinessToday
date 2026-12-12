import { employeeDeductions, payLimits, type PayFigureName } from './payRules';

/** One person's pay for a period, figure by figure, in pounds. */
export type PayFigures = Record<PayFigureName, number>;

/** One person's figures as filed. */
export type PayLine = PayFigures & { staffMemberId: string };

const inPence = (pounds: number) => Math.round(pounds * payLimits.penceInAPound);

/** The net the figures give: gross less the employee's deductions, to the penny. */
export function netOf(figures: PayFigures): number {
	const deducted = employeeDeductions.reduce((total, name) => total + inPence(figures[name]), 0);
	return (inPence(figures.gross) - deducted) / payLimits.penceInAPound;
}

/** Whether the net filed is gross less the employee's deductions, to the penny. */
export function isNetBalanced(figures: PayFigures): boolean {
	return inPence(netOf(figures)) === inPence(figures.net);
}

/** The total of one figure across every line. */
export function totalOf(lines: PayFigures[], name: PayFigureName): number {
	const pence = lines.reduce((total, line) => total + inPence(line[name]), 0);
	return pence / payLimits.penceInAPound;
}
