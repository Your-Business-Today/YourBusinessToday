import { accountsFiledSource } from './accountsFiledSource';
import { azureClientCostsSource } from './azureClientCostsSource';
import { bankFeedsSource } from './bankFeedsSource';
import { billingSchedulesSource } from './billingSchedulesSource';
import { callAlertsSource } from './callAlertsSource';
import { callArchiveSource } from './callArchiveSource';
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
import { morningBriefsSource } from './morningBriefsSource';
import { prospectPickingSource } from './prospectPickingSource';
import { approachSendingSource } from './approachSendingSource';
import { serviceEndConfirmationsSource } from './serviceEndConfirmationsSource';
import { preOnboardingSource } from './preOnboardingSource';
import { reviewTextsSource } from './reviewTextsSource';
import { publicTendersSource } from './publicTendersSource';
import { registerWatchSource } from './registerWatchSource';
import { salesScoreboardSource } from './salesScoreboardSource';
import { tradingPlacesSource } from './tradingPlacesSource';
import { tradeReadyRemindersSource } from './tradeReadyRemindersSource';
import { trustFactsSource } from './trustFactsSource';
import { watchedCompanyFilingsSource } from './watchedCompanyFilingsSource';
import { websiteChecksSource } from './websiteChecksSource';
import { pickMoreNowSource } from '$lib/server/pickedProspects/pickMoreNowSource';
import { resolveRecordWatchSource } from './recordWatchSources';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { WatchSource } from './watchSource';

/** Every watcher the cron door knows by name; a name not here is refused. */
export const watchSources: WatchSource[] = [heartbeatSource, geocodeRegisterSource, foodHygieneSource, accountsFiledSource, gazetteNoticesSource, registerWatchSource, filingsSource, deployWindowsSource, connectorSelfCheckSource, billingSchedulesSource, bankFeedsSource, azureClientCostsSource, cashScreensSource, fillTerritoriesSource, tradingPlacesSource, chatbotRecordKeepingSource, websiteChecksSource, prospectPickingSource, approachSendingSource, serviceEndConfirmationsSource, preOnboardingSource, salesScoreboardSource, morningBriefsSource, govUkNewsSource, publicTendersSource, watchedCompanyFilingsSource, trustFactsSource, companyDatesSource, deadlineWarningsSource, cashflowSnapshotsSource, tradeReadyRemindersSource, pickMoreNowSource, callArchiveSource, callAlertsSource, reviewTextsSource];

/** The watcher a request names, or null: the one value the door accepts from outside is checked against this list. */
export function validateWatchSourceName(name: string): WatchSource | null {
	return watchSources.find((source) => source.name === name) ?? null;
}

/** The watcher a knock names: one of the named watchers, or one started for a single record, such as a territory's pull. */
export async function resolveWatchSource(supabase: SupabaseClient, name: string): Promise<WatchSource | null> {
	return validateWatchSourceName(name) ?? resolveRecordWatchSource(supabase, name);
}
