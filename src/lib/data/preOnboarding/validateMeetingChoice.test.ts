import { describe, expect, it } from 'vitest';
import { bookingRefusals, validateMeetingChoice } from './validateMeetingChoice';

const freeTime = '2026-12-08T10:00:00.000Z';

describe('validateMeetingChoice', () => {
	it('lets a lead answer without booking a meeting', () => {
		expect(validateMeetingChoice({}, [freeTime])).toBeNull();
	});

	it('keeps a free time and a place', () => {
		expect(validateMeetingChoice({ meetingAt: freeTime, meetingPlace: 'video_call' }, [freeTime])).toEqual({ meetingAt: freeTime, meetingPlace: 'video_call' });
	});

	it('asks for a time when only a place was chosen, and refuses one no longer free', () => {
		expect(validateMeetingChoice({ meetingPlace: 'video_call' }, [freeTime])).toBe(bookingRefusals.noTime);
		expect(validateMeetingChoice({ meetingAt: freeTime, meetingPlace: 'video_call' }, [])).toBe(bookingRefusals.timeGone);
	});

	it('asks how they would like to meet', () => {
		expect(validateMeetingChoice({ meetingAt: freeTime }, [freeTime])).toBe(bookingRefusals.noPlace);
	});
});
