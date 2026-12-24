/**
 * Where YBT's own site and the client portals run, stated once for every public page that says it, so the pages
 * cannot drift apart. The Jewel portals still run in Jewel's own Azure (James, 13 Dec 2026), so a portal's Azure is
 * held by YBT or by the client, as its order names. The Jewel portals' databases are in North Europe with
 * geo-redundant backups (read in the Azure portal by Jeremy, 14 Dec 2026) and ConservAqua's is set up in UK South (its
 * own infra/azure-target.env, 24 Dec 2026), so no page may say every portal is in Ireland, or that portal data is in the UK.
 */
export const siteHosting = 'yourbusiness.today runs on Supabase and Vercel in London.';

export const portalRegions = 'Microsoft’s North Europe region (Ireland) or its UK South region (London)';

export const portalBackupRegions = 'a second region, in the European Union for a portal in Ireland and in the UK for a portal in London';

export const portalHosting = `Client portals run on Microsoft Azure, in a subscription held by YBT or by the client, in ${portalRegions}. Backups are copied to ${portalBackupRegions}.`;
