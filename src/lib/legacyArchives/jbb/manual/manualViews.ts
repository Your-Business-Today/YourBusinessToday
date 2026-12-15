import { archiveHref } from "../jbbArchiveSite";

/** Which role views a module was published to; the office master always shows every module. */
export type ManualAudience = {
  isForSiteManagers: boolean;
  isForHealthAndSafetyOfficer: boolean;
  isForForemen: boolean;
};

/** A published view of the manual: its name in the address, its label and who it was for. */
export type ManualView = {
  key: string;
  label: string;
  shortLabel: string;
  isFor: (audience: ManualAudience) => boolean;
};

/** The views in the order the tabs showed them. */
export const manualViews: ManualView[] = [
  {
    key: "SiteManager",
    label: "Site Manager view",
    shortLabel: "SM",
    isFor: (audience) => audience.isForSiteManagers,
  },
  {
    key: "HealthAndSafetyOfficer",
    label: "H&S Officer view",
    shortLabel: "H&S",
    isFor: (audience) => audience.isForHealthAndSafetyOfficer,
  },
  {
    key: "Foreman",
    label: "Foreman quick view",
    shortLabel: "Foreman",
    isFor: (audience) => audience.isForForemen,
  },
  {
    key: "Office",
    label: "Office master view",
    shortLabel: "Office",
    isFor: () => true,
  },
];

const roleViews = manualViews.filter(({ key }) => key !== "Office");

/** The view an address names, read without minding case as the portal read it; none when there is no such view. */
export function manualViewNamed(name: string): ManualView | null {
  const lowered = name.toLowerCase();
  return manualViews.find(({ key }) => key.toLowerCase() === lowered) ?? null;
}

/** The role views a module was published to. */
export const manualViewsForAudience = (
  audience: ManualAudience,
): ManualView[] => roleViews.filter((view) => view.isFor(audience));

/** The address of a view in the archive. */
export const manualViewHrefOf = (view: ManualView): string =>
  archiveHref(`/manual/view/${view.key}`);

/** The address of the office master in the archive. */
export const manualHref = archiveHref("/manual");

/** The tabs over the manual's pages, one per view. */
export const manualViewTabs = manualViews.map((view) => ({
  key: view.key,
  label: view.label,
  count: null,
  href: manualViewHrefOf(view),
}));
