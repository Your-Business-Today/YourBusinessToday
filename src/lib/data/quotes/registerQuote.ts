/** A company on the register, with its latest quote's version, title and filing time, or none when it has no quote yet. */
export type RegisterQuote = { clientId: string; clientName: string; latest: { version: number; title: string; filedAt: string } | null };
