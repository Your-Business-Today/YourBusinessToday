/** The periods the client's signed Schedule 4 (Exit and Continuity) gives, each read from its own words. */
export type ExitTerms = { selfServiceExportDays: number; finalExportBusinessDays: number; deletionDaysAfterExport: number };

const termWordings: Record<keyof ExitTerms, RegExp> = {
	selfServiceExportDays: /available to the Client's authorised administrator for (\d+) days after the Run service ends/,
	finalExportBusinessDays: /Within (\d+) Business Days of the end of the Run service/,
	deletionDaysAfterExport: /within (\d+) days after the final export is delivered/
};

const termNames: Record<keyof ExitTerms, string> = {
	selfServiceExportDays: 'how long the self-service export stays open (section 2.3)',
	finalExportBusinessDays: 'when the final export is due (section 3.1)',
	deletionDaysAfterExport: 'when the data is deleted (section 3.3)'
};

/** The periods read from the signed schedule's text, or the sentence naming the one its words do not give. */
export function readExitTerms(signedSchedule: string): ExitTerms | string {
	const terms: Partial<ExitTerms> = {};
	for (const name of Object.keys(termWordings) as (keyof ExitTerms)[]) {
		const found = termWordings[name].exec(signedSchedule);
		if (found === null) return `The signed Schedule 4 does not say ${termNames[name]} in the words this reads, so the dates are not worked out.`;
		terms[name] = Number(found[1]);
	}
	return terms as ExitTerms;
}
