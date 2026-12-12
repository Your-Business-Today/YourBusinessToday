/** A statement line as the form reads it from what was pasted, in the shape import_bank_lines takes. */
export type PastedLine = { date: string; counterparty: string; reference?: string; amount: number; balanceAfter?: number };

const tab = '\t';
const comma = ',';
const rowBreak = /\r?\n/;
const writtenAmount = /^-?\d+(\.\d{1,2})?$/;
const fewestColumns = 4;
const firstRowNumber = 1;
const empty = '';

/** The columns of one pasted row: a spreadsheet's tabs when it has them, else commas, nothing trimmed or changed. */
function columnsOf(row: string): string[] {
	const separator = row.includes(tab) ? tab : comma;
	return row.split(separator);
}

/** The amounts given as written numbers, or why a row's amount or balance is not a number written to two places. */
function lineOf(columns: string[], rowNumber: number): PastedLine | string {
	const [date, counterparty, reference, amount, balanceAfter = empty] = columns;
	const isBalanceGiven = balanceAfter !== empty;
	if (!writtenAmount.test(amount)) return `Row ${rowNumber}: the amount "${amount}" is not a number such as 250 or -12.99.`;
	if (isBalanceGiven && !writtenAmount.test(balanceAfter)) return `Row ${rowNumber}: the balance "${balanceAfter}" is not a number such as 223.87.`;
	const referenceGiven = reference === empty ? {} : { reference };
	const balanceGiven = isBalanceGiven ? { balanceAfter: Number(balanceAfter) } : {};
	return { date, counterparty, ...referenceGiven, amount: Number(amount), ...balanceGiven };
}

/** One pasted row as a line, or why it cannot be read, by its row number. */
function rowOf(row: string, index: number): PastedLine | string {
	const columns = columnsOf(row);
	const rowNumber = index + firstRowNumber;
	if (columns.length < fewestColumns) return `Row ${rowNumber} has ${columns.length} columns; each row is date, counterparty, reference, amount and, if given, balance.`;
	return lineOf(columns, rowNumber);
}

/** The statement's lines as pasted, one per row, or the first reason a row cannot be read; the action checks every value it is given. */
export function readPastedStatement(pasted: string): PastedLine[] | string {
	const rows = pasted.split(rowBreak).filter((row) => row !== empty);
	const read = rows.map(rowOf);
	const refusal = read.find((line): line is string => typeof line === 'string');
	if (refusal !== undefined) return refusal;
	return read as PastedLine[];
}
