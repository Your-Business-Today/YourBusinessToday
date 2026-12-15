import { wordsFor } from '../projects/archivedProjectWords';

const commentCodes: Record<string, string> = { '0': 'N/A', '1': 'N', '2': 'N/C', '3': 'N/S', '4': 'R' };
const classLetters: Record<string, string> = { '0': 'A', '1': 'B', '2': 'C', '3': 'D', '4': 'E' };
const timeScaleCodes: Record<string, string> = { '0': 'I', '1': '1', '2': '3', '3': '7', '4': '1M', '5': 'O' };
const repeatComment = '4';
const classPenalties: Record<string, number> = { '0': 0.25, '1': 0.15, '2': 0.05, '3': 0.01 };
const repeatPenalty = 0.05;
const pointsPerUnit = 10;

/** The inspection framework's sections, by the number the export keeps, in the officer's sheet's words. */
export const hsAuditSectionNames: Record<string, string> = {
	'1': 'Documentation',
	'2': 'Temporary Works',
	'3': 'Notices & Posters',
	'4': 'Specific Training',
	'5': 'General',
	'6': 'Environment',
	'7': 'Work Activities',
	'8': 'Working at Heights',
	'9': 'Traffic Management',
	'10': 'Fire & Emergency',
	'11': 'Offices and Welfare'
};

/** A finding's comment as its code: N/A, N, N/C, N/S or R; blank when none was given. */
export const commentCodeOf = (comment: string): string => keptCodeOf(commentCodes, comment);

/** A finding's class as its letter, A to E; blank when none was given. */
export const classLetterOf = (findingClass: string): string => keptCodeOf(classLetters, findingClass);

/** A finding's time-scale as its code: I, 1, 3, 7, 1M or O; blank when none was given. */
export const timeScaleCodeOf = (timeScale: string): string => keptCodeOf(timeScaleCodes, timeScale);

/** The points a finding takes off, as the sheet's Minus read it: its class's penalty, and a repeat's. */
export function pointsOffOf(findingClass: string, comment: string): number {
	const classPenalty = classPenalties[findingClass] ?? 0;
	const repeat = comment === repeatComment ? repeatPenalty : 0;
	return (classPenalty + repeat) * pointsPerUnit;
}

function keptCodeOf(codes: Record<string, string>, kept: string): string {
	if (kept.trim() === '') return '';
	return wordsFor(codes, kept);
}
