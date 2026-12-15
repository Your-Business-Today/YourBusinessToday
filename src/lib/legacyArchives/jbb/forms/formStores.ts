import { restrictedFileStores } from './formCatalogue';

const storeNames = ['General', 'RightToWork', 'PayrollStarters', 'HealthAndSafety'];

/** The store a kept upload sat in, by the number the portal saved. */
export function storeNameOf(storeNumber: string): string {
	return storeNames[Number(storeNumber)] ?? storeNames[0];
}

/** Whether the archive may open a file kept in this store: never one the portal held for its restricted readers. */
export function isOpenableStore(storeName: string): boolean {
	return !restrictedFileStores.includes(storeName);
}
