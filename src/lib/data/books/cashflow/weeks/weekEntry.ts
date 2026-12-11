import type { CashflowDirection } from '../cashflowItem';
import type { CashflowGroup } from './cashflowGroups';

/** One sum of money the weekly grid expects on a day: where it comes from, which way, how much, its group and its cost centre. */
export type WeekEntry = { day: string; source: string; direction: CashflowDirection; amount: number; group: CashflowGroup; costCentreId: string | null };

/** The days the grid covers, first and last. */
export type WeeksSpan = { firstDay: string; lastDay: string };

export const isWithin = (span: WeeksSpan) => (entry: { day: string }) => entry.day >= span.firstDay && entry.day <= span.lastDay;
