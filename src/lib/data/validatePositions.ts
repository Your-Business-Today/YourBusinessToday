import { companyNumberPattern, networkOrganisationKinds, positionKinds, profileFactLimits } from './profileFactRules';
import { isRefusal, factChoice, factDate, factId, factText, requiredFactText, type Refusal } from './factFieldReading';
import { trimmedText } from './trimmedText';
import type { NetworkOrganisationKind, PositionKind } from './profileFactRules';

/** The organisation a position is held at, as read: matched to a lead or a company where it is one. */
export type OrganisationNamed = {
	name: string;
	kind: NetworkOrganisationKind;
	clientId: string | null;
	companyNumber: string | null;
};

export type PositionRead = {
	organisation: OrganisationNamed;
	kind: PositionKind;
	title: string | null;
	startedOn: string | null;
	endedOn: string | null;
	isCurrent: boolean;
};

const { longestOrganisationName, longestTitle } = profileFactLimits;

/** One position as given, checked against its columns, or the refusal naming the field that does not fit. */
export function validatePosition(value: unknown, field: string): PositionRead | Refusal {
	const given = (value ?? {}) as Record<string, unknown>;
	const organisation = validateOrganisation(given, field);
	if (isRefusal(organisation)) return organisation;
	const kind = factChoice(given.kind, `${field}.kind`, positionKinds);
	if (isRefusal(kind)) return kind;
	const title = factText(given.title, `${field}.title`, longestTitle, false);
	if (isRefusal(title)) return title;
	const startedOn = factDate(given.startedOn, `${field}.startedOn`);
	if (isRefusal(startedOn)) return startedOn;
	const endedOn = factDate(given.endedOn, `${field}.endedOn`);
	if (isRefusal(endedOn)) return endedOn;
	return { organisation, kind, title, startedOn, endedOn, isCurrent: given.isCurrent === true };
}

/** The organisation named, matched to a lead or a company where it is one, or the refusal naming the field. */
export function validateOrganisation(given: Record<string, unknown>, field: string): OrganisationNamed | Refusal {
	const name = requiredFactText(given.organisation, `${field}.organisation`, longestOrganisationName);
	if (isRefusal(name)) return name;
	const kind = factChoice(given.organisationKind ?? 'company', `${field}.organisationKind`, networkOrganisationKinds);
	if (isRefusal(kind)) return kind;
	const clientId = factId(given.clientId, `${field}.clientId`);
	if (isRefusal(clientId)) return clientId;
	const companyNumber = companyNumberGiven(given.companyNumber, `${field}.companyNumber`);
	if (isRefusal(companyNumber)) return companyNumber;
	return { name, kind, clientId, companyNumber };
}

function companyNumberGiven(value: unknown, field: string): string | null | Refusal {
	const companyNumber = trimmedText(value).toUpperCase();
	if (companyNumber === '') return null;
	if (!companyNumberPattern.test(companyNumber)) return { refusal: `${field} is a Companies House number of 8 letters and digits.` };
	return companyNumber;
}
