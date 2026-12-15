import { contentDescriptionsOf, MarketingContentKinds, missingContentOf, type ContentSources } from './marketingContent';
import { photoHrefOf } from '../progress/archivedProgressPhoto';

/** One piece of content tagged for marketing, as the Marketing page listed it under its project. */
export type ArchivedMarketingTag = {
	tagId: string;
	title: string;
	detail: string;
	photoBlobRef: string;
	photoHref: string | null;
	taggedAt: string;
	taggedByEmail: string;
};

/** One project's tagged content, under the project's name. */
export type TaggedProject = { projectName: string; tags: ArchivedMarketingTag[] };

/** The tagged content grouped by project, in the order the projects first appear, each tag described from what it names. */
export function taggedProjectsOf(tags: Record<string, string>[], projectNames: Map<string, string>, sources: ContentSources): TaggedProject[] {
	const descriptions = contentDescriptionsOf(sources);
	const photoBlobRefs = new Map(sources.photos.map((photo) => [photo.ProgressPhotoId ?? '', photo.BlobRef ?? '']));
	const projects = new Map<string, ArchivedMarketingTag[]>();
	for (const fields of tags) {
		const projectName = projectNames.get(fields.ProjectId ?? '') ?? '';
		const description = descriptions.get(fields.ContentId ?? '') ?? missingContentOf(fields.Kind ?? '');
		const isPhoto = fields.Kind === MarketingContentKinds.progressPhoto;
		const tag = {
			tagId: fields.MarketingTagId ?? '',
			...description,
			photoBlobRef: isPhoto ? (photoBlobRefs.get(fields.ContentId ?? '') ?? '') : '',
			photoHref: null,
			taggedAt: fields.TaggedAt ?? '',
			taggedByEmail: fields.TaggedByEmail ?? ''
		};
		projects.set(projectName, [...(projects.get(projectName) ?? []), tag]);
	}
	return [...projects].map(([projectName, projectTags]) => ({ projectName, tags: projectTags }));
}

/** The tagged content with each photograph's kept file, by the file ids the reader found for their stored files. */
export function withPhotoFiles(projects: TaggedProject[], fileIds: Map<string, string>): TaggedProject[] {
	return projects.map(({ projectName, tags }) => ({
		projectName,
		tags: tags.map((tag) => ({ ...tag, photoHref: photoHrefOf(fileIds.get(tag.photoBlobRef) ?? null) }))
	}));
}

/** The stored-file references of every tagged photograph. */
export function taggedPhotoBlobRefsOf(projects: TaggedProject[]): string[] {
	return projects.flatMap(({ tags }) => tags.map((tag) => tag.photoBlobRef)).filter((blobRef) => blobRef !== '');
}
