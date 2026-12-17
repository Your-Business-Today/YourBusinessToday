/** A filed VAT return as the VAT returns page lists it: its period, what it came to, when it was marked filed and
 * where it stands with HMRC. */
export type ListedVatReturn = { id: string; period: string; net: string; filedAt: string; withHmrc: string };
