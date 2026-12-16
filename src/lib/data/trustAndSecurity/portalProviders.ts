import type { CheckedFactParts } from './checkedFactRules';
import { hasLapsed } from './trustFact';

/** One portal's own providers as YBT's records hold them, read from the systems that portal connects to. */
export type PortalProviders = CheckedFactParts & { projectId: string; statement: string };

/** A client portal the page names, with its providers as recorded, or null while nobody has recorded them. */
export type PortalWithProviders = { projectId: string; portalName: string; providers: PortalProviders | null };

/** A portal's providers as the records hold them, with whether they have lapsed, for the people who keep them. */
export type HeldPortal = PortalWithProviders & { hasLapsed: boolean };

/** The portals as the page may show them today: providers a day past their lapse date are left out, as if never recorded. */
export function portalsInForce(portals: PortalWithProviders[], today: string): PortalWithProviders[] {
	return portals.map((portal) => ({ ...portal, providers: inForce(portal.providers, today) }));
}

export function heldPortals(portals: PortalWithProviders[], today: string): HeldPortal[] {
	return portals.map((portal) => ({ ...portal, hasLapsed: portal.providers !== null && hasLapsed(portal.providers, today) }));
}

function inForce(providers: PortalProviders | null, today: string): PortalProviders | null {
	if (providers === null) return null;
	return hasLapsed(providers, today) ? null : providers;
}
