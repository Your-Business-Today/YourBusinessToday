import { familyNameOf, familyPlaceOf } from './manualWords';
import type { ArchivedManualModule } from './archivedManualModule';

/** A family of modules under its heading. */
export type ManualFamily = { family: string; name: string; modules: ArchivedManualModule[] };

/** Modules family by family in the manual's order, then by code. */
export function modulesInManualOrder(modules: ArchivedManualModule[]): ArchivedManualModule[] {
	return [...modules].sort((one, other) => familyPlaceOf(one.family) - familyPlaceOf(other.family) || one.code.localeCompare(other.code));
}

/** Modules grouped under their family's heading, in the order given. */
export function familiesOf(modules: ArchivedManualModule[]): ManualFamily[] {
	const families = new Map<string, ArchivedManualModule[]>();
	for (const module of modules) families.set(module.family, [...(families.get(module.family) ?? []), module]);
	return [...families].map(([family, inFamily]) => ({ family, name: familyNameOf(family), modules: inFamily }));
}
