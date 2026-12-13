import type { NoWorkMonths, StatementEntry } from '$lib/data/tradeReady/statements/statementEntry';
import { noWorkKey } from '$lib/data/tradeReady/statements/statementEntry';
import type { RememberedStatements } from './rememberedTradeReady';

/** The CIS statements logged this tax year, kept on the person's own device. */
export class StatementsOnDevice {
	entries = $state<StatementEntry[]>([]);
	noWork = $state<NoWorkMonths>({});

	recall(remembered: RememberedStatements): void {
		this.entries = [...remembered.entries];
		this.noWork = { ...remembered.noWork };
	}

	get remembered(): RememberedStatements {
		const { entries, noWork } = this;
		return { entries, noWork };
	}

	log(entry: StatementEntry): void {
		this.entries = [...this.entries, entry];
	}

	remove(index: number): void {
		this.entries = this.entries.filter((_, entryIndex) => entryIndex !== index);
	}

	markNoWork(contractor: string, taxMonth: number): void {
		this.noWork = { ...this.noWork, [noWorkKey(contractor, taxMonth)]: true };
	}
}
