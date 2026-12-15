/** Amounts by cost code, codes compared without regard to case as the portal compared them, each kept as first spelled. */
export class CodeSums {
	private readonly sums = new Map<string, { code: string; amount: number }>();

	add(code: string, amount: number): void {
		const key = code.toLowerCase();
		const held = this.sums.get(key);
		if (held === undefined) {
			this.sums.set(key, { code, amount });
			return;
		}
		held.amount += amount;
	}

	amountOf(code: string): number {
		return this.sums.get(code.toLowerCase())?.amount ?? 0;
	}

	has(code: string): boolean {
		return this.sums.has(code.toLowerCase());
	}

	get codes(): string[] {
		return [...this.sums.values()].map(({ code }) => code);
	}

	less(taken: CodeSums): CodeSums {
		const left = this.copy();
		for (const code of taken.codes) left.add(code, -taken.amountOf(code));
		return left;
	}

	copy(): CodeSums {
		const copied = new CodeSums();
		for (const { code, amount } of this.sums.values()) copied.add(code, amount);
		return copied;
	}
}

/** Every code any of the sums holds, each once, as first spelled. */
export function codesAcross(sums: CodeSums[]): string[] {
	const union = new CodeSums();
	for (const each of sums) for (const code of each.codes) union.add(code, 0);
	return union.codes;
}
