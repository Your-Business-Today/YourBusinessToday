import { jbbArchiveCompanyFolders } from './jbbArchiveCompanyFolders';
import { jbbArchiveJobFolders } from './jbbArchiveJobFolders';
import type { ArchiveFolder } from './jbbArchiveRows';

export { projectPlaceholder, type ArchiveFolder, type ArchiveRow } from './jbbArchiveRows';

/**
 * The old portal's side bar (jewel-portal `jpms/Services/Navigation/SidebarFolders.cs`) with every screen that only ran
 * the site taken out. `docs/legacy-archive/jbb-views.md` says why each screen is kept or left out.
 */
export const jbbArchiveFolders: ArchiveFolder[] = [...jbbArchiveJobFolders, ...jbbArchiveCompanyFolders];
