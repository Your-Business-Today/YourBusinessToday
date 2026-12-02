import { describe, expect, it } from 'vitest';
import { bookingRefusals, validatePreOnboardingAnswers } from './validatePreOnboardingAnswers';

const freeTime = '2026-12-08T10:00:00.000Z';
const booking = { meetingAt: freeTime, meetingPlace: 'video_call' };

describe('validatePreOnboardingAnswers', () => {
	it('keeps typed answers and leaves out the ones skipped', () => {
		const kept = validatePreOnboardingAnswers({ ...booking, officeCount: '4', fieldCount: '', jobsPerMonth: '10 to 50', fixFirst: ' Invoices go late ' }, [freeTime]);
		expect(kept).toEqual({ answers: { officeCount: 4, jobsPerMonth: '10 to 50', fixFirst: 'Invoices go late' }, meetingAt: freeTime, meetingPlace: 'video_call' });
	});

	it('refuses a number that is not whole, naming the field', () => {
		expect(validatePreOnboardingAnswers({ ...booking, daysToInvoice: '2.5' }, [freeTime])).toBe('Days: a whole number, or leave it blank.');
	});

	it('refuses a number over its most rather than cutting it down', () => {
		expect(validatePreOnboardingAnswers({ ...booking, quotingHours: '200' }, [freeTime])).toBe('Quoting and estimating: at most 168.');
	});

	it('refuses a choice the page did not offer', () => {
		expect(validatePreOnboardingAnswers({ ...booking, isHiring: 'Maybe' }, [freeTime])).toContain('choose one of the answers listed');
	});

	it('refuses words over their limit rather than cutting them', () => {
		expect(validatePreOnboardingAnswers({ ...booking, fixFirst: 'x'.repeat(501) }, [freeTime])).toBe('In a sentence: at most 500 characters.');
	});

	it('asks for a meeting time, and refuses one no longer free', () => {
		expect(validatePreOnboardingAnswers({ meetingPlace: 'video_call' }, [freeTime])).toBe(bookingRefusals.noTime);
		expect(validatePreOnboardingAnswers(booking, [])).toBe(bookingRefusals.timeGone);
	});

	it('asks how they would like to meet', () => {
		expect(validatePreOnboardingAnswers({ meetingAt: freeTime }, [freeTime])).toBe(bookingRefusals.noPlace);
	});
});
