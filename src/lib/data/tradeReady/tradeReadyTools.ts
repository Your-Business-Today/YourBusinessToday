import type { ToolKey } from './wording/shellWordingType';
import { tradeReadyPaths } from './tradeReadyPaths';

export type TradeReadyTool = { key: ToolKey; path: string };

export const tradeReadyTools: TradeReadyTool[] = [
	{ key: 'refundCheck', path: tradeReadyPaths.refundCheck },
	{ key: 'checklist', path: tradeReadyPaths.checklist },
	{ key: 'expenses', path: tradeReadyPaths.expenses }
];
