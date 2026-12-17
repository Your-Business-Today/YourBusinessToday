import type { BrowserFacts } from '$lib/data/books/hmrc/browserFacts';
import { readStored, writeStored } from './browserStorage';

const deviceIdKey = 'hmrc-device-id';
const minutesInAnHour = 60;
const doNotTrackOn = '1';

/** What this browser says about itself, read when the person presses for HMRC, with the device id it keeps for HMRC. */
export function readHmrcBrowserFacts(): BrowserFacts {
	const { screen } = window;
	return {
		deviceId: keptDeviceId(),
		userAgent: navigator.userAgent,
		timezone: utcOffsetOf(new Date()),
		screenWidth: screen.width,
		screenHeight: screen.height,
		scalingFactor: window.devicePixelRatio,
		colourDepth: screen.colorDepth,
		windowWidth: window.innerWidth,
		windowHeight: window.innerHeight,
		isDoNotTrackOn: navigator.doNotTrack === doNotTrackOn
	};
}

/** The browser's offset from UTC on the day, as HMRC writes it: UTC+01:00. */
export function utcOffsetOf(day: Date): string {
	const minutesAhead = -day.getTimezoneOffset();
	const sign = minutesAhead < 0 ? '-' : '+';
	const hours = String(Math.floor(Math.abs(minutesAhead) / minutesInAnHour)).padStart(2, '0');
	const minutes = String(Math.abs(minutesAhead) % minutesInAnHour).padStart(2, '0');
	return `UTC${sign}${hours}:${minutes}`;
}

function keptDeviceId(): string {
	const kept = readStored<string | null>('device', deviceIdKey, null);
	if (kept !== null) return kept;
	const made = crypto.randomUUID();
	writeStored('device', deviceIdKey, made);
	return made;
}
