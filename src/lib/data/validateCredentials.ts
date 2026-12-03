import { credentialKinds, profileFactLimits, type CredentialKind } from './profileFactRules';
import { isRefusal, factChoice, factDate, factText, requiredFactText, type Refusal } from './factFieldReading';

export type CredentialRead = { kind: CredentialKind; label: string; detail: string | null; awardedOn: string | null };

const { longestLabel, longestDetail } = profileFactLimits;

/** One credential as given, checked against its columns, or the refusal naming the field that does not fit. */
export function validateCredential(value: unknown, field: string): CredentialRead | Refusal {
	const given = (value ?? {}) as Record<string, unknown>;
	const kind = factChoice(given.kind, `${field}.kind`, credentialKinds);
	if (isRefusal(kind)) return kind;
	const label = requiredFactText(given.label, `${field}.label`, longestLabel);
	if (isRefusal(label)) return label;
	const detail = factText(given.detail, `${field}.detail`, longestDetail, false);
	if (isRefusal(detail)) return detail;
	const awardedOn = factDate(given.awardedOn, `${field}.awardedOn`);
	if (isRefusal(awardedOn)) return awardedOn;
	return { kind, label, detail, awardedOn };
}
