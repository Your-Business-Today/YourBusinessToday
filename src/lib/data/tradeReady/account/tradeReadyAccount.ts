import type { Language } from '../wording/languages';

/** What Trade Ready keeps on an account: what the person's phone held when it last saved, in which language, and when. */
export type TradeReadySave = { saved: Record<string, unknown>; language: Language; savedAt: string };

/** A signed-in person's Trade Ready: who they are, their save if they chose to make one, and whether they asked for reminders. */
export type TradeReadyAccount = { email: string; save: TradeReadySave | null; hasAskedForReminders: boolean };
