import { roundedToPence } from '../labour/labourFigures';

/** A total dealt out in proportion to weights to the penny, the last share taking what rounding left over. */
export function proportionalShares(total: number, weights: number[]): number[] {
	const weightSum = weights.reduce((sum, weight) => sum + weight, 0);
	let dealt = 0;
	return weights.map((weight, index) => {
		const isLast = index === weights.length - 1;
		const share = isLast ? total - dealt : roundedToPence((total * weight) / weightSum);
		dealt += share;
		return share;
	});
}
