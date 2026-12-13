import { getContext, setContext } from 'svelte';
import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import type { TradeReadyWording } from '$lib/data/tradeReady/wording/tradeReadyWording';
import type { TradeReadyDevice } from './tradeReadyDevice.svelte';

export type TradeReadyContext = {
	device: TradeReadyDevice;
	rules: TaxYearRules;
	readonly wording: TradeReadyWording;
};

const contextKey = Symbol('tradeReady');

export function provideTradeReady(context: TradeReadyContext): void {
	setContext(contextKey, context);
}

export function tradeReady(): TradeReadyContext {
	return getContext<TradeReadyContext>(contextKey);
}
