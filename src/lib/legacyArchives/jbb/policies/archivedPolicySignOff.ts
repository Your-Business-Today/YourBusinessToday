import { formatBritishDateTime } from "$lib/data/britishDate";

const keptNone = "";

/** One person asked to sign one revision, as the revision's opened row listed them. */
export type ArchivedPolicySignOff = {
  signOffId: string;
  recipientEmail: string;
  who: string;
  details: string;
  isSigned: boolean;
  signedLine: string;
  wayOfSigning: string;
};

/** A sign-off from its kept row: who was asked, and whether, when and as whom they signed. */
export function archivedPolicySignOffOf(
  fields: Record<string, string>,
): ArchivedPolicySignOff {
  const signedAt = fields.SignedAt ?? keptNone;
  const isSigned = signedAt !== keptNone;
  return {
    signOffId: fields.PolicySignOffId ?? keptNone,
    recipientEmail: fields.RecipientEmail ?? keptNone,
    who: whoIs(fields),
    details: [fields.Position, fields.CompanyName]
      .filter((part) => (part ?? keptNone) !== keptNone)
      .join(", "),
    isSigned,
    signedLine: isSigned
      ? `signed ${formatBritishDateTime(signedAt)} as “${fields.SignedName ?? keptNone}”`
      : "not yet signed",
    wayOfSigning:
      (fields.FormInviteId ?? keptNone) === keptNone
        ? "on their login"
        : "by link",
  };
}

/** Those still to sign first, then by address, as the portal listed them. */
export function inSignOffOrder(
  signOffs: ArchivedPolicySignOff[],
): ArchivedPolicySignOff[] {
  return [...signOffs].sort(
    (one, other) =>
      Number(one.isSigned) - Number(other.isSigned) ||
      one.recipientEmail.localeCompare(other.recipientEmail),
  );
}

function whoIs(fields: Record<string, string>): string {
  const name = fields.RecipientName ?? keptNone;
  const email = fields.RecipientEmail ?? keptNone;
  if (name === keptNone) return email;
  return `${name} (${email})`;
}
