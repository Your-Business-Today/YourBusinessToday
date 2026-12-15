const million = 1_000_000;
const thousand = 1000;
const requiredCover = 5 * million;

const millions = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 });
const pounds = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 });

/** A certificate's public liability limit as the register wrote it: "£5m", "£2.5m", "£750k", "" when none was recorded. */
export function publicLiabilityCoverText(cover: number | null): string {
	if (cover === null) return '';
	if (cover >= million) return `£${millions.format(cover / million)}m`;
	const isWholeThousands = cover >= thousand && cover % thousand === 0;
	if (isWholeThousands) return `£${cover / thousand}k`;
	return `£${pounds.format(cover)}`;
}

/** Whether a recorded limit falls under the £5m the insurer asked of subcontractors on a big job. */
export function isBelowPublicLiabilityRequirement(cover: number | null): boolean {
	if (cover === null) return false;
	return cover < requiredCover;
}

/** A kept limit of indemnity as a number, or null where the certificate's figure was not recorded. */
export function publicLiabilityCoverOf(kept: string | undefined): number | null {
	const text = (kept ?? '').trim();
	if (text === '') return null;
	return Number(text);
}
