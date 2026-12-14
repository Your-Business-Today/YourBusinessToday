import type { Trade } from '../checklistAnswers';

export type TradeExpenseId =
	| 'plantHire'
	| 'plantCards'
	| 'groundConsumables'
	| 'testEquipment'
	| 'schemeFees'
	| 'wiringRegulations'
	| 'gasSafe'
	| 'plumbingTools'
	| 'fittings'
	| 'mixers'
	| 'finishingTools'
	| 'beads'
	| 'saws'
	| 'nailGun'
	| 'jigs'
	| 'brickTools'
	| 'brickMixers'
	| 'cutterBlades'
	| 'brushes'
	| 'dustSheets'
	| 'decoratorAccess'
	| 'harness'
	| 'roofAccess'
	| 'torchOn';

/** What each trade can usually claim beyond what every trade can. */
export const tradeExpenses: Record<Trade, TradeExpenseId[]> = {
	groundworker: ['plantHire', 'plantCards', 'groundConsumables'],
	electrician: ['testEquipment', 'schemeFees', 'wiringRegulations'],
	plumber: ['gasSafe', 'plumbingTools', 'fittings'],
	plasterer: ['mixers', 'finishingTools', 'beads'],
	carpenter: ['saws', 'nailGun', 'jigs'],
	bricklayer: ['brickTools', 'brickMixers', 'cutterBlades'],
	decorator: ['brushes', 'dustSheets', 'decoratorAccess'],
	roofer: ['harness', 'roofAccess', 'torchOn'],
	other: []
};
