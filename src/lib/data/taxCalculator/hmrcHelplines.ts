import { ruleSources } from './ruleSources';

export const selfAssessmentHelpline = { number: '0300 200 3310', sourceUrl: ruleSources.selfAssessmentHelpline };

export const cisHelpline = { number: '0300 200 3210', sourceUrl: ruleSources.cisHelpline };

export const helplineOpeningHours = 'Monday to Friday, 8am to 6pm';

export const taxReferenceWait = {
	description: 'usually within 15 working days, longer if you are abroad',
	isStillToVerify: true,
	sourceUrl: ruleSources.hmrcReplyTimes
};
