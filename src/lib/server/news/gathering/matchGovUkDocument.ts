import { matchWatchedWord, type WatchedMatch } from './matchWatchedWord';
import type { GovUkDocument } from '$lib/server/govUk/govUkDocumentRecord';
import type { WatchedThing } from '$lib/data/news/watchListRules';

const regulatorOrTopicKind = 'regulator_or_topic';

/** A page matches a watched regulator or topic first, by the slugs gov.uk files it under, and then a watched word in its title or summary. */
export function matchGovUkDocument(document: GovUkDocument, watchList: WatchedThing[]): WatchedMatch | null {
	const slugs = new Set([...document.organisations.map((organisation) => organisation.slug), ...document.topicSlugs]);
	const regulator = watchList.find((thing) => thing.kind === regulatorOrTopicKind && slugs.has(thing.value.toLowerCase()));
	if (regulator !== undefined) return { watchedThingId: regulator.id, matchReason: `regulator or topic: ${regulator.value}` };
	return matchWatchedWord(`${document.title} ${document.description}`, watchList);
}

/** The story's note says what kind of page it is and who it is from. */
export function govUkStoryNote(document: GovUkDocument): string {
	const [leadOrganisation] = document.organisations;
	if (leadOrganisation === undefined || leadOrganisation.title === '') return `gov.uk ${document.kind.toLowerCase()}`;
	return `gov.uk ${document.kind.toLowerCase()} from ${leadOrganisation.title}`;
}
