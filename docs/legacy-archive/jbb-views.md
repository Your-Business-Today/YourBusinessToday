# The Jewel Bespoke Build archive: which of the portal's screens it carries

The Jewel Bespoke Build portal (jewel-portal, `jpms/Pages`) had 154 screen addresses on 136 pages. The archive at
jbb-archive.yourbusiness.today rebuilds, read only, every screen that **displays records**, and leaves out every screen
that only **runs the site**. This list is the scope of the archive view chunks (5 to 12 of the story "a shut-down
client system's whole export kept in YBT and read there with nothing to change"); each kept screen names the chunk that
ports it.

## The rule

- **Kept**: the screen shows records the portal kept: a register, a record, a report worked out from records.
- **Left out**: signing in and out, administrator settings, setup wizards, public form and link pages, redirects kept
  for old links, work queues for incoming mail and documents (what was filed still shows on its record), entry screens,
  and anything that read SharePoint, Xero or an AI live, since what it showed was never in the database. The Xero ledger
  lines the portal did keep are still read in the raw tables.
- Every kept screen is drawn at the portal's own address under the archive's home, so `/projects/41/requests` in the
  portal is `/archive/jbb/projects/41/requests` in the archive, with the same columns, figures and layout.
- No button that acted in the portal is drawn. Nothing in the archive adds, changes, sends or deletes anything.
- Every table, file and the SQL backup stay readable whole on the Jewel Bespoke Build Portal project's Legacy data tab,
  kept screen or not.

## Counts

| | Addresses | Screens |
|---|---|---|
| Kept | 88 | 79 |
| Left out | 66 | 57 |

| Chunk | Screens |
|---|---|
| 5 · projects, their overview, activity and calendar | 7 |
| 6 · requests, RFIs, variations and instructions | 7 |
| 7 · valuations, financials and the finance reports | 7 |
| 8 · work orders, bid packages, BOQ and rates | 8 |
| 9 · progress, Contractor's Reports, photos and drawings | 8 |
| 10 · labour, workers, directory and compliance | 10 |
| 11 · H&S, defects, building control, forms and policies | 17 |
| 12 · sales, to-dos, messages, registers and audit trail | 15 |

## Every address

| Route | Screen | Kept or left out | Archive chunk | Why |
|---|---|---|---|---|
| `/admin/agents` | AdminAgents | Left out | — | Runs the site: an administrator setting. |
| `/admin/data-protection` | AdminDataProtection | Left out | — | Runs the site: an administrator setting. |
| `/admin/integrations` | AdminIntegrations | Left out | — | Runs the site: an administrator setting. |
| `/admin/kpis` | AdminKpis | Left out | — | Runs the site: an administrator setting. |
| `/admin/mailbox-summaries` | AdminMailboxSummaries | Left out | — | Runs the site: an administrator setting. |
| `/admin/mailbox-summaries/{Id}` | AdminMailboxSummary | Left out | — | Runs the site: an administrator setting. |
| `/admin/users/revoked` | AdminRevokedUsers | Left out | — | Runs the site: an administrator setting. |
| `/admin/sharepoint-access` | AdminSharePointAccess | Left out | — | Runs the site: an administrator setting. |
| `/admin/system` | AdminSystem | Left out | — | Runs the site: an administrator setting. |
| `/admin/trades` | AdminTrades | Left out | — | Runs the site: an administrator setting. |
| `/admin/users` | AdminUsers | Left out | — | Runs the site: an administrator setting. |
| `/finance/aged-payables` | AgedPayables | Left out | — | Reads Xero live; the ledger lines kept in the database are in the raw tables. |
| `/finance/aged-receivables` | AgedReceivables | Left out | — | Reads Xero live; the ledger lines kept in the database are in the raw tables. |
| `/agents/activity` | AgentActivityLog | Left out | — | Runs the site: the AI connections and the agents' own log, about the portal's machinery rather than its records. |
| `/admin/ai-actions` | AiActionsAdmin | Left out | — | Runs the site: an administrator setting. |
| `/settings/ai-connections` | AiConnections | Left out | — | Runs the site: the AI connections and the agents' own log, about the portal's machinery rather than its records. |
| `/admin/skills` | AiSkillsAdmin | Left out | — | Runs the site: an administrator setting. |
| `/architects` | Architects | Kept | 10 · labour, workers, directory and compliance | The architects worked with. |
| `/audit` | AuditTrail | Kept | 12 · sales, to-dos, messages, registers and audit trail | The system audit trail. |
| `/finance/cash-forecast` | CashForecast | Left out | — | Reads Xero live; the ledger lines kept in the database are in the raw tables. |
| `/finance` | CashForecast | Left out | — | Reads Xero live; the ledger lines kept in the database are in the raw tables. |
| `/finance/cash-summary` | CashForecast | Left out | — | Reads Xero live; the ledger lines kept in the database are in the raw tables. |
| `/clients` | Clients | Kept | 10 · labour, workers, directory and compliance | The clients and their contacts. |
| `/calendar` | CompanyCalendar | Kept | 5 · projects, their overview, activity and calendar | The company calendar across every project. |
| `/directory/compliance` | ComplianceRegister | Kept | 10 · labour, workers, directory and compliance | The compliance register of each firm's insurances and certificates. |
| `/connect/authorize` | ConnectAuthorize | Left out | — | Runs the site: the AI connections and the agents' own log, about the portal's machinery rather than its records. |
| `/messages` | Conversations | Kept | 12 · sales, to-dos, messages, registers and audit trail | The team messages. |
| `/messages/{ConversationId}` | Conversations | Kept | 12 · sales, to-dos, messages, registers and audit trail | The team messages. |
| `/cost-codes` | CostCodes | Kept | 8 · work orders, bid packages, BOQ and rates | The cost code master the bills and budgets were coded to. |
| `/dashboard` | Dashboard | Left out | — | The live dashboard of today's work; the archive's home stands in its place. |
| `/directory/xero-link-review` | DirectoryXeroLinkReview | Left out | — | Runs the site: linking records to Xero, a setup screen. |
| `/document-triage` | DocumentControl | Left out | — | A work queue for incoming mail and documents; what was filed shows on its record. |
| `/document-control` | DocumentControl | Left out | — | A work queue for incoming mail and documents; what was filed shows on its record. |
| `/emergency-contacts` | EmergencyContacts | Kept | 10 · labour, workers, directory and compliance | Emergency contacts held for the team. |
| `/labour/workers/{WorkerId}/day` | EnterWorkerDay | Left out | — | An entry screen for a worker's day; the days entered show on Labour and Progress. |
| `/finance/forecast-income` | ForecastIncome | Left out | — | An entry screen for a worker's day; the days entered show on Labour and Progress. |
| `/forgot-password` | ForgotPassword | Left out | — | Runs the site: signing in, out and passwords; the archive signs in with Your Business Today. |
| `/forms/packs` | FormPacks | Left out | — | Sets up new starter packs; the forms sent and received are kept. |
| `/forms/received/{FormSubmissionId}` | FormSubmissionDetail | Kept | 11 · H&S, defects, building control, forms and policies | One form submission as it was filled in. |
| `/forms/folders` | FormsFolders | Kept | 11 · H&S, defects, building control, forms and policies | Forms filed by person and company. |
| `/forms` | FormsReceived | Kept | 11 · H&S, defects, building control, forms and policies | Forms received. |
| `/forms/right-to-work` | FormsRightToWork | Kept | 11 · H&S, defects, building control, forms and policies | Right to work checks. |
| `/forms/sent` | FormsSentOut | Kept | 11 · H&S, defects, building control, forms and policies | Forms sent out and whether they came back. |
| `/forms/training` | FormsTraining | Kept | 11 · H&S, defects, building control, forms and policies | Training records. |
| `/forms/workstations` | FormsWorkstations | Kept | 11 · H&S, defects, building control, forms and policies | Workstation assessments. |
| `/imagine/{Token}` | Imagine | Left out | — | A public form or link page for people outside the company. |
| `/imagine/{Token}/model/{EstimateId}` | ImagineModel | Left out | — | A public form or link page for people outside the company. |
| `/labour/overview` | LabourOverview | Kept | 10 · labour, workers, directory and compliance | Labour across the company by week. |
| `/labour/planner` | LabourPlanner | Kept | 10 · labour, workers, directory and compliance | The week planner's assignments as they were left. |
| `/labour/xero-mapping` | LabourXeroMapping | Left out | — | Runs the site: linking records to Xero, a setup screen. |
| `/projects/{ProjectId}/drawings` | LegacyDrawingsRedirect | Left out | — | A redirect kept for old links; nothing of its own to show. |
| `/projects/{ProjectId}/drawings/ambiguous` | LegacyDrawingsRedirect | Left out | — | A redirect kept for old links; nothing of its own to show. |
| `/projects/{ProjectId}/drawings/{DrawingId}` | LegacyDrawingsRedirect | Left out | — | A redirect kept for old links; nothing of its own to show. |
| `/f/{Prefix}/{Slug}` | LegacyFormAddressRedirect | Left out | — | A redirect kept for old links; nothing of its own to show. |
| `/f/{Prefix}/pack/{Token}` | LegacyFormAddressRedirect | Left out | — | A redirect kept for old links; nothing of its own to show. |
| `/projects/{ProjectId}/valuation-snapshots` | LegacyValuationSnapshotsRedirect | Left out | — | A redirect kept for old links; nothing of its own to show. |
| `/` | Login | Left out | — | Runs the site: signing in, out and passwords; the archive signs in with Your Business Today. |
| `/login` | Login | Left out | — | Runs the site: signing in, out and passwords; the archive signs in with Your Business Today. |
| `/logout` | Logout | Left out | — | Runs the site: signing in, out and passwords; the archive signs in with Your Business Today. |
| `/my-day` | MyDay | Left out | — | An entry screen for a worker's day; the days entered show on Labour and Progress. |
| `/my-day/help` | MyDayHelp | Left out | — | An entry screen for a worker's day; the days entered show on Labour and Progress. |
| `/my-rules` | MyRules | Left out | — | A person's own mail rules for the AI, about running the mailbox. |
| `/owner-overview` | OwnerOverview | Left out | — | Reads Xero live; the ledger lines kept in the database are in the raw tables. |
| `/finance/payment-certificates` | PaymentCertificates | Kept | 7 · valuations, financials and the finance reports | Payment certificates received across the projects. |
| `/policies` | Policies | Kept | 11 · H&S, defects, building control, forms and policies | Policies and who signed them off. |
| `/portal` | PortalHome | Left out | — | The subcontractors' own portal view; the same records show on Work Orders and the directory. |
| `/portal/work-orders/{WorkOrderId}` | PortalWorkOrderView | Left out | — | The subcontractors' own portal view; the same records show on Work Orders and the directory. |
| `/privacy` | Privacy | Left out | — | Runs the site: the portal's own privacy notice. |
| `/finance/profit-summary` | ProfitSummary | Kept | 7 · valuations, financials and the finance reports | Profit by project across the company. |
| `/projects/{ProjectId}/activity` | ProjectActivity | Kept | 5 · projects, their overview, activity and calendar | Everything that happened on the project, newest first. |
| `/projects/{ProjectId}/architect-instructions` | ProjectArchitectInstructions | Kept | 6 · requests, RFIs, variations and instructions | Architect's Instructions received and the variations they authorise. |
| `/projects/{ProjectId}/bid-package-invites/{BidPackageId}` | ProjectBidPackageInviteDetail | Kept | 8 · work orders, bid packages, BOQ and rates | One bid package with its line items, tender list and approaches. |
| `/projects/{ProjectId}/bid-package-invites` | ProjectBidPackageInvites | Kept | 8 · work orders, bid packages, BOQ and rates | Bid package invites sent and the firms approached. |
| `/projects/{ProjectId}/boq` | ProjectBoq | Kept | 8 · work orders, bid packages, BOQ and rates | The bill of quantities and its sign-offs. |
| `/projects/{ProjectId}/building-control` | ProjectBuildingControl | Kept | 11 · H&S, defects, building control, forms and policies | The building control case and its inspections. |
| `/projects/{ProjectId}/building-control/inspections/{InspectionId}` | ProjectBuildingControlInspection | Kept | 11 · H&S, defects, building control, forms and policies | One building control inspection. |
| `/projects/{ProjectId}/calendar` | ProjectCalendar | Kept | 5 · projects, their overview, activity and calendar | The project's calendar of visits, deliveries and meetings. |
| `/projects/{ProjectId}/cashflow` | ProjectCashflow | Kept | 7 · valuations, financials and the finance reports | The project's cashflow as its claims and costs stood. |
| `/projects/{ProjectId}/communications` | ProjectCommunications | Kept | 12 · sales, to-dos, messages, registers and audit trail | The project's filed correspondence. |
| `/projects/{ProjectId}/defects/{DefectId}` | ProjectDefectDetail | Kept | 11 · H&S, defects, building control, forms and policies | One defect with its history and photographs. |
| `/projects/{ProjectId}/defects` | ProjectDefects | Kept | 11 · H&S, defects, building control, forms and policies | The project's defects. |
| `/projects/{ProjectId}` | ProjectDetail | Kept | 5 · projects, their overview, activity and calendar | The project's overview: its details, stage and the record chain at a glance. |
| `/projects/{ProjectId}/documents/{DrawingId}` | ProjectDrawingDetail | Kept | 9 · progress, Contractor's Reports, photos and drawings | One document with its revisions and files. |
| `/projects/{ProjectId}/documents` | ProjectDrawings | Kept | 9 · progress, Contractor's Reports, photos and drawings | The project's document register with each drawing's revisions. |
| `/projects/{ProjectId}/documents/ambiguous` | ProjectDrawingsAmbiguous | Left out | — | A work queue of revisions to sort; the documents themselves are kept. |
| `/projects/{ProjectId}/financials` | ProjectFinancials | Kept | 7 · valuations, financials and the finance reports | The project's financials: budget, cost and margin by cost centre. |
| `/projects/{ProjectId}/financials-setup` | ProjectFinancialsSetup | Left out | — | A setup wizard for a new project. |
| `/projects/{ProjectId}/hs` | ProjectHs | Kept | 11 · H&S, defects, building control, forms and policies | The project's H&S records, audits and attendance. |
| `/projects/{ProjectId}/hs/audits/{HsAuditId}` | ProjectHsAudit | Kept | 11 · H&S, defects, building control, forms and policies | One H&S audit with its items. |
| `/projects/{ProjectId}/inventory` | ProjectInventory | Kept | 8 · work orders, bid packages, BOQ and rates | Kit and materials held on the project. |
| `/projects/{ProjectId}/labour` | ProjectLabour | Kept | 10 · labour, workers, directory and compliance | Who worked on the project and when. |
| `/projects/{ProjectId}/operations-setup` | ProjectOperationsSetup | Left out | — | A setup wizard for a new project. |
| `/projects/{ProjectId}/programme` | ProjectProgramme | Kept | 9 · progress, Contractor's Reports, photos and drawings | The programme with its tasks, variations and extensions of time. |
| `/projects/{ProjectId}/progress` | ProjectProgress | Kept | 9 · progress, Contractor's Reports, photos and drawings | Progress updates by day, with their photographs. |
| `/projects/{ProjectId}/progress/contractors-reports/{ReportId}` | ProjectProgressContractorsReport | Kept | 9 · progress, Contractor's Reports, photos and drawings | One Contractor's Report as it was composed. |
| `/projects/{ProjectId}/progress/contractors-reports` | ProjectProgressContractorsReports | Kept | 9 · progress, Contractor's Reports, photos and drawings | The weekly Contractor's Reports. |
| `/projects/{ProjectId}/reconciliation-audit` | ProjectReconciliationAudit | Kept | 7 · valuations, financials and the finance reports | The reconciliation of packages, orders and sales lines. |
| `/projects/{ProjectId}/requests/view/{RequestId}` | ProjectRequestDetail | Kept | 6 · requests, RFIs, variations and instructions | One request or RFI with its messages and attachments. |
| `/projects/{ProjectId}/requests` | ProjectRequests | Kept | 6 · requests, RFIs, variations and instructions | The RFI register and the general requests, with every view of it. |
| `/projects/{ProjectId}/requests/{Kind}` | ProjectRequests | Kept | 6 · requests, RFIs, variations and instructions | The RFI register and the general requests, with every view of it. |
| `/projects/{ProjectId}/settings` | ProjectSettings | Kept | 5 · projects, their overview, activity and calendar | The project's details, contacts, contract terms and retention register. |
| `/projects/{ProjectId}/setup` | ProjectSetup | Left out | — | A setup wizard for a new project. |
| `/projects/{ProjectId}/site-instructions` | ProjectSiteInstructions | Kept | 6 · requests, RFIs, variations and instructions | Site Instructions given on the project. |
| `/projects/{ProjectId}/todos` | ProjectTodos | Kept | 12 · sales, to-dos, messages, registers and audit trail | The project's to-dos. |
| `/projects/{ProjectId}/useful-information` | ProjectUsefulInformation | Kept | 5 · projects, their overview, activity and calendar | The notes kept about the site: access, codes, neighbours. |
| `/projects/{ProjectId}/valuation` | ProjectValuation | Kept | 7 · valuations, financials and the finance reports | The valuation report with each claim, its lines and its invoices. |
| `/projects/{ProjectId}/variations/{VariationOrderId}` | ProjectVariationDetail | Kept | 6 · requests, RFIs, variations and instructions | One variation with its line items, messages and history. |
| `/projects/{ProjectId}/voq/{VariationOrderId}` | ProjectVariationDetail | Kept | 6 · requests, RFIs, variations and instructions | One variation with its line items, messages and history. |
| `/projects/{ProjectId}/variations` | ProjectVariations | Kept | 6 · requests, RFIs, variations and instructions | The variation book, every variation and its status. |
| `/projects/{ProjectId}/requests/variations` | ProjectVariations | Kept | 6 · requests, RFIs, variations and instructions | The variation book, every variation and its status. |
| `/projects/{ProjectId}/work-order-allocation` | ProjectWorkOrderAllocation | Left out | — | A queue for coding Xero bills; the codings show on the work orders and financials. |
| `/projects/{ProjectId}/work-orders` | ProjectWorkOrders | Kept | 8 · work orders, bid packages, BOQ and rates | The project's work orders, their lines and what each has billed. |
| `/projects` | Projects | Kept | 5 · projects, their overview, activity and calendar | Lists every project with its stage and figures. |
| `/f/{Slug}` | PublicForm | Left out | — | A public form or link page for people outside the company. |
| `/f/pack/{Token}` | PublicFormPack | Left out | — | A public form or link page for people outside the company. |
| `/rate-library` | RateLibrary | Kept | 8 · work orders, bid packages, BOQ and rates | The rate library. |
| `/registers` | Registers | Kept | 12 · sales, to-dos, messages, registers and audit trail | The company registers. |
| `/rfis` | RfiDashboard | Kept | 6 · requests, RFIs, variations and instructions | Every RFI across every project. |
| `/sales/leads/{LeadId}/estimates/{EstimateId}` | SalesEstimateDetail | Kept | 12 · sales, to-dos, messages, registers and audit trail | One estimate with its breakdown and narrative. |
| `/sales/inbox` | SalesInbox | Left out | — | A work queue for incoming mail and documents; what was filed shows on its record. |
| `/sales/leads/{LeadId}` | SalesLeadDetail | Kept | 12 · sales, to-dos, messages, registers and audit trail | One lead with its timeline, estimates and proposals. |
| `/sales/leads` | SalesLeads | Kept | 12 · sales, to-dos, messages, registers and audit trail | The sales leads. |
| `/sales/marketing` | SalesMarketing | Kept | 12 · sales, to-dos, messages, registers and audit trail | Marketing brochures and mailshots. |
| `/sales/pipeline` | SalesPipelinePage | Kept | 12 · sales, to-dos, messages, registers and audit trail | The sales pipeline by stage. |
| `/sales/strategies` | SalesStrategies | Kept | 12 · sales, to-dos, messages, registers and audit trail | The sales strategies. |
| `/sales/strategies/{StrategyId}` | SalesStrategyDetail | Kept | 12 · sales, to-dos, messages, registers and audit trail | One sales strategy with its funnel. |
| `/set-password` | SetPassword | Left out | — | Runs the site: signing in, out and passwords; the archive signs in with Your Business Today. |
| `/sharepoint` | SharePointBrowser | Left out | — | Reads SharePoint live; the files it showed were never in the database. |
| `/sharepoint/{DriveId}` | SharePointBrowser | Left out | — | Reads SharePoint live; the files it showed were never in the database. |
| `/manual` | SiteManual | Kept | 11 · H&S, defects, building control, forms and policies | The site manual modules. |
| `/manual/{ManualModuleId}` | SiteManualModule | Kept | 11 · H&S, defects, building control, forms and policies | One site manual module with its versions and acknowledgements. |
| `/manual/view/{View}` | SiteManualView | Kept | 11 · H&S, defects, building control, forms and policies | The site manual as each role read it. |
| `/site-notes` | SiteNotes | Kept | 9 · progress, Contractor's Reports, photos and drawings | The site notes kept from the daily logs. |
| `/site-photos` | SitePhotos | Kept | 9 · progress, Contractor's Reports, photos and drawings | The site photo pool, filed and archived photographs. |
| `/rate-library/stale` | StaleRates | Left out | — | A list of rates due a refresh, a working list; the rates are kept. |
| `/subcontractors/communications` | SubcontractorCommunications | Kept | 12 · sales, to-dos, messages, registers and audit trail | Correspondence with subcontractors, suppliers and internally, by category. |
| `/subcontractors/communications/{Category?}` | SubcontractorCommunications | Kept | 12 · sales, to-dos, messages, registers and audit trail | Correspondence with subcontractors, suppliers and internally, by category. |
| `/suppliers/communications` | SubcontractorCommunications | Kept | 12 · sales, to-dos, messages, registers and audit trail | Correspondence with subcontractors, suppliers and internally, by category. |
| `/suppliers/communications/{Category?}` | SubcontractorCommunications | Kept | 12 · sales, to-dos, messages, registers and audit trail | Correspondence with subcontractors, suppliers and internally, by category. |
| `/internal/communications` | SubcontractorCommunications | Kept | 12 · sales, to-dos, messages, registers and audit trail | Correspondence with subcontractors, suppliers and internally, by category. |
| `/internal/communications/{Category?}` | SubcontractorCommunications | Kept | 12 · sales, to-dos, messages, registers and audit trail | Correspondence with subcontractors, suppliers and internally, by category. |
| `/directory/{SubcontractorId}` | SubcontractorDetail | Kept | 10 · labour, workers, directory and compliance | One firm in the directory with its contacts, trades and documents. |
| `/directory` | Subcontractors | Kept | 10 · labour, workers, directory and compliance | The directory of subcontractors, suppliers and other firms. |
| `/todos/{TodoItemId}` | TodoDetail | Kept | 12 · sales, to-dos, messages, registers and audit trail | One to-do with its activity and links. |
| `/todos` | Todos | Kept | 12 · sales, to-dos, messages, registers and audit trail | Every to-do across the company. |
| `/control-centre` | TriageQueue | Left out | — | A work queue for incoming mail and documents; what was filed shows on its record. |
| `/requests/triage` | TriageQueue | Left out | — | A work queue for incoming mail and documents; what was filed shows on its record. |
| `/finance/weekly-cashflow` | WeeklyCashflow | Left out | — | Reads Xero live; the ledger lines kept in the database are in the raw tables. |
| `/finance/weekly-cashflow/as-at` | WeeklyCashflowAsAt | Kept | 7 · valuations, financials and the finance reports | The Weekly Cashflow as its saved snapshots stood, which need no live Xero. |
| `/work-orders/accept/{Token}` | WorkOrderAcceptance | Left out | — | A public form or link page for people outside the company. |
| `/projects/{ProjectId}/work-orders/{WorkOrderId}/po` | WorkOrderPo | Kept | 8 · work orders, bid packages, BOQ and rates | The purchase order for one work order, as it was sent. |
| `/labour/workers` | Workers | Kept | 10 · labour, workers, directory and compliance | Every worker with their rates and CIS status. |
| `/finance/allocation` | XeroAllocation | Left out | — | A queue for coding Xero bills; the codings show on the work orders and financials. |
| `/finance/xero` | XeroTransactions | Left out | — | Reads Xero live; the ledger lines kept in the database are in the raw tables. |
