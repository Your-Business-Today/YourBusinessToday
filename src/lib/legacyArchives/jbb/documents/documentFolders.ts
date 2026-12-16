import type { ArchivedDocument } from './archivedDocument';
import { DocumentWords } from './documentWords';

/** One folder of a project's register as the portal's DrawingFolders table kept it. */
export type DocumentFolder = { folderId: string; name: string; parentId: string };

/** One section of the register: a folder at its depth with the documents filed straight in it, and how many its whole sub-tree holds. */
export type RegisterSection = { key: string; name: string; depth: number; documents: ArchivedDocument[]; subtreeCount: number };

/** A folder from its kept row. */
export function documentFolderOf(fields: Record<string, string>): DocumentFolder {
	return { folderId: fields.DrawingFolderId ?? '', name: (fields.Name ?? '').trim(), parentId: fields.ParentDrawingFolderId ?? '' };
}

/** The register's sections as the portal drew them: every folder depth first, siblings A to Z, then Ungrouped when anything is. */
export function registerSectionsOf(folders: DocumentFolder[], documents: ArchivedDocument[]): RegisterSection[] {
	const knownIds = new Set(folders.map(({ folderId }) => folderId));
	const placed = folderNodesIn(folders, '', 0).map(({ folder, depth }) => sectionOf(folder, depth, folders, documents));
	const ungrouped = documents.filter((document) => !knownIds.has(document.folderId));
	if (ungrouped.length === 0) return placed;
	return [...placed, { key: DocumentWords.ungrouped, name: DocumentWords.ungrouped, depth: 0, documents: ungrouped, subtreeCount: ungrouped.length }];
}

/** How many folders sit at the top of the register, and how many beneath them. */
export function folderCountsOf(folders: DocumentFolder[]): { topLevel: number; subFolders: number } {
	const knownIds = new Set(folders.map(({ folderId }) => folderId));
	const topLevel = folders.filter((folder) => !knownIds.has(folder.parentId)).length;
	return { topLevel, subFolders: folders.length - topLevel };
}

/** A folder's path from the top of the register: "Architect / Planning". */
export function folderPathOf(folders: DocumentFolder[], folderId: string): string {
	const folder = folders.find((candidate) => candidate.folderId === folderId);
	if (folder === undefined) return DocumentWords.ungrouped;
	const parentPath = folders.some(({ folderId: id }) => id === folder.parentId) ? `${folderPathOf(folders, folder.parentId)} / ` : '';
	return `${parentPath}${folder.name}`;
}

function folderNodesIn(folders: DocumentFolder[], parentId: string, depth: number): { folder: DocumentFolder; depth: number }[] {
	const knownIds = new Set(folders.map(({ folderId }) => folderId));
	const children = folders
		.filter((folder) => (knownIds.has(folder.parentId) ? folder.parentId : '') === parentId)
		.sort((first, second) => first.name.localeCompare(second.name));
	return children.flatMap((folder) => [{ folder, depth }, ...folderNodesIn(folders, folder.folderId, depth + 1)]);
}

function sectionOf(folder: DocumentFolder, depth: number, folders: DocumentFolder[], documents: ArchivedDocument[]): RegisterSection {
	const subtreeIds = new Set([folder.folderId, ...folderNodesIn(folders, folder.folderId, 0).map(({ folder: descendant }) => descendant.folderId)]);
	return {
		key: folder.folderId,
		name: folder.name,
		depth,
		documents: documents.filter((document) => document.folderId === folder.folderId),
		subtreeCount: documents.filter((document) => subtreeIds.has(document.folderId)).length
	};
}
