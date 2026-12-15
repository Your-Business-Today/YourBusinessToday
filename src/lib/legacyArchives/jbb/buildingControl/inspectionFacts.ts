import { keptDateOf, keptTextOf } from '../variations/variationReadings';
import type { ArchivedBuildingControlFile } from './buildingControlFiles';
import type { ArchivedInspection } from './buildingControlInspections';

type Fact = { label: string; value: string };

/** The details of an inspection stage, in the order the portal's details panel put them. */
export function inspectionFactsOf(inspection: ArchivedInspection): Fact[] {
	return [
		{ label: 'Booked for', value: keptDateOf(inspection.bookedFor) },
		{ label: 'Inspected', value: keptDateOf(inspection.inspectedAt) },
		{ label: 'Inspector', value: keptTextOf(inspection.inspectorName) },
		{ label: 'Outcome / actions required', value: keptTextOf(inspection.outcomeNotes) },
		{ label: 'Stage name', value: inspection.stageName }
	];
}

/** Who created the stage and when: "Created 2 Oct 2026 by someone@…". */
export function inspectionCreatedTextOf({ raisedAt, raisedByEmail }: ArchivedInspection): string {
	const createdOn = `Created ${keptDateOf(raisedAt)}`;
	return raisedByEmail === '' ? createdOn : `${createdOn} by ${raisedByEmail}`;
}

/** A case document's line beside its name: its kind and size. */
export const caseFileDetailOf = ({ kindName, sizeText }: ArchivedBuildingControlFile): string => `${kindName} · ${sizeText}`;

/** A stage document's line beside its name: its kind, size, how it came and when. */
export function stageFileDetailOf({ kindName, sizeText, sourceWords, addedAt }: ArchivedBuildingControlFile): string {
	return `${kindName} · ${sizeText} · ${sourceWords} ${keptDateOf(addedAt)}`;
}
