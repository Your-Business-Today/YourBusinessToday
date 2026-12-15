import { archivedPolicyOf, type ArchivedPolicy } from "./archivedPolicy";
import {
  archivedPolicySignOffOf,
  inSignOffOrder,
  type ArchivedPolicySignOff,
} from "./archivedPolicySignOff";

/** The export's two policy tables, by the names the portal gave them. */
export type KeptPolicies = {
  documents: Record<string, string>[];
  signOffs: Record<string, string>[];
};

/** Every published revision, latest published first, each with everyone asked to sign it, as the register listed them. */
export function policyRegisterOf(kept: KeptPolicies): ArchivedPolicy[] {
  const signOffsByPolicy = new Map<string, ArchivedPolicySignOff[]>();
  for (const fields of kept.signOffs) {
    const policyId = fields.PolicyDocumentId ?? "";
    signOffsByPolicy.set(policyId, [
      ...(signOffsByPolicy.get(policyId) ?? []),
      archivedPolicySignOffOf(fields),
    ]);
  }
  const policies = kept.documents.map((fields) =>
    archivedPolicyOf(
      fields,
      inSignOffOrder(signOffsByPolicy.get(fields.PolicyDocumentId ?? "") ?? []),
    ),
  );
  return policies.sort((one, other) =>
    other.publishedAt.localeCompare(one.publishedAt),
  );
}
