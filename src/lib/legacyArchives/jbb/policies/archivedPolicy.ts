import { archiveHref } from "../jbbArchiveSite";
import type { ArchivedPolicySignOff } from "./archivedPolicySignOff";

const keptTrue = "true";
const keptNone = "";
const standardDeclaration =
  "I have read and understood this policy and will comply with it";
const policiesPath = "/policies";
const openQuery = "policy";

/** One published revision of a policy as the register's row showed it, with everyone asked to sign it. */
export type ArchivedPolicy = {
  policyId: string;
  title: string;
  revision: string;
  isCurrent: boolean;
  publishedAt: string;
  reviewDueOn: string;
  declaration: string;
  fileName: string;
  fileBlobRef: string;
  signOffs: ArchivedPolicySignOff[];
  signedCount: number;
  outstandingCount: number;
  href: string;
};

/** A revision from its kept row and its sign-offs; the standard declaration where its publisher wrote none. */
export function archivedPolicyOf(
  fields: Record<string, string>,
  signOffs: ArchivedPolicySignOff[],
): ArchivedPolicy {
  const policyId = fields.PolicyDocumentId ?? keptNone;
  const declaration = (fields.Declaration ?? keptNone).trim();
  const signedCount = signOffs.filter(({ isSigned }) => isSigned).length;
  return {
    policyId,
    title: fields.Title ?? keptNone,
    revision: fields.Revision ?? keptNone,
    isCurrent: (fields.IsActive ?? keptNone).toLowerCase() === keptTrue,
    publishedAt: fields.PublishedAt ?? keptNone,
    reviewDueOn: fields.ReviewDueOn ?? keptNone,
    declaration: declaration === keptNone ? standardDeclaration : declaration,
    fileName: fields.FileName ?? keptNone,
    fileBlobRef: fields.FileBlobRef ?? keptNone,
    signOffs,
    signedCount,
    outstandingCount: signOffs.length - signedCount,
    href: archiveHref(
      `${policiesPath}?${openQuery}=${encodeURIComponent(policyId)}`,
    ),
  };
}

/** The address of the policies page with nothing opened. */
export const policiesHref = archiveHref(policiesPath);

/** The revision the address opens, none when it names none. */
export const policyOpenedIn = (url: URL): string =>
  url.searchParams.get(openQuery) ?? keptNone;

/** The title as the register's row wrote it, marked when a later revision superseded it. */
export function policyTitleOf(policy: ArchivedPolicy): string {
  if (policy.isCurrent) return policy.title;
  return `${policy.title} · superseded`;
}

/** The Outstanding pill: how many to chase, or that everyone has signed. */
export function outstandingPillOf(policy: ArchivedPolicy): {
  label: string;
  isAllSigned: boolean;
} {
  const { outstandingCount } = policy;
  if (outstandingCount === 0) return { label: "All signed", isAllSigned: true };
  return { label: `${outstandingCount} to chase`, isAllSigned: false };
}
