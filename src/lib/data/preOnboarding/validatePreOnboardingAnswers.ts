import { isMeetingPlace, type MeetingPlace } from './preOnboardingRules';
import { answerKinds, preOnboardingQuestions, type AnswerField } from './preOnboardingQuestions';

/** What the answers page keeps: each answer given by its field's key, typed; a skipped field is left out. */
export type PreOnboardingAnswers = Record<string, string | number>;

/** The answers and the meeting the prospect chose, checked and ready to keep. */
export type PreOnboardingBooking = { answers: PreOnboardingAnswers; meetingAt: string; meetingPlace: MeetingPlace };

const wholeNumber = /^\d+$/;
const noAnswer = '';
const fields = preOnboardingQuestions.flatMap((question) => question.fields);

export const bookingRefusals = {
	noTime: 'Choose a meeting time.',
	timeGone: 'That meeting time is no longer free. Choose another.',
	noPlace: 'Choose how you would like to meet.'
} as const;

type FieldReading = { value: string | number | null } | { refusal: string };

function readField(field: AnswerField, given: string): FieldReading {
	if (given === noAnswer) return { value: null };
	if (field.kind === answerKinds.text) return readWords(field.label, given, field.longest);
	if (field.kind === answerKinds.choice) return field.choices.includes(given) ? { value: given } : { refusal: `${field.label}: choose one of the answers listed.` };
	return readNumber(field.label, given, field.most);
}

function readWords(label: string, given: string, longest: number): FieldReading {
	if (given.length > longest) return { refusal: `${label}: at most ${longest} characters.` };
	return { value: given };
}

function readNumber(label: string, given: string, most: number): FieldReading {
	const isWhole = wholeNumber.test(given);
	if (!isWhole) return { refusal: `${label}: a whole number, or leave it blank.` };
	const value = Number(given);
	if (value > most) return { refusal: `${label}: at most ${most}.` };
	return { value };
}

/** Checks every answer against its field and the meeting against the times still free; refuses, never repairs. */
export function validatePreOnboardingAnswers(given: Record<string, string>, openSlots: string[]): PreOnboardingBooking | string {
	const answers: PreOnboardingAnswers = {};
	for (const field of fields) {
		const reading = readField(field, (given[field.key] ?? noAnswer).trim());
		if ('refusal' in reading) return reading.refusal;
		if (reading.value !== null) answers[field.key] = reading.value;
	}
	const meetingAt = given.meetingAt ?? noAnswer;
	if (meetingAt === noAnswer) return bookingRefusals.noTime;
	if (!openSlots.includes(meetingAt)) return bookingRefusals.timeGone;
	const meetingPlace = given.meetingPlace ?? noAnswer;
	if (!isMeetingPlace(meetingPlace)) return bookingRefusals.noPlace;
	return { answers, meetingAt, meetingPlace };
}
