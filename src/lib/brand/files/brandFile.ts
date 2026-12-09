import type { KeptDocument } from '$lib/projectDocuments/projectDocument';

/** A document filed under Brand: which brand file it is, when it is one, and a picture's size as made. */
export type BrandFile = KeptDocument & { brandSlot: string | null; widthPixels: number | null; heightPixels: number | null };
