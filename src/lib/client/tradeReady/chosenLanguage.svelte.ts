import { readStored, writeStored } from '$lib/client/browserStorage';
import { englishLanguage, isLanguage, type Language } from '$lib/data/tradeReady/wording/languages';

const languageStorageKey = 'ybt-trade-ready-language';

/** The language the person picked for Trade Ready, kept on their phone beside their answers. */
export class ChosenLanguage {
	code = $state<Language>(englishLanguage);
	private hasRecalled = false;

	recall(): void {
		const saved = readStored<unknown>('device', languageStorageKey, englishLanguage);
		if (isLanguage(saved)) this.code = saved;
		this.hasRecalled = true;
	}

	remember(): void {
		const { code } = this;
		if (this.hasRecalled) writeStored('device', languageStorageKey, code);
	}
}
