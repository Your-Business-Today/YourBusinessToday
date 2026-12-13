/** One row of a made-up table, as the database would answer it, with anything it embeds already inside it. */
export type MadeUpRow = Record<string, unknown>;

/** Everything the stand-in database holds for one visit to a page: its tables by name, what its functions answer, and any stored text files by bucket and path. */
export type MadeUpData = {
	tables: Record<string, MadeUpRow[]>;
	functions: Record<string, unknown>;
	storedTexts?: Record<string, string>;
};

export const nothingMadeUp: MadeUpData = { tables: {}, functions: {} };

/** Several made-up worlds as one: a later one's table or function takes the place of an earlier one's of the same name. */
export function madeUpTogether(...worlds: Partial<MadeUpData>[]): MadeUpData {
	return {
		tables: Object.assign({}, ...worlds.map(({ tables }) => tables ?? {})),
		functions: Object.assign({}, ...worlds.map(({ functions }) => functions ?? {})),
		storedTexts: Object.assign({}, ...worlds.map(({ storedTexts }) => storedTexts ?? {}))
	};
}
