import { jbbArchiveComplianceAgreement, jbbArchiveEmergencyContactsAgreement } from './jbbArchiveCompliance';
import { jbbArchiveArchitectsAgreement, jbbArchiveClientsAgreement, jbbArchiveDirectoryAgreement, jbbArchiveFirmAgreement } from './jbbArchiveDirectory';
import { jbbArchiveHomeAgreement, jbbArchiveNotYetAgreement } from './jbbArchive';
import { jbbArchiveProjectSettingsAgreement, jbbArchiveProjectsAgreement } from './jbbArchiveProjects';
import { jbbArchiveGeneralRegisterAgreement, jbbArchiveRequestAgreement, jbbArchiveRfiRegisterAgreement, jbbArchiveRfisAgreement } from './jbbArchiveRequests';
import { jbbArchiveProgressAgreement, jbbArchiveSiteNotesAgreement, jbbArchiveSitePhotosAgreement } from './jbbArchiveProgress';
import { jbbArchiveProgrammeAgreement } from './jbbArchiveProgramme';
import { jbbArchiveContractorsReportAgreement, jbbArchiveContractorsReportsAgreement } from './jbbArchiveContractorsReports';
import { jbbArchiveProjectLabourAgreement, jbbArchiveWorkersAgreement } from './jbbArchiveLabour';
import { jbbArchiveLabourOverviewAgreement, jbbArchiveWeekPlannerAgreement } from './jbbArchiveLabourCompany';
import { jbbArchivePaymentCertificatesAgreement, jbbArchiveValuationAgreement } from './jbbArchiveValuations';
import { jbbArchiveFinancialsAgreement } from './jbbArchiveFinancials';
import { jbbArchiveProfitSummaryAgreement } from './jbbArchiveProfitSummary';
import { jbbArchiveProjectCashflowAgreement } from './jbbArchiveProjectCashflow';
import { jbbArchiveVariationAgreement, jbbArchiveVariationsAgreement } from './jbbArchiveVariations';
import { jbbArchivePortalAddressAgreements } from './jbbArchivePortalAddresses';
import { jbbArchiveArchitectInstructionsAgreement, jbbArchiveSiteInstructionsAgreement } from './jbbArchiveInstructions';
import { jbbArchiveBidPackageAgreement, jbbArchiveBidPackagesAgreement } from './jbbArchiveBidPackages';
import { jbbArchiveReconciliationAuditAgreement } from './jbbArchiveFinance';
import { jbbArchiveWeeklyCashflowAsAtAgreement } from './jbbArchiveWeeklyCashflow';
import { jbbArchivePurchaseOrderAgreement, jbbArchiveWorkOrdersAgreement } from './jbbArchiveWorkOrders';
import { jbbArchiveBoqAgreement, jbbArchiveCostCodesAgreement, jbbArchiveInventoryAgreement, jbbArchiveRateLibraryAgreement } from './jbbArchiveStock';
import { jbbArchiveCompanyCalendarAgreement, jbbArchiveProjectActivityAgreement, jbbArchiveProjectCalendarAgreement, jbbArchiveUsefulInformationAgreement } from './jbbArchiveActivity';
import { legacyDataAgreement, legacyDataRowAgreement, legacyDataTableAgreement } from './legacyData';
import { legacyDataFilesAgreement, legacyDataSqlFileAgreement } from './legacyDataFiles';
import { jbbArchiveOfficeAgreements } from './jbbArchiveOfficeAgreements';
import type { PageAgreement } from './pageAgreement';
import { jbbArchiveDefectAgreement, jbbArchiveDefectsAgreement } from './jbbArchiveDefects';
import { jbbArchiveDocumentAgreement, jbbArchiveDocumentsAgreement } from './jbbArchiveDocuments';
import { jbbArchiveBuildingControlAgreement, jbbArchiveInspectionAgreement } from './jbbArchiveBuildingControl';
import { jbbArchiveHsAgreement, jbbArchiveHsAuditAgreement } from './jbbArchiveHs';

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
	jbbArchiveProgrammeAgreement,
	jbbArchiveContractorsReportAgreement,
	jbbArchiveSiteNotesAgreement,
	jbbArchiveSitePhotosAgreement,
	jbbArchiveWorkersAgreement,
	jbbArchiveProjectLabourAgreement,
	jbbArchiveLabourOverviewAgreement,
	jbbArchiveWeekPlannerAgreement,
	jbbArchiveComplianceAgreement,
	jbbArchiveEmergencyContactsAgreement,
	jbbArchiveDirectoryAgreement,
	jbbArchiveFirmAgreement,
	jbbArchiveClientsAgreement,
	jbbArchiveArchitectsAgreement,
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
	jbbArchiveUsefulInformationAgreement,
	jbbArchiveDefectsAgreement,
	jbbArchiveDocumentsAgreement,
	jbbArchiveDocumentAgreement,
	jbbArchiveDefectAgreement,
	jbbArchiveBuildingControlAgreement,
	jbbArchiveInspectionAgreement,
	jbbArchiveHsAgreement,
	jbbArchiveHsAuditAgreement,
	...jbbArchiveOfficeAgreements,
	...jbbArchivePortalAddressAgreements
];
