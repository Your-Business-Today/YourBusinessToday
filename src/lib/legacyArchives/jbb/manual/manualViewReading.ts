import {
  hasPublishedVersion,
  modulesInManualOrder,
  type ArchivedManualModule,
} from "./archivedManualModule";
import { ManualStatuses } from "./manualWords";
import type { ManualView } from "./manualViews";

/** The modules a view showed: approved at least once, not retired and published to the view, in the manual's order. */
export function modulesReadIn(
  view: ManualView,
  modules: ArchivedManualModule[],
): ArchivedManualModule[] {
  const shown = modules.filter(
    (module) =>
      hasPublishedVersion(module) &&
      module.statusNumber !== ManualStatuses.retired &&
      view.isFor(module.audience),
  );
  return modulesInManualOrder(shown);
}
