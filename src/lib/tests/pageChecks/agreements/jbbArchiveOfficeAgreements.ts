import { jbbArchiveProjectTodosAgreement, jbbArchiveTodoAgreement, jbbArchiveTodosAgreement } from './jbbArchiveTodos';
import { jbbArchiveConversationAgreement, jbbArchiveMessagesAgreement } from './jbbArchiveMessages';
import { jbbArchivePoliciesAgreement } from './jbbArchivePolicies';
import { jbbArchiveManualAgreement, jbbArchiveManualModuleAgreement } from './jbbArchiveManual';
import { jbbArchiveManualViewAgreement } from './jbbArchiveManualView';
import { jbbArchiveFormsAgreements } from './jbbArchiveForms';
import { jbbArchiveRightToWorkAgreement, jbbArchiveTrainingAgreement, jbbArchiveWorkstationsAgreement } from './jbbArchiveFormsRegisters';
import { jbbArchiveMarketingAgreement, jbbArchiveStrategiesAgreement, jbbArchiveStrategyAgreement } from './jbbArchiveSales';
import { jbbArchiveCommunicationsAgreements } from './jbbArchiveCommunications';
import { jbbArchiveLeadsAgreements } from './jbbArchiveLeads';
import type { PageAgreement } from './pageAgreement';

/** The old portal's office pages rebuilt over the archive: to-dos, messages, policies, the manual, forms and their registers, sales and communications. */
export const jbbArchiveOfficeAgreements: PageAgreement[] = [
	jbbArchiveTodosAgreement,
	jbbArchiveProjectTodosAgreement,
	jbbArchiveTodoAgreement,
	jbbArchiveMessagesAgreement,
	jbbArchiveConversationAgreement,
	jbbArchivePoliciesAgreement,
	jbbArchiveManualAgreement,
	jbbArchiveManualModuleAgreement,
	jbbArchiveManualViewAgreement,
	...jbbArchiveFormsAgreements,
	jbbArchiveRightToWorkAgreement,
	jbbArchiveTrainingAgreement,
	jbbArchiveWorkstationsAgreement,
	jbbArchiveStrategiesAgreement,
	jbbArchiveStrategyAgreement,
	jbbArchiveMarketingAgreement,
	...jbbArchiveCommunicationsAgreements,
	...jbbArchiveLeadsAgreements
];
