import type { CredentialKind, PositionKind } from '$lib/data/profileFactRules';
import type { ProfileFields } from '$lib/data/validateProfileFacts';

/** A position as the person page and the connector show it: where, what, when, and the capture it came from. */
export type HeldPosition = {
	id: string;
	organisationId: string;
	organisationName: string;
	kind: PositionKind;
	title: string | null;
	startedOn: string | null;
	endedOn: string | null;
	isCurrent: boolean;
	captureId: string;
};

export type HeldCredential = {
	id: string;
	kind: CredentialKind;
	label: string;
	detail: string | null;
	awardedOn: string | null;
	captureId: string;
};

/** Everything kept from screenshots of someone's profile. */
export type ProfileFacts = {
	fields: ProfileFields;
	profileCaptureId: string | null;
	positions: HeldPosition[];
	credentials: HeldCredential[];
};

export function parsePositionRecord(row: Record<string, unknown>): HeldPosition {
	const organisation = (row.network_organisations ?? {}) as Record<string, unknown>;
	return {
		id: row.id as string,
		organisationId: row.network_organisation_id as string,
		organisationName: (organisation.name ?? '') as string,
		kind: row.kind as PositionKind,
		title: (row.title as string | null) ?? null,
		startedOn: (row.started_on as string | null) ?? null,
		endedOn: (row.ended_on as string | null) ?? null,
		isCurrent: row.is_current === true,
		captureId: row.capture_id as string
	};
}

export function parseCredentialRecord(row: Record<string, unknown>): HeldCredential {
	return {
		id: row.id as string,
		kind: row.kind as CredentialKind,
		label: row.label as string,
		detail: (row.detail as string | null) ?? null,
		awardedOn: (row.awarded_on as string | null) ?? null,
		captureId: row.capture_id as string
	};
}
