import { formatBritishDate } from '$lib/data/britishDate';
import { openFact } from './openFact';
import type { PortalWithProviders } from './portalProviders';

const stillToConfirm = 'the providers its own connections use, such as Microsoft 365, Xero, Dwellant or OneTrace';

/** One portal's own providers with the day they were last checked, or what is still to confirm when none is in force. */
export function portalProvidersLine(portal: PortalWithProviders): string {
	const { providers } = portal;
	if (providers === null) return `${portal.portalName}: ${openFact(stillToConfirm)}`;
	return `${portal.portalName}: ${providers.statement} (last checked ${formatBritishDate(providers.lastCheckedOn)})`;
}
