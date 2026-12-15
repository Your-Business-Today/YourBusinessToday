import { archiveHref } from '../jbbArchiveSite';

/** The archive's Bid Package Invites tab of a project, at the old portal's own path. */
export function bidPackagesHrefOf(projectId: string): string {
	return archiveHref(`/projects/${projectId}/bid-package-invites`);
}

/** The archive's page for one bid package. */
export function bidPackageHrefOf(projectId: string, bidPackageId: string): string {
	return archiveHref(`/projects/${projectId}/bid-package-invites/${bidPackageId}`);
}
