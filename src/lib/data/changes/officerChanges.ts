import { newestFirst, type RecordedChange } from './recordedChange';

/** One seat a person has held, as Companies House lists it; the days are empty where it gives none. */
export type OfficerSeat = { companyNumber: string; companyName: string; officerRole: string; appointedOn: string; resignedOn: string };

/** A person's changes, the companies they sit on now, and why there are none when Companies House could not say. */
export type OfficerChangesReading = { changes: RecordedChange[]; heldCompanyNumbers: string[]; unreadReason: string | null };

/** A firm on the Pipeline that a person sits on, as their record links back to it. */
export type PipelineFirmLink = { companyNumber: string; name: string; href: string };

export const officerChangeLabels = { appointed: 'Appointed', resigned: 'Resigned' } as const;

function describeSeat(seat: OfficerSeat): string {
	const role = seat.officerRole === '' ? 'Officer' : `${seat.officerRole.charAt(0).toUpperCase()}${seat.officerRole.slice(1).replaceAll('-', ' ')}`;
	return `${role} of ${seat.companyName} (${seat.companyNumber})`;
}

function changesOfSeat(seat: OfficerSeat): RecordedChange[] {
	const sentence = describeSeat(seat);
	const appointed = { key: `${seat.companyNumber}:appointed:${seat.appointedOn}`, happenedOn: seat.appointedOn, label: officerChangeLabels.appointed, sentence };
	const resigned = { key: `${seat.companyNumber}:resigned:${seat.resignedOn}`, happenedOn: seat.resignedOn, label: officerChangeLabels.resigned, sentence };
	return [appointed, resigned].filter((change) => change.happenedOn !== '');
}

/** A person's own appointments and resignations, newest first. */
export function officerChangesOf(seats: OfficerSeat[]): RecordedChange[] {
	return newestFirst(seats.flatMap(changesOfSeat));
}

/** The companies a person sits on now: every seat they have not resigned. */
export function heldCompanyNumbersOf(seats: OfficerSeat[]): string[] {
	const held = seats.filter((seat) => seat.resignedOn === '').map((seat) => seat.companyNumber);
	return [...new Set(held)];
}
