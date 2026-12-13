import { legacyDataHref } from '$lib/components/projects/legacyData/legacyDataAddresses';
import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
import { portalAddress } from '$lib/portal/portalAddress';

/** The archive's raw tables, files and SQL backup, on its project's Legacy data tab at the portal's address. */
export const jbbRawTablesHref = `${portalAddress.origin}${legacyDataHref(jbbArchiveSite.projectId)}`;
