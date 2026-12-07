/** The questions shown, numbered in order, then how many more wait for the next run. */
export function numberedQuestionLines(shown: { question: string }[], questionCount: number): string[] {
	const lines = shown.map((question, index) => `   ${index + 1}. ${question.question}`);
	return [...lines, ...moreQuestions(questionCount - shown.length)];
}

function moreQuestions(moreCount: number): string[] {
	if (moreCount === 0) return [];
	return [`   And ${moreCount} more, which the next run lists once these are filed.`];
}
