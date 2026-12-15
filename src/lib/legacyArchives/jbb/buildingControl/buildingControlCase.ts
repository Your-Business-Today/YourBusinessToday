import type { BadgeTone } from '$lib/components/site/badgeTones';
import { keptDateOf, keptTextOf } from '../variations/variationReadings';
import { caseStatusNameOf, caseStatusToneOf, regimeNameOf } from './buildingControlWords';

/** One building control case as the portal's BuildingControlCases table kept it. */
export type ArchivedBuildingControlCase = {
	caseId: string;
	number: number;
	reference: string;
	regimeName: string;
	bodyName: string;
	bodyReference: string;
	contact: string;
	statusName: string;
	statusTone: BadgeTone;
	noticeSubmittedOn: string;
	acceptedOn: string;
	completionCertifiedOn: string;
	notes: string;
};

type Fact = { label: string; value: string };

const referenceDigits = 4;

/** A case from its kept row, numbered BC-0001 as the portal numbered it. */
export function archivedBuildingControlCaseOf(fields: Record<string, string>): ArchivedBuildingControlCase {
	const status = fields.Status ?? '';
	const number = fields.Number ?? '';
	return {
		caseId: fields.BuildingControlCaseId ?? '',
		number: Number(number),
		reference: `BC-${number.padStart(referenceDigits, '0')}`,
		regimeName: regimeNameOf(fields.Regime ?? ''),
		bodyName: fields.BodyName ?? '',
		bodyReference: fields.BodyReference ?? '',
		contact: [fields.ContactName, fields.ContactEmail, fields.ContactPhone].filter((part) => (part ?? '').trim() !== '').join(' · '),
		statusName: caseStatusNameOf(status),
		statusTone: caseStatusToneOf(status),
		noticeSubmittedOn: fields.NoticeSubmittedOn ?? '',
		acceptedOn: fields.AcceptedOn ?? '',
		completionCertifiedOn: fields.CompletionCertifiedOn ?? '',
		notes: fields.Notes ?? ''
	};
}

/** The case the page shows: the highest numbered, none when the project had no case. */
export function activeCaseOf(cases: ArchivedBuildingControlCase[]): ArchivedBuildingControlCase | null {
	const [active = null] = [...cases].sort((first, second) => second.number - first.number);
	return active;
}

/** The line under a case's body: its regime, the body's reference and the case reference. */
export function caseSublineOf({ regimeName, bodyReference, reference }: ArchivedBuildingControlCase): string {
	return [regimeName, bodyReference === '' ? '' : `Ref ${bodyReference}`, reference].filter((part) => part !== '').join(' · ');
}

/** The facts on a case, in the order the portal's case card put them. */
export function caseFactsOf(buildingControlCase: ArchivedBuildingControlCase): Fact[] {
	return [
		{ label: 'Contact', value: keptTextOf(buildingControlCase.contact) },
		{ label: 'Notice submitted', value: keptDateOf(buildingControlCase.noticeSubmittedOn) },
		{ label: 'Accepted', value: keptDateOf(buildingControlCase.acceptedOn) },
		{ label: 'Completion certified', value: keptDateOf(buildingControlCase.completionCertifiedOn) },
		{ label: 'Notes', value: keptTextOf(buildingControlCase.notes) }
	];
}
