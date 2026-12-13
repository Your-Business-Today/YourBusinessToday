import { getContext, setContext } from 'svelte';
import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import type { Language } from '$lib/data/tradeReady/wording/languages';
import type { TradeReadyWording } from '$lib/data/tradeReady/wording/tradeReadyWording';
import type { TradeReadyDevice } from './tradeReadyDevice.svelte';

export type TradeReadyContext = {
	device: TradeReadyDevice;
	rules: TaxYearRules;
	readonly wording: TradeReadyWording;
	readonly language: Language;
};

const contextKey = Symbol('tradeReady');

export function provideTradeReady(context: TradeReadyContext): void {
	setContext(contextKey, context);
}

export function tradeReady(): TradeReadyContext {
	return getContext<TradeReadyContext>(contextKey);
}
