import { accountsFiledSource } from './accountsFiledSource';
import { azureClientCostsSource } from './azureClientCostsSource';
import { bankFeedsSource } from './bankFeedsSource';
import { billingSchedulesSource } from './billingSchedulesSource';
import { cashScreensSource } from './cashScreensSource';
import { cashflowSnapshotsSource } from './cashflowSnapshotsSource';
import { chatbotRecordKeepingSource } from './chatbotRecordKeepingSource';
import { companyDatesSource } from './companyDatesSource';
import { deadlineWarningsSource } from './deadlineWarningsSource';
import { connectorSelfCheckSource } from './connectorSelfCheckSource';
import { deployWindowsSource } from './deployWindowsSource';
import { filingsSource } from './filingsSource';
import { fillTerritoriesSource } from './fillTerritoriesSource';
import { foodHygieneSource } from './foodHygieneSource';
import { gazetteNoticesSource } from './gazetteNoticesSource';
import { geocodeRegisterSource } from './geocodeRegisterSource';
import { govUkNewsSource } from './govUkNewsSource';
import { heartbeatSource } from './heartbeatSource';
import { prospectPickingSource } from './prospectPickingSource';
import { approachSendingSource } from './approachSendingSource';
import { serviceEndConfirmationsSource } from './serviceEndConfirmationsSource';
import { preOnboardingSource } from './preOnboardingSource';
import { publicTendersSource } from './publicTendersSource';
import { registerWatchSource } from './registerWatchSource';
import { salesScoreboardSource } from './salesScoreboardSource';
import { tradingPlacesSource } from './tradingPlacesSource';
import { trustFactsSource } from './trustFactsSource';
import { watchedCompanyFilingsSource } from './watchedCompanyFilingsSource';
import { websiteChecksSource } from './websiteChecksSource';
import type { WatchSource } from './watchSource';

/** Every watcher the cron door knows by name; a name not here is refused. */
export const watchSources: WatchSource[] = [heartbeatSource, geocodeRegisterSource, foodHygieneSource, accountsFiledSource, gazetteNoticesSource, registerWatchSource, filingsSource, deployWindowsSource, connectorSelfCheckSource, billingSchedulesSource, bankFeedsSource, azureClientCostsSource, cashScreensSource, fillTerritoriesSource, tradingPlacesSource, chatbotRecordKeepingSource, websiteChecksSource, prospectPickingSource, approachSendingSource, serviceEndConfirmationsSource, preOnboardingSource, salesScoreboardSource, govUkNewsSource, publicTendersSource, watchedCompanyFilingsSource, trustFactsSource, companyDatesSource, deadlineWarningsSource, cashflowSnapshotsSource];

/** The watcher a request names, or null: the one value the door accepts from outside is checked against this list. */
export function validateWatchSourceName(name: string): WatchSource | null {
	return watchSources.find((source) => source.name === name) ?? null;
}
