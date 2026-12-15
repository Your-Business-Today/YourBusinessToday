import type { SupabaseClient } from "@supabase/supabase-js";
import { policyOpenedIn } from "$lib/legacyArchives/jbb/policies/archivedPolicy";
import { policyRegisterOf } from "$lib/legacyArchives/jbb/policies/policyRegister";
import { readFieldsOf, readFileIdsOf } from "../progress/progressTables";
import type { LegacyArchive } from "../../legacyArchiveRecord";

/** The export's tables the policies page reads, by the names the portal's export gave them. */
export const PolicyTables = {
  documents: "PolicyDocuments",
  signOffs: "PolicySignOffs",
} as const;

/** Every published revision with who was asked to sign it, the revision the address opens, and each revision's stored PDF where kept. */
export async function loadPolicies(
  supabase: SupabaseClient,
  archive: LegacyArchive | null,
  url: URL,
) {
  const openedId = policyOpenedIn(url);
  if (archive === null)
    return { policies: [], openedId, fileIds: {} as Record<string, string> };
  const [documents, signOffs] = await Promise.all([
    readFieldsOf(supabase, archive.id, PolicyTables.documents),
    readFieldsOf(supabase, archive.id, PolicyTables.signOffs),
  ]);
  const policies = policyRegisterOf({ documents, signOffs });
  const blobRefs = policies
    .map(({ fileBlobRef }) => fileBlobRef)
    .filter((blobRef) => blobRef !== "");
  const fileIds = await readFileIdsOf(supabase, archive.id, blobRefs);
  return { policies, openedId, fileIds: Object.fromEntries(fileIds) };
}

/** The policies page as it reads it. */
export type PoliciesPage = Awaited<ReturnType<typeof loadPolicies>>;
