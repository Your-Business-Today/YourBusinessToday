import { ruleSources } from './ruleSources';

export const selfAssessmentHelpline = { number: '0300 200 3310', sourceUrl: ruleSources.selfAssessmentHelpline };

export const cisHelpline = { number: '0300 200 3210', sourceUrl: ruleSources.cisHelpline };

/** Both helplines open on weekdays only, between these hours of the 24-hour clock. */
export const helplineOpeningHours = { opensAtHour: 8, closesAtHour: 18, sourceUrl: ruleSources.selfAssessmentHelpline };

export const taxReferenceWait = {
	usualWorkingDays: 15,
	isStillToVerify: true,
	sourceUrl: ruleSources.hmrcReplyTimes
};
