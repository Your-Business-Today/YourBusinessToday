import { credentialKinds, networkOrganisationKinds, positionKinds, profileFactLimits } from '$lib/data/profileFactRules';
import { objectSchema, textField } from '../actionTypes';

const limits = profileFactLimits;
const dateField = (what: string) => textField(`${what}, as YYYY-MM or YYYY where the profile gives it`);
const choiceField = (choices: string[], description: string) => ({ type: 'string', enum: choices, description });

const positionSchema = objectSchema(
	{
		organisation: textField(`Where it is held, at most ${limits.longestOrganisationName} characters`),
		organisationKind: choiceField(networkOrganisationKinds, 'What kind of place it is; company when left out'),
		clientId: textField('The lead or client it is, where it is one on the register'),
		companyNumber: textField('Its Companies House number, where it is a company and you know it'),
		kind: choiceField(positionKinds, 'What the position is'),
		title: textField(`The role, course or seat as the profile gives it, at most ${limits.longestTitle} characters`),
		startedOn: dateField('When it started'),
		endedOn: dateField('When it ended'),
		isCurrent: { type: 'boolean', description: 'True when they still hold it' }
	},
	['organisation', 'kind']
);

const credentialSchema = objectSchema(
	{
		kind: choiceField(credentialKinds, 'What the credential is'),
		label: textField(`Its name, such as "Chartered Builder (MCIOB)" or "Estimating", at most ${limits.longestLabel} characters`),
		detail: textField(`Who awarded it, where the talk was, or how well a language is spoken, at most ${limits.longestDetail} characters`),
		awardedOn: dateField('When it was awarded or given')
	},
	['kind', 'label']
);

export const profileFactsSchema = objectSchema(
	{
		captureId: textField('The capture the facts were read from, as record_capture or list_captures gives it'),
		personId: textField('The person whose profile it is'),
		headline: textField(`Their headline, at most ${limits.longestHeadline} characters`),
		location: textField(`Where they are based, at most ${limits.longestLocation} characters`),
		about: textField(`Their about section, at most ${limits.longestAbout} characters`),
		positions: { type: 'array', items: positionSchema, description: `Up to ${limits.mostPositions} jobs, board seats, education, memberships and volunteering` },
		credentials: { type: 'array', items: credentialSchema, description: `Up to ${limits.mostCredentials} qualifications, skills, languages, awards and talks` }
	},
	['captureId', 'personId']
);
