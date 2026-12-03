/** Words that mark a value as being about someone's private life, grouped by what they are about. */
const privateLifeTopics: Record<string, RegExp> = {
	health: /\b(illness|cancer|diagnos(is|ed)|disabilit(y|ies)|mental health|depression|pregnan(t|cy)|medical condition)\b/i,
	politics: /\b(labour party|conservative party|liberal democrats?|lib dems?|reform uk|green party|snp member|political party)\b/i,
	religion: /\b(church|mosque|synagogue|temple|religio(n|us)|faith|christian|muslim|jewish|hindu|sikh|buddhist)\b/i,
	'union membership': /\b(trade union|union member)\b/i,
	family: /\b(wife|husband|married|divorced?|my (kids|children|son|daughter)|father of|mother of|parent of)\b/i,
	'private life': /\b(sexual orientation|sexuality|gay|lesbian|bisexual|transgender|ethnicity|criminal record)\b/i
};

/** What the value is about, when it is not business capacity; null when it may be kept. */
export function privateLifeTopicOf(value: string): string | null {
	const topic = Object.entries(privateLifeTopics).find(([, pattern]) => pattern.test(value));
	if (topic === undefined) return null;
	return topic[0];
}

/** The refusal for a field that reads as private life, naming the field and what it is about. */
export function privateLifeRefusal(field: string, topic: string): string {
	return `${field} reads as being about ${topic}, which is never kept: only what someone does in a business capacity is.`;
}
