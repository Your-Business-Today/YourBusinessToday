import { formOf, type FormColumn, type FormQuestion } from './formCatalogue';
import { answerTextOf, answersIn, tableRowsIn } from './formAnswerReadings';
import type { ArchivedFormFile } from './formFiles';

const sectionKind = 'Section';
const tableKind = 'Table';
const signatureNameSuffix = '_name';

/** A register question's rows, under the columns the form gave it. */
export type FormAnswerTable = { columns: FormColumn[]; rows: Record<string, string>[] };

/** One line of "What they sent": a section heading, or a question with what was answered and the files sent for it. */
export type FormAnswerLine = {
	key: string;
	label: string;
	isHeading: boolean;
	isWithheld: boolean;
	text: string;
	files: ArchivedFormFile[];
	hasFiles: boolean;
	table: FormAnswerTable | null;
	hasRows: boolean;
};

/** What a submission answered, question by question in the form's order, each section heading kept only over what it asked. */
export function answerLinesOf(formSlug: string, answersJson: string, files: ArchivedFormFile[]): FormAnswerLine[] {
	const answers = answersIn(answersJson);
	const questions = formOf(formSlug)?.questions ?? [];
	const lines = questions.map((question) => lineOf(question, answers, files));
	return lines.filter((line, place) => (line.isHeading ? hasAnswersUnder(lines, place) : isAnswered(line)));
}

/** The files sent that no question of the form asked for. */
export function otherFilesOf(formSlug: string, files: ArchivedFormFile[]): ArchivedFormFile[] {
	const keys = (formOf(formSlug)?.questions ?? []).map(({ key }) => key);
	return files.filter((file) => !keys.includes(file.questionKey));
}

function lineOf(question: FormQuestion, answers: Record<string, string>, files: ArchivedFormFile[]): FormAnswerLine {
	const answer = answerOf(question, answers);
	const filesSent = files.filter(({ questionKey }) => questionKey === question.key);
	const rows = question.kind === tableKind ? tableRowsIn(answer) : [];
	return {
		key: question.key,
		label: question.label,
		isHeading: question.kind === sectionKind,
		isWithheld: question.isWithheld === true && answer.trim() !== '',
		text: question.isWithheld === true ? '' : answerTextOf(question.kind, answer),
		files: filesSent,
		hasFiles: filesSent.length > 0,
		table: question.kind === tableKind ? { columns: question.columns ?? [], rows } : null,
		hasRows: rows.length > 0
	};
}

function answerOf(question: FormQuestion, answers: Record<string, string>): string {
	const isSignature = question.kind === 'Signature';
	return answers[isSignature ? question.key + signatureNameSuffix : question.key] ?? '';
}

function isAnswered(line: FormAnswerLine): boolean {
	return line.isWithheld || line.text !== '' || line.hasFiles || line.hasRows;
}

function hasAnswersUnder(lines: FormAnswerLine[], place: number): boolean {
	const after = lines.slice(place + 1);
	const nextHeading = after.findIndex(({ isHeading }) => isHeading);
	const section = nextHeading === -1 ? after : after.slice(0, nextHeading);
	return section.some(isAnswered);
}
