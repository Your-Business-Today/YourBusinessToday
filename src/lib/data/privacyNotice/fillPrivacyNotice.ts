import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import { contactAboutYourData, whatWeHold, whoWeAre, yourRights } from './privacyNoticeSections';
import type { MissingDetail } from './missingDetail';
import type { OrganisationDetails } from '$lib/data/organisationRules';
import type { PrivacyRecordKindEntry } from './privacyRecordKinds';

/** The notice as filled, with every detail it needed and did not find. */
export type FilledPrivacyNotice = { markdown: string; missing: MissingDetail[] };

/** Fills the privacy notice from the organisation's details and the kinds of record it keeps; anything not held is named, never guessed. */
export function fillPrivacyNotice(details: OrganisationDetails, recordKinds: PrivacyRecordKindEntry[], today: string): FilledPrivacyNotice {
	const missing: MissingDetail[] = [];
	const kept = recordKinds.filter((entry) => entry.isKept);
	const lines = [
		`# Privacy notice: ${details.legalName.trim() || details.name}`,
		`How we use personal data. Last updated ${dayInWords(today)}.`,
		...whoWeAre(details, missing),
		...contactAboutYourData(details, missing),
		...whatWeHold(kept, missing),
		...yourRights
	];
	return { markdown: lines.join('\n\n'), missing };
}
