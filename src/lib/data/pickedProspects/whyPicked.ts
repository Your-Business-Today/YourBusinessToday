import { formatBritishDate } from '../britishDate';
import { pickedReason, type PickedFigures } from './pickedProspect';

/** The ground a firm was picked from: its postcode district and the territory that holds it; empty where not known. */
export type PickedGround = { outcode: string; territoryName: string };

export const unknownGround: PickedGround = { outcode: '', territoryName: '' };

type Picking = PickedFigures & { pickedAt: string; ground: PickedGround };

function describeGround(ground: PickedGround): string {
	const places = [ground.territoryName, ground.outcode].filter((place) => place !== '');
	return places.length === 0 ? '' : ` from ${places.join(', ')}`;
}

/** Why the firm is on the Pipeline, in one line: "Picked 3 Dec 2026 from Kingston, KT1: £250k cash at bank and 22 staff on its accounts to 31 Mar 2026." */
export function whyPicked(picking: Picking): string {
	return `Picked ${formatBritishDate(picking.pickedAt)}${describeGround(picking.ground)}: ${pickedReason(picking)}`;
}
