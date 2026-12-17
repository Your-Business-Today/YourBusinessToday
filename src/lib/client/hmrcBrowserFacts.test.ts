import { describe, expect, it } from 'vitest';
import { utcOffsetOf } from './hmrcBrowserFacts';

const dayWithOffset = (minutesBehindUtc: number) => ({ getTimezoneOffset: () => minutesBehindUtc }) as Date;

describe("the browser's offset from UTC as HMRC writes it", () => {
	it.each([
		[0, 'UTC+00:00'],
		[-60, 'UTC+01:00'],
		[330, 'UTC-05:30'],
		[-345, 'UTC+05:45']
	])('reads %i minutes behind UTC as %s', (minutesBehindUtc, written) => {
		expect(utcOffsetOf(dayWithOffset(minutesBehindUtc))).toBe(written);
	});
});
