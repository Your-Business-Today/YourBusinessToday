const folderKindNames = ['Person', 'Company', 'Site'];

/** One folder the portal filed forms under: a person, a company or a site. */
export type ArchivedFormFolder = {
	folderId: string;
	name: string;
	kindName: string;
	engagementEndedOn: string;
	vehicleReturnedOn: string;
	lastSubmittedAt: string;
};

/** A folder from its archived row. */
export function archivedFormFolderOf(fields: Record<string, string>): ArchivedFormFolder {
	return {
		folderId: fields.FormFolderId ?? '',
		name: fields.Name ?? '',
		kindName: folderKindNames[Number(fields.Kind ?? '0')] ?? folderKindNames[0],
		engagementEndedOn: fields.EngagementEndedOn ?? '',
		vehicleReturnedOn: fields.VehicleReturnedOn ?? '',
		lastSubmittedAt: fields.LastSubmittedAt ?? ''
	};
}

/** The folder's name, a dash when the submission was filed under none the export kept. */
export function folderNameOf(folders: ArchivedFormFolder[], folderId: string): string {
	return folders.find((folder) => folder.folderId === folderId)?.name ?? '—';
}
