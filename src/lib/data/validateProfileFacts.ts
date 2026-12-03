import { isRefusal, factId, factList, factText, type Refusal } from './factFieldReading';
import { profileFactLimits } from './profileFactRules';
import { validateCredential, type CredentialRead } from './validateCredentials';
import { validatePosition, type PositionRead } from './validatePositions';

/** The headline, location and about a profile gives, each blank where it gives none. */
export type ProfileFields = { headline: string | null; location: string | null; about: string | null };

/** Everything read from one capture of someone's profile, checked before anything is written. */
export type ProfileFactsRead = {
	captureId: string;
	personId: string;
	fields: ProfileFields;
	positions: PositionRead[];
	credentials: CredentialRead[];
};

const limits = profileFactLimits;

/** The facts as given, or one sentence naming the first field that does not fit or is not business capacity. */
export function validateProfileFacts(input: Record<string, unknown>): ProfileFactsRead | string {
	const facts = readProfileFacts(input);
	if (isRefusal(facts)) return facts.refusal;
	return facts;
}

function readProfileFacts(input: Record<string, unknown>): ProfileFactsRead | Refusal {
	const captureId = factId(input.captureId, 'captureId') ?? { refusal: 'captureId is needed: the capture the facts were read from.' };
	if (isRefusal(captureId)) return captureId;
	const personId = factId(input.personId, 'personId') ?? { refusal: 'personId is needed: the person the profile is.' };
	if (isRefusal(personId)) return personId;
	const fields = readProfileFields(input);
	if (isRefusal(fields)) return fields;
	const positions = readEach(input.positions, 'positions', limits.mostPositions, validatePosition);
	if (isRefusal(positions)) return positions;
	const credentials = readEach(input.credentials, 'credentials', limits.mostCredentials, validateCredential);
	if (isRefusal(credentials)) return credentials;
	return { captureId, personId, fields, positions, credentials };
}

function readProfileFields(input: Record<string, unknown>): ProfileFields | Refusal {
	const headline = factText(input.headline, 'headline', limits.longestHeadline, false);
	if (isRefusal(headline)) return headline;
	const location = factText(input.location, 'location', limits.longestLocation, false);
	if (isRefusal(location)) return location;
	const about = factText(input.about, 'about', limits.longestAbout, false);
	if (isRefusal(about)) return about;
	return { headline, location, about };
}

function readEach<Fact>(value: unknown, field: string, most: number, validate: (item: unknown, path: string) => Fact | Refusal): Fact[] | Refusal {
	const items = factList(value, field, most);
	if (isRefusal(items)) return items;
	const facts: Fact[] = [];
	for (const [index, item] of items.entries()) {
		const fact = validate(item, `${field}[${index}]`);
		if (isRefusal(fact)) return fact;
		facts.push(fact);
	}
	return facts;
}
