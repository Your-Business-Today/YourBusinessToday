/** Where businesses swap skills: the board of open ads, and each ad with its offers. */
export const skillSwapsPath = '/businesses/swaps';
export const skillSwapsLabel = 'Skill swap';

export function skillSwapHref(adId: string): string {
	return `${skillSwapsPath}/${adId}`;
}
