import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';
import { withAccountHolderSignedIn } from './madeUpSecondSteps';

const accountId = madeUpViewer.id;

const madeUpSave = {
	account_id: accountId,
	saved: { answers: { workingArrangement: 'soleTrader', payBracket: 'from30To50', deduction: 'registered' }, statuses: {} },
	language: 'en',
	saved_at: '2026-12-13T09:30:00Z'
};

const madeUpYesToReminders = { account_id: accountId, has_asked_for_reminders: true, decided_at: '2026-12-13T09:31:00Z' };

/** A free account holder who has not saved Trade Ready to their account yet. */
export function withNothingSaved(): MadeUpData {
	return madeUpTogether(withAccountHolderSignedIn(), { tables: { trade_ready_saves: [], trade_ready_reminder_consents: [] } });
}

/** A free account holder whose checklist is saved to their account and who said yes to reminders. */
export function withSaveAndReminders(): MadeUpData {
	return madeUpTogether(withAccountHolderSignedIn(), { tables: { trade_ready_saves: [madeUpSave], trade_ready_reminder_consents: [madeUpYesToReminders] } });
}
