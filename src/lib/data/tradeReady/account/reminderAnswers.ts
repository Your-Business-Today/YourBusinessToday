/** The two answers a person can give to reminders, as the account page's buttons send them. */
export const reminderAnswers = { yes: 'yes', no: 'no' } as const;

/** Whether the answer sent was yes to reminders, or null when it is neither answer. */
export function validateReminderAnswer(answer: unknown): boolean | null {
	if (answer === reminderAnswers.yes) return true;
	if (answer === reminderAnswers.no) return false;
	return null;
}

export const reminderAnswerRefusal = 'hasAskedForReminders must be yes or no. Nothing was recorded.';
