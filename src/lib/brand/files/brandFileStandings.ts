import { brandFileSlots, otherBrandDocumentKey, type BrandFileSlot } from './brandFileSlots';
import type { BrandFile } from './brandFile';

/** One brand file as it stands: the holder's own, else the one it falls back to, else missing. */
export type BrandFileStanding = { slot: BrandFileSlot; own: BrandFile | null; fallback: BrandFile | null };

/** The holder's brand files, slot by slot, and its other brand documents. */
export type BrandFileStandings = { slots: BrandFileStanding[]; otherDocuments: BrandFile[] };

const placedSlots = brandFileSlots.filter(({ key }) => key !== otherBrandDocumentKey);
const placedSlotKeys = new Set(placedSlots.map(({ key }) => key));

/** Every slot with the newest file kept for it, the holder's own over the one it falls back to. */
export function brandFileStandingsOf(own: BrandFile[], fallback: BrandFile[]): BrandFileStandings {
	const slots = placedSlots.map((slot) => ({ slot, own: newestIn(own, slot.key), fallback: newestIn(fallback, slot.key) }));
	return { slots, otherDocuments: own.filter((file) => !isPlaced(file)) };
}

/** The files the holder falls back to that are not placed in a slot. */
export function otherDocumentsOf(files: BrandFile[]): BrandFile[] {
	return files.filter((file) => !isPlaced(file));
}

function isPlaced(file: BrandFile): boolean {
	return file.brandSlot !== null && placedSlotKeys.has(file.brandSlot);
}

function newestIn(files: BrandFile[], slotKey: string): BrandFile | null {
	const kept = files.filter((file) => file.brandSlot === slotKey);
	const newestFirst = [...kept].sort((left, right) => right.recordedAt.localeCompare(left.recordedAt));
	return newestFirst[0] ?? null;
}
