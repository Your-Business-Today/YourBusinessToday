import { documentOwnerKinds, type DocumentOwner } from './documentOwner';
import type { KeptDocument } from './projectDocument';

/** A document someone can reach, with the name of the product or organisation it belongs to. */
export type ReachableDocument = KeptDocument & { ownerName: string };

/** One owner's documents as the Documents page lists them beside the picked organisation's own. */
export type DocumentHolding = { owner: DocumentOwner; ownerName: string; documents: KeptDocument[] };

const ownerKindOrder = [documentOwnerKinds.organisation, documentOwnerKinds.project];

/** The documents gathered by the owner each belongs to, organisations before products, each by name, the page's own owner left out. */
export function documentHoldingsOf(documents: ReachableDocument[], pageOwner: DocumentOwner): DocumentHolding[] {
	const holdings: DocumentHolding[] = [];
	for (const document of documents) {
		if (isSameOwner(document.owner, pageOwner)) continue;
		placeInHolding(holdings, document);
	}
	return holdings.sort(byKindThenName);
}

function placeInHolding(holdings: DocumentHolding[], { ownerName, ...document }: ReachableDocument): void {
	const holding = holdings.find((candidate) => isSameOwner(candidate.owner, document.owner));
	if (holding !== undefined) return void holding.documents.push(document);
	holdings.push({ owner: document.owner, ownerName, documents: [document] });
}

function isSameOwner(left: DocumentOwner, right: DocumentOwner): boolean {
	return left.kind === right.kind && left.id === right.id;
}

function byKindThenName(left: DocumentHolding, right: DocumentHolding): number {
	const kindDifference = kindRankOf(left.owner) - kindRankOf(right.owner);
	if (kindDifference !== 0) return kindDifference;
	return left.ownerName.localeCompare(right.ownerName);
}

function kindRankOf(owner: DocumentOwner): number {
	return ownerKindOrder.indexOf(owner.kind);
}
