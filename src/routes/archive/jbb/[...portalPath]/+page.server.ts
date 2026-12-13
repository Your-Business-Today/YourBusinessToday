import { portalPathOf } from '$lib/legacyArchives/jbb/jbbArchiveSite';

/** A screen of the old portal that the archive has not rebuilt yet: it names the screen asked for. */
export const load = ({ url }) => ({ portalPath: portalPathOf(url.pathname) });
