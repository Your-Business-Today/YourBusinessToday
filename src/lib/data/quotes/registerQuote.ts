import type { QuoteStanding } from './quoteStanding';

/** A company's latest quote as the register lists it: its version, title, filing time and where it stands with the customer. */
export type LatestQuote = { version: number; title: string; filedAt: string; standing: QuoteStanding };

/** A company on the register, with its latest quote, or none when it has no quote yet. */
export type RegisterQuote = { clientId: string; clientName: string; latest: LatestQuote | null };
