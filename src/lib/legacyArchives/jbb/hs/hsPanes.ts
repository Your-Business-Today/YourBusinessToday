import { tabNamedIn } from "$lib/components/workspace/tabOfAddress";
import { archiveHref } from "../jbbArchiveSite";

/** The three panes of a project's H&S page, as the portal named them in its address. */
export const hsPaneKeys = ["audits", "actions", "register"] as const;

/** One of a project's H&S panes. */
export type HsPane = (typeof hsPaneKeys)[number];

const viewQuery = "view";
const defaultPane: HsPane = "audits";
const paneLabels: Record<HsPane, string> = {
  audits: "Audits",
  actions: "Actions",
  register: "Register",
};

/** The pane the address asks for, Audits when it names none the page has. */
export const hsPaneAskedFor = (url: URL): HsPane =>
  tabNamedIn(url, viewQuery, hsPaneKeys, defaultPane);

/** The address of a project's H&S page in the archive. */
export const hsHrefOf = (projectId: string): string =>
  archiveHref(`/projects/${projectId}/hs`);

/** The pane tabs with their counts: every audit, the open corrective actions, everything else on the register. */
export function hsPaneTabsOf(
  projectId: string,
  counts: Record<HsPane, number>,
) {
  const hsHref = hsHrefOf(projectId);
  return hsPaneKeys.map((key) => ({
    key,
    label: paneLabels[key],
    count: counts[key],
    href: key === defaultPane ? hsHref : `${hsHref}?${viewQuery}=${key}`,
  }));
}

/** Each H&S pane by name, for comparing the pane a page shows. */
export const HsPanes = {
  audits: "audits",
  actions: "actions",
  register: "register",
} as const satisfies Record<HsPane, HsPane>;
