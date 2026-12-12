import type { StatutoryDateSource } from '$lib/data/companyDeadlines/statutoryDateSources';

/** Where the 72 hours come from: the law as it stands, read on the day given. */
export const breachReportingRule: StatutoryDateSource = {
	url: 'https://www.legislation.gov.uk/eur/2016/679/article/33',
	rule: 'UK GDPR, Article 33(1): a personal data breach is notified to the Information Commissioner without undue delay and, where feasible, not later than 72 hours after becoming aware of it; a later notice gives the reasons for the delay',
	checkedOn: '2026-12-12'
};

/** The ICO's own guidance on reporting a breach, and where a breach is reported. */
export const icoBreachGuidanceUrl = 'https://ico.org.uk/for-organisations/report-a-breach/';
