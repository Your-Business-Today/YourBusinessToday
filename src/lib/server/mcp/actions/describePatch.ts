import { formatBritishDate } from '$lib/data/britishDate';
import type { Patch } from '$lib/server/patches/patchRecord';
import type { PatchWithCentre } from '$lib/server/patches/listPatchesWithCentres';

export const noSuchPatch = 'No territory has that id. Call list_patches to see them.';

export function describePatchList(patches: PatchWithCentre[]): string {
	if (patches.length === 0) return 'No territories yet — create_patch starts one from its postcode districts.';
	return patches.map(describePatchLine).join('\n');
}

function describePatchLine(patch: PatchWithCentre): string {
	return [
		`${patch.name} — districts ${patch.outcodes.join(' ')}`,
		`worked by ${patch.ownerName}`,
		`id ${patch.id}`
	].join(' — ');
}

export function describePatchInFull(patch: Patch, ownerName: string): string {
	const { sicCodes, outcodes } = patch;
	return [
		`${patch.name} — id ${patch.id}`,
		`Postcode districts: ${outcodes.join(', ')}`,
		sicCodes.length === 0 ? 'Every SIC code' : `SIC codes: ${sicCodes.join(', ')}`,
		`Worked by ${ownerName}, since ${formatBritishDate(patch.createdAt)}`,
		`Map: /clients/patches/${patch.id}`
	].join('\n');
}
