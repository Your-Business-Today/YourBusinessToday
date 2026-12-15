import { brainCheckRequest } from '$lib/data/personRequests';

/** The words of the brain's Check tab. */
export const checkTabWords = {
	nothingOpen: `Nothing is open: 0 candidates. Ask your Claude to "${brainCheckRequest}" after it files more.`,
	reason: 'Why it is right as it is',
	keep: 'Keep as it is',
	settling: `Ask your Claude to "${brainCheckRequest}" to revise, fold or retire these with you, or keep one as it is here.`
} as const;

/** How many candidates the check finds open. */
export function openCandidatesSentence(openCount: number): string {
	return openCount === 1 ? '1 candidate open.' : `${openCount} candidates open.`;
}
