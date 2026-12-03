import { networkConnectionLimits } from './networkConnectionRules';
import { factId, isRefusal, requiredFactText, type Refusal } from './factFieldReading';
import { validateOrganisation, type OrganisationNamed } from './validatePositions';

export const connectionEndKinds = { person: 'person', ourselves: 'ourselves', newPerson: 'newPerson', organisation: 'organisation' } as const;

/** One end of a connection: someone on the register, the staff member themselves, someone new, or an organisation. */
export type ConnectionEnd =
	| { kind: 'person'; personId: string }
	| { kind: 'ourselves' }
	| { kind: 'newPerson'; name: string; isConfirmedNew: boolean }
	| { kind: 'organisation'; organisation: OrganisationNamed };

const endShapes = 'personId, isOurselves true, newPersonName, or organisation';

/** The end as given, or the refusal naming the field that does not fit. */
export function validateConnectionEnd(value: unknown, field: string): ConnectionEnd | Refusal {
	const given = (value ?? {}) as Record<string, unknown>;
	if (given.isOurselves === true) return { kind: connectionEndKinds.ourselves };
	if (given.personId !== undefined) return personEnd(given.personId, field);
	if (given.newPersonName !== undefined) return newPersonEnd(given, field);
	if (given.organisation !== undefined) return organisationEnd(given, field);
	return { refusal: `${field} is one of ${endShapes}.` };
}

function personEnd(value: unknown, field: string): ConnectionEnd | Refusal {
	const personId = factId(value, `${field}.personId`);
	if (isRefusal(personId)) return personId;
	if (personId === null) return { refusal: `${field}.personId is needed.` };
	return { kind: connectionEndKinds.person, personId };
}

function newPersonEnd(given: Record<string, unknown>, field: string): ConnectionEnd | Refusal {
	const name = requiredFactText(given.newPersonName, `${field}.newPersonName`, networkConnectionLimits.longestPersonName);
	if (isRefusal(name)) return name;
	return { kind: connectionEndKinds.newPerson, name, isConfirmedNew: given.isConfirmedNew === true };
}

function organisationEnd(given: Record<string, unknown>, field: string): ConnectionEnd | Refusal {
	const organisation = validateOrganisation(given, field);
	if (isRefusal(organisation)) return organisation;
	return { kind: connectionEndKinds.organisation, organisation };
}
