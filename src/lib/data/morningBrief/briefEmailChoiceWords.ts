/** The words of the choice to get the brief by email, the same on the page and in the connector. */
export const briefEmailChoiceWords = {
	choose: 'Email me this each morning',
	stop: 'Stop the morning email',
	chosen: 'This brief is emailed to you each morning from 7am, UK time.',
	notChosen: 'This brief is not emailed to you.',
	refusal: 'isChosen must be true or false.',
	notADirector: "Only a sitting director of the organisation's board can have its morning brief emailed."
} as const;

const formAnswers = { yes: 'true', no: 'false' } as const;

/** The choice as either door sends it, true or false, or the words "true" or "false" from the page's form; null for anything else. */
export function validateBriefEmailChoice(answer: unknown): boolean | null {
	if (typeof answer === 'boolean') return answer;
	if (answer === formAnswers.yes) return true;
	if (answer === formAnswers.no) return false;
	return null;
}

export function briefEmailChoiceSentence(isChosen: boolean, organisationName: string): string {
	if (isChosen) return `${organisationName}'s morning brief will be emailed to you each morning from 7am, UK time.`;
	return `${organisationName}'s morning brief will no longer be emailed to you.`;
}
