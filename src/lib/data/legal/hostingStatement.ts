/**
 * Where YBT's own site and the client portals run, stated once for every public page that says it, so the pages
 * cannot drift apart. The Jewel portals still run in Jewel's own Azure (James, 13 Dec 2026), so a portal's Azure is
 * held by YBT or by the client, as its order names. Every portal database is in North Europe with geo-redundant
 * backups (read in the Azure portal by Jeremy, 14 Dec 2026), so no page may say portal data is in the UK.
 */
export const siteHosting = 'yourbusiness.today runs on Supabase and Vercel in London.';

export const portalHosting =
	'Client portals run on Microsoft Azure, in a subscription held by YBT or by the client, in Microsoft’s North Europe region (Ireland), with backups copied to a second region in the European Union.';
