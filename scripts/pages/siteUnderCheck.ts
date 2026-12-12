import { chromium, type Browser } from 'playwright';
import { createServer } from 'vite';
import type { AddressInfo } from 'node:net';
import { startStandInSupabase, type StandInSupabase } from '$lib/tests/pageChecks/standIn/standInSupabase';

/** The real site, served on this machine alone and reading a stand-in Supabase, with a browser to open it in. */
export type SiteUnderCheck = {
	address: string;
	standIn: StandInSupabase;
	browser: Browser;
	close: () => Promise<void>;
};

/** What opening the site is refused with on a machine that has no browser to open it in. */
export const noBrowserHere = new Error('This machine has no Chromium for Playwright to open.');

const thisMachineOnly = '127.0.0.1';
const anyFreePort = 0;

/** The site is the development server, so it serves the working folder as it stands and needs no build. */
export async function openSiteUnderCheck(): Promise<SiteUnderCheck> {
	const browser = await chromium.launch().catch(() => Promise.reject(noBrowserHere));
	const standIn = await startStandInSupabase();
	pointTheSiteAt(standIn.address);
	const site = await createServer({ server: { host: thisMachineOnly, port: anyFreePort }, logLevel: 'error' });
	await site.listen();
	const { port } = site.httpServer?.address() as AddressInfo;
	const close = async () => {
		await browser.close();
		await site.close();
		await standIn.close();
	};
	return { address: `http://${thisMachineOnly}:${port}`, standIn, browser, close };
}

/** Whatever the machine's own settings name, the site under check reads the stand-in and holds no real key. */
function pointTheSiteAt(standInAddress: string): void {
	const { env } = process;
	env.PUBLIC_SUPABASE_URL = standInAddress;
	env.PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'stand-in-publishable-key';
	env.SUPABASE_SECRET_KEY = 'stand-in-secret-key';
}
