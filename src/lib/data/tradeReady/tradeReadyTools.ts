import type { ToolKey } from './wording/shellWordingType';
import { tradeReadyPaths } from './tradeReadyPaths';

export type TradeReadyTool = { key: ToolKey; path: string };

export const tradeReadyTools: TradeReadyTool[] = [
	{ key: 'refundCheck', path: tradeReadyPaths.refundCheck },
	{ key: 'checklist', path: tradeReadyPaths.checklist },
	{ key: 'expenses', path: tradeReadyPaths.expenses },
	{ key: 'grossStatus', path: tradeReadyPaths.grossStatus },
	{ key: 'makingTaxDigital', path: tradeReadyPaths.makingTaxDigital },
	{ key: 'invoice', path: tradeReadyPaths.invoice },
	{ key: 'statements', path: tradeReadyPaths.statements },
	{ key: 'setUp', path: tradeReadyPaths.setUp },
	{ key: 'keyDates', path: tradeReadyPaths.keyDates },
	{ key: 'whoToCall', path: tradeReadyPaths.whoToCall },
	{ key: 'account', path: tradeReadyPaths.account }
];
