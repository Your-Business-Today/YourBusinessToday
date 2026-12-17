import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { approachSendingSourceName } from './approachSendingSource';
import { bankFeedsSourceName } from './bankFeedsSource';
import { billingSchedulesSourceName } from './billingSchedulesSource';
import { cashflowSnapshotsSourceName } from './cashflowSnapshotsSource';
import { deployWindowsSourceName } from './deployWindowsSource';
import { fillTerritoriesSourceName } from './fillTerritoriesSource';
import { morningBriefsSourceName } from './morningBriefsSource';
import { salesScoreboardSourceName } from './salesScoreboardSource';
import { validateWatchSourceName } from './watchSources';

vi.mock('$env/static/public', () => ({ PUBLIC_SUPABASE_URL: 'https://files.example/', PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'a-key' }));

type Cron = { path: string; schedule: string };

const crons = (JSON.parse(readFileSync('vercel.json', 'utf8')) as { crons: Cron[] }).crons;

const cronDoor = '/api/watch/';

const oneMinuteOrHour = /^\d+$/;

/** On Vercel's Hobby plan a cron runs once a day at most: its minute and its hour are each one number. */
function isDailyAtMost(schedule: string): boolean {
	const [minute, hour] = schedule.split(' ');
	return oneMinuteOrHour.test(minute) && oneMinuteOrHour.test(hour);
}

const filingsSourceName = 'filings';
const coveringSourceName = 'cash_screens';
const coveringKnockHours = [21, 22, 23, 0, 1, 2, 3, 4];
const hoursInADay = 24;
const firstSendingKnockHour = 8;
const sendingKnocksEachDay = 10;
const minutePastTheHour = 1;

/** One daily cron for each hour of the day in UTC, a minute past it: together, a knock every hour. */
function hourlyKnocks(): string[] {
	return Array.from({ length: hoursInADay }, (_, hour) => `${minutePastTheHour} ${hour} * * *`);
}

describe("Vercel's crons", () => {
	it('each knock on the cron door for a source the door knows', () => {
		for (const cron of crons) {
			expect(cron.path.startsWith(cronDoor)).toBe(true);
			expect(validateWatchSourceName(cron.path.slice(cronDoor.length))).not.toBeNull();
		}
	});

	it('each run once a day at most, as the Hobby plan allows', () => {
		const tooOften = crons.filter((cron) => !isDailyAtMost(cron.schedule));
		expect(tooOften).toEqual([]);
	});

	it('knock the billing run at five past six, seven and eight UTC, so one lands between 07:00 and 08:00 UK time all year', () => {
		const billingKnocks = crons.filter((cron) => cron.path === `${cronDoor}${billingSchedulesSourceName}`).map((cron) => cron.schedule);
		expect(billingKnocks).toEqual(['5 6 * * *', '5 7 * * *', '5 8 * * *']);
	});

	it('knock the bank feeds twice before five UTC, so Starling statements are in the books before 07:00 UK time all year', () => {
		const feedKnocks = crons.filter((cron) => cron.path === `${cronDoor}${bankFeedsSourceName}`).map((cron) => cron.schedule);
		expect(feedKnocks).toEqual(['35 3 * * *', '35 4 * * *']);
	});

	it('knock the deploy windows in every hour of the day, so a window set on the hour opens within that hour, whatever hour a project sets', () => {
		const windowKnocks = crons.filter((cron) => cron.path === `${cronDoor}${deployWindowsSourceName}`).map((cron) => cron.schedule);
		expect(windowKnocks).toEqual(hourlyKnocks());
	});

	it('knock the approach sending at twenty-five past each hour from eight to five UTC on weekdays, so one lands in every UK hour from nine to five all year', () => {
		const sendingKnocks = crons.filter((cron) => cron.path === `${cronDoor}${approachSendingSourceName}`).map((cron) => cron.schedule);
		expect(sendingKnocks).toEqual(Array.from({ length: sendingKnocksEachDay }, (_, index) => `25 ${firstSendingKnockHour + index} * * 1-5`));
	});

	it('knock the filling of territories at twenty past two, three and four UTC, so three fill in a night', () => {
		const fillKnocks = crons.filter((cron) => cron.path === `${cronDoor}${fillTerritoriesSourceName}`).map((cron) => cron.schedule);
		expect(fillKnocks).toEqual(['20 2 * * *', '20 3 * * *', '20 4 * * *']);
	});

	it('knock the covering of districts at twenty to each hour from nine at night to four in the morning UTC, so the ground is read through the night with nobody starting it', () => {
		const coveringKnocks = crons.filter((cron) => cron.path === `${cronDoor}${coveringSourceName}`).map((cron) => cron.schedule);
		expect(coveringKnocks).toEqual(coveringKnockHours.map((hour) => `40 ${hour} * * *`));
	});

	it('knock the check of followed firms at seven UTC every day, so the Pipeline, the leads and the clients are checked daily', () => {
		const filingKnocks = crons.filter((cron) => cron.path === `${cronDoor}${filingsSourceName}`).map((cron) => cron.schedule);
		expect(filingKnocks).toEqual(['0 7 * * *']);
	});

	it('knock the sales scoreboard at a quarter past six, seven and eight UTC on Mondays, so one lands after 07:00 UK time all year', () => {
		const scoreboardKnocks = crons.filter((cron) => cron.path === `${cronDoor}${salesScoreboardSourceName}`).map((cron) => cron.schedule);
		expect(scoreboardKnocks).toEqual(['15 6 * * 1', '15 7 * * 1', '15 8 * * 1']);
	});

	it('knock the cashflow snapshots at twenty past six UTC every day, so each week has its snapshot from its Monday morning', () => {
		const snapshotKnocks = crons.filter((cron) => cron.path === `${cronDoor}${cashflowSnapshotsSourceName}`).map((cron) => cron.schedule);
		expect(snapshotKnocks).toEqual(['20 6 * * *']);
	});

	it('knock the morning briefs at ten past six and seven UTC, so one lands at ten past seven UK time all year', () => {
		const briefKnocks = crons.filter((cron) => cron.path === `${cronDoor}${morningBriefsSourceName}`).map((cron) => cron.schedule);
		expect(briefKnocks).toEqual(['10 6 * * *', '10 7 * * *']);
	});
});
