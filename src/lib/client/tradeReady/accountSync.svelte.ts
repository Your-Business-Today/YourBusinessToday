import { tradeReadyPaths } from '$lib/data/tradeReady/tradeReadyPaths';
import type { TradeReadyAccount } from '$lib/data/tradeReady/account/tradeReadyAccount';
import type { ChosenLanguage } from './chosenLanguage.svelte';
import type { RememberedTradeReady } from './rememberedTradeReady';
import type { TradeReadyDevice } from './tradeReadyDevice.svelte';

const savingPause = 1500;
const saveAddress = `${tradeReadyPaths.account}?/save`;
const actionHeaders = { 'x-sveltekit-action': 'true' };

/** Keeps a signed-in person's Trade Ready the same on every device, once they have chosen to save it to their account. */
export class AccountSync {
	private lastSaved = '';

	constructor(
		private readonly device: TradeReadyDevice,
		private readonly language: ChosenLanguage
	) {}

	/** Takes the account's save over what this phone held, so the checklist saved on one device comes back on this one. */
	recallFrom(account: TradeReadyAccount | null): void {
		const save = account?.save ?? null;
		if (save === null) return;
		const { saved, language } = save;
		this.device.recall(saved as RememberedTradeReady);
		this.language.code = language;
		this.lastSaved = this.textToSave();
	}

	/** Saves to the account a moment after anything changes, only where the account already holds a save; gives back the cancel. */
	keepSaved(account: TradeReadyAccount | null): (() => void) | undefined {
		const text = this.textToSave();
		const hasSave = (account?.save ?? null) !== null;
		const { hasRecalled } = this.device;
		if (!hasSave || !hasRecalled || text === this.lastSaved) return;
		const timer = setTimeout(() => this.save(text), savingPause);
		return () => clearTimeout(timer);
	}

	private textToSave(): string {
		const { device, language } = this;
		return JSON.stringify({ saved: device.remembered, language: language.code });
	}

	private async save(text: string): Promise<void> {
		const { saved, language } = JSON.parse(text);
		const body = new FormData();
		body.set('saved', JSON.stringify(saved));
		body.set('language', language);
		const response = await fetch(saveAddress, { method: 'POST', body, headers: actionHeaders });
		if (response.ok) this.lastSaved = text;
	}
}
