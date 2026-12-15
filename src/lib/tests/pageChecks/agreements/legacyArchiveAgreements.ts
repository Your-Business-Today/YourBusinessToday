import { jbbArchiveComplianceAgreement, jbbArchiveEmergencyContactsAgreement } from './jbbArchiveCompliance';
import { jbbArchiveHomeAgreement, jbbArchiveNotYetAgreement } from './jbbArchive';
import { jbbArchiveProjectSettingsAgreement, jbbArchiveProjectsAgreement } from './jbbArchiveProjects';
import {
	jbbArchiveGeneralRegisterAgreement,
	jbbArchiveRequestAgreement,
	jbbArchiveRfiRegisterAgreement,
	jbbArchiveRfisAgreement
} from './jbbArchiveRequests';
import { jbbArchiveProgressAgreement, jbbArchiveSiteNotesAgreement, jbbArchiveSitePhotosAgreement } from './jbbArchiveProgress';
import { jbbArchiveContractorsReportAgreement, jbbArchiveContractorsReportsAgreement } from './jbbArchiveContractorsReports';
import { jbbArchiveProjectLabourAgreement, jbbArchiveWorkersAgreement } from './jbbArchiveLabour';
import { jbbArchiveLabourOverviewAgreement, jbbArchiveWeekPlannerAgreement } from './jbbArchiveLabourCompany';
import { jbbArchivePaymentCertificatesAgreement, jbbArchiveValuationAgreement } from './jbbArchiveValuations';
import { jbbArchiveFinancialsAgreement } from './jbbArchiveFinancials';
import { jbbArchiveProfitSummaryAgreement } from './jbbArchiveProfitSummary';
import { jbbArchiveProjectCashflowAgreement } from './jbbArchiveProjectCashflow';
import { jbbArchiveVariationAgreement, jbbArchiveVariationsAgreement } from './jbbArchiveVariations';
import { jbbArchiveArchitectInstructionsAgreement, jbbArchiveSiteInstructionsAgreement } from './jbbArchiveInstructions';
import { jbbArchiveBidPackageAgreement, jbbArchiveBidPackagesAgreement } from './jbbArchiveBidPackages';
import { jbbArchiveReconciliationAuditAgreement } from './jbbArchiveFinance';
import { jbbArchiveWeeklyCashflowAsAtAgreement } from './jbbArchiveWeeklyCashflow';
import { jbbArchivePurchaseOrderAgreement, jbbArchiveWorkOrdersAgreement } from './jbbArchiveWorkOrders';
import { jbbArchiveBoqAgreement, jbbArchiveCostCodesAgreement, jbbArchiveInventoryAgreement, jbbArchiveRateLibraryAgreement } from './jbbArchiveStock';
import { jbbArchiveCompanyCalendarAgreement, jbbArchiveProjectActivityAgreement, jbbArchiveProjectCalendarAgreement, jbbArchiveUsefulInformationAgreement } from './jbbArchiveActivity';
import { legacyDataAgreement, legacyDataRowAgreement, legacyDataTableAgreement } from './legacyData';
import { legacyDataFilesAgreement, legacyDataSqlFileAgreement } from './legacyDataFiles';
import { jbbArchiveProjectTodosAgreement, jbbArchiveTodoAgreement, jbbArchiveTodosAgreement } from './jbbArchiveTodos';
import { jbbArchiveConversationAgreement, jbbArchiveMessagesAgreement } from './jbbArchiveMessages';
import type { PageAgreement } from './pageAgreement';
import { jbbArchiveDefectAgreement, jbbArchiveDefectsAgreement } from './jbbArchiveDefects';
import { jbbArchiveBuildingControlAgreement, jbbArchiveInspectionAgreement } from './jbbArchiveBuildingControl';
import { jbbArchiveHsAgreement, jbbArchiveHsAuditAgreement } from './jbbArchiveHs';
import { jbbArchiveRightToWorkAgreement, jbbArchiveTrainingAgreement, jbbArchiveWorkstationsAgreement } from './jbbArchiveFormsRegisters';
import { jbbArchiveFormsAgreements } from './jbbArchiveForms';
import { jbbArchiveMarketingAgreement, jbbArchiveStrategiesAgreement, jbbArchiveStrategyAgreement } from './jbbArchiveSales';
import { jbbArchiveCommunicationsAgreements } from './jbbArchiveCommunications';
import { jbbArchivePoliciesAgreement } from './jbbArchivePolicies';
import { jbbArchiveManualAgreement, jbbArchiveManualModuleAgreement } from './jbbArchiveManual';
import { jbbArchiveManualViewAgreement } from './jbbArchiveManualView';

/** The pages that read an old system's archive: its raw tables and files, and the old portal rebuilt over them. */
export const legacyArchiveAgreements: PageAgreement[] = [
	legacyDataAgreement,
	legacyDataTableAgreement,
	legacyDataRowAgreement,
	legacyDataFilesAgreement,
	legacyDataSqlFileAgreement,
	jbbArchiveHomeAgreement,
	jbbArchiveNotYetAgreement,
	jbbArchiveProjectsAgreement,
	jbbArchiveProjectSettingsAgreement,
	jbbArchiveRfiRegisterAgreement,
	jbbArchiveGeneralRegisterAgreement,
	jbbArchiveRequestAgreement,
	jbbArchiveRfisAgreement,
	jbbArchiveProgressAgreement,
	jbbArchiveContractorsReportsAgreement,
	jbbArchiveContractorsReportAgreement,
	jbbArchiveSiteNotesAgreement,
	jbbArchiveSitePhotosAgreement,
	jbbArchiveWorkersAgreement,
	jbbArchiveProjectLabourAgreement,
	jbbArchiveLabourOverviewAgreement,
	jbbArchiveWeekPlannerAgreement,
	jbbArchiveComplianceAgreement,
	jbbArchiveEmergencyContactsAgreement,
	jbbArchiveRightToWorkAgreement,
	jbbArchiveTrainingAgreement,
	jbbArchiveWorkstationsAgreement,
	jbbArchiveValuationAgreement,
	jbbArchivePaymentCertificatesAgreement,
	jbbArchiveReconciliationAuditAgreement,
	jbbArchiveWeeklyCashflowAsAtAgreement,
	jbbArchiveFinancialsAgreement,
	jbbArchiveProfitSummaryAgreement,
	jbbArchiveProjectCashflowAgreement,
	jbbArchiveWorkOrdersAgreement,
	jbbArchivePurchaseOrderAgreement,
	jbbArchiveBoqAgreement,
	jbbArchiveInventoryAgreement,
	jbbArchiveCostCodesAgreement,
	jbbArchiveRateLibraryAgreement,
	jbbArchiveBidPackagesAgreement,
	jbbArchiveVariationsAgreement,
	jbbArchiveVariationAgreement,
	jbbArchiveArchitectInstructionsAgreement,
	jbbArchiveSiteInstructionsAgreement,
	jbbArchiveBidPackageAgreement,
	jbbArchiveProjectActivityAgreement,
	jbbArchiveProjectCalendarAgreement,
	jbbArchiveCompanyCalendarAgreement,
	jbbArchiveTodosAgreement,
	jbbArchiveProjectTodosAgreement,
	jbbArchiveTodoAgreement,
	jbbArchiveMessagesAgreement,
	jbbArchiveConversationAgreement,
	jbbArchivePoliciesAgreement,
	jbbArchiveManualAgreement,
	jbbArchiveManualModuleAgreement,
	jbbArchiveManualViewAgreement,
	jbbArchiveUsefulInformationAgreement,
	jbbArchiveDefectsAgreement,
	jbbArchiveDefectAgreement,
	jbbArchiveBuildingControlAgreement,
	jbbArchiveInspectionAgreement,
	jbbArchiveHsAgreement,
	jbbArchiveHsAuditAgreement,
	...jbbArchiveFormsAgreements,
	jbbArchiveStrategiesAgreement,
	jbbArchiveStrategyAgreement,
	jbbArchiveMarketingAgreement,
	...jbbArchiveCommunicationsAgreements
];
