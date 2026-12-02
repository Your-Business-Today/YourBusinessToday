import { gatherGovUkNews } from '$lib/server/news/gathering/gatherGovUkNews';
import type { WatchSource } from './watchSource';

export const govUkNewsSourceName = 'gov_uk_news';

/** The gov.uk news, guidance and consultations each organisation's Business News watches for, the night after they are published. */
export const govUkNewsSource: WatchSource = {
	name: govUkNewsSourceName,
	summary: 'reads the gov.uk Search API and files the news, guidance and consultations that match each watch list into Business News',
	run: gatherGovUkNews
};
