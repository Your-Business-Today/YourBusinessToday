import { keptDateOf } from '../requests/requestReadings';
import type { ArchivedRequest } from '../requests/archivedRequest';
import type { ProgrammeBaseline } from './programmeBaselines';
import type { ProgrammeDelayEvent, ProgrammeMovement } from './programmeMovement';

/** What the banner above the Gantt said of the programme's movement, in the portal's words. */
export type ProgrammeBanner = { tone: BannerTone; headline: string; delayLines: string[]; footnote: string };

export const BannerTones = { slipped: 'slipped', slipping: 'slipping', holding: 'holding', unmeasured: 'unmeasured' } as const;
export type BannerTone = (typeof BannerTones)[keyof typeof BannerTones];

/** The request kind the portal kept a Notice of Delay as. */
export const noticeOfDelayKind = '3';

const britishLocale = 'en-GB';
const utcZone = 'UTC';
const dayAndMonthOf = (day: string): string => new Date(day).toLocaleDateString(britishLocale, { day: 'numeric', month: 'short', timeZone: utcZone });

const noNoticeFootnote =
	'No Notice of Delay has been raised since this baseline — under JCT ICD 2024 cl. 2.19 notice is due forthwith once delay is apparent.';

/** The banner for a programme: moved, slipping but holding completion, holding, or not yet baselined; none for an empty programme with no baseline. */
export function bannerOf(baseline: ProgrammeBaseline | null, movement: ProgrammeMovement, hasTasks: boolean, requests: ArchivedRequest[]): ProgrammeBanner | null {
	if (baseline === null) return hasTasks ? unmeasuredBanner() : null;
	const label = `“${baseline.label}”`;
	const { completionSlipDays, delayEvents } = movement;
	const hasNotice = hasNoticeSince(baseline, requests);
	if (completionSlipDays > 0) return slippedBanner(label, movement, hasNotice);
	const count = delayEvents.length;
	if (count > 0) return banner(BannerTones.slipping, `${count} task(s) have slipped against baseline ${label}, but completion is holding.`);
	return banner(BannerTones.holding, `Programme holding against baseline ${label} (taken ${keptDateOf(baseline.takenAt)}).`);
}

function slippedBanner(label: string, movement: ProgrammeMovement, hasNotice: boolean): ProgrammeBanner {
	const span = `(${keptDateOf(movement.baselineCompletion ?? '')} → ${keptDateOf(movement.currentCompletion ?? '')})`;
	const headline = `Completion has moved ${movement.completionSlipDays} day(s) against baseline ${label} ${span}`;
	return { tone: BannerTones.slipped, headline, delayLines: movement.delayEvents.map(delayLineOf), footnote: hasNotice ? '' : noNoticeFootnote };
}

function delayLineOf(delayEvent: ProgrammeDelayEvent): string {
	const baselineEnd = dayAndMonthOf(delayEvent.baselineEnd);
	const drives = delayEvent.isDrivingCompletion ? ' · drives completion' : '';
	return `${delayEvent.title} — end moved ${baselineEnd} → ${keptDateOf(delayEvent.plannedEnd)} (+${delayEvent.slipDays} d)${drives}`;
}

function hasNoticeSince(baseline: ProgrammeBaseline, requests: ArchivedRequest[]): boolean {
	const takenAt = new Date(baseline.takenAt).getTime();
	const notices = requests.filter((request) => request.kind === noticeOfDelayKind);
	return notices.some((notice) => new Date(notice.raisedAt).getTime() >= takenAt);
}

const unmeasuredBanner = (): ProgrammeBanner => banner(BannerTones.unmeasured, 'No baseline yet — take one so movement can be measured and delay notices evidenced.');

const banner = (tone: BannerTone, headline: string): ProgrammeBanner => ({ tone, headline, delayLines: [], footnote: '' });
