# Site definition

Written on 2026-12-25 from the views themselves — by the widget identification or the code quality check, never by hand, so it is never stale. Each route is what a user sees there, in the widget notation; each component of the site is defined the same way.

**295 routes, 1620 components of the site, 14 catalogue widgets.** 1,993 widget usages and 0 pieces of markup written by hand where a widget should be, in 0 views; 0 content widgets draw their own box.

**Notation.** `a, b` stacked top to bottom · `[ a b ]` side by side · `(3) a` three of them, `(n) a` one per item · `?when: a` shown on a condition · `( a | b )` one or the other · `Widget{ … }` a catalogue widget with its content · `Part=( … )` one of the site's own components opened out · `⚠table→RecordsTable` markup written by hand where the named widget should be.

## Written by hand where a widget should be

Nothing is written by hand where a widget should be.

## Content widgets that draw their own box

No content widget draws its own box.

## The widgets' designs

Brand sheet: `docs/design/brand.md`, the site last checked against it never. 9 of 14 catalogue widgets have a design sheet; the widgets were last checked against them on 2026-12-06. Say *"Check the site against the brand"* and *"Check the widgets against their designs"* to run the checks, *"Extract the brand from <references>"* and *"Extract the design for <Widget> from <images>"* to bring the sheets up to date (the `widget-design` skill) — each a judgement, so run on request, never by the audit.

| Widget | Design | Last checked |
| --- | --- | --- |
| `Badge` | `docs/design/widgets/Badge.md` | 2026-12-06 |
| `BreakdownTable` | brand only | — |
| `Button` | `docs/design/widgets/Button.md` | 2026-12-06 |
| `DashboardPanel` | `docs/design/widgets/DashboardPanel.md` | 2026-12-06 |
| `EmptyState` | `docs/design/widgets/EmptyState.md` | 2026-12-06 |
| `FormField` | `docs/design/widgets/FormField.md` | 2026-12-06 |
| `InlineField` | brand only | — |
| `LineMap` | `docs/design/widgets/LineMap.md` | 2026-11-13 |
| `Modal` | `docs/design/widgets/Modal.md` | 2026-12-06 |
| `PageTitle` | brand only | — |
| `RecordsTable` | `docs/design/widgets/RecordsTable.md` | 2026-12-06 |
| `Sheet` | brand only | — |
| `TabStrip` | `docs/design/widgets/TabStrip.md` | 2026-12-06 |
| `WorkspaceHeader` | brand only | — |

## Routes

### `/[register=salesRegister]/[clientId]`
`src/routes/[register=salesRegister]/[clientId]/+page.svelte`

```
ClientHeader=( LineIcon, PageTitle, ClientPremises=( ?listedPage !== '': ListedWebsite ), ClientBroughtInByForm=( FormField{ BroughtInBySelect }, FieldSaveState=( [ ?tracker.isSaving: WorkingSpinner ?tracker.isSaved: SavedTick ], FormErrorNote ) ) ), LeadTabs=( TabStrip ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ?data.organisationId === null: OpenLeadOrganisationButton=( QuietActionButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ), FormErrorNote=( ?message !== null: StatusIcon ) ) ), CompanyJobAdverts=( FindJobAdvertsButton=( Modal{ AskClaudeToFindJobAdverts=( CopyTextButton ) } ), (n) JobAdvertRow ), CompanyProfileForm=( FormErrorNote=( ?message !== null: StatusIcon ), FormField, [ FormField CompanyPlaceFields=( (2) FormField ) FormField CompanyScaleFields=( (2) FormField ) ], CompanyNarrativeFields=( (2) FormField ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), ClientPeopleSection=( ClientPeopleActions=( ?canImportOfficers: SubmitButton=( ButtonState ) ), (n) PersonCard=( ?canInvite: SubmitButton=( ButtonState ), PersonFacts=( WarmthPill ), PersonLinkList=( [ (n) PersonLinkChip EmptyState ], SubmitButton ), PersonNoteTimeline=( ProseText, SubmitButton ) ), Modal{ NewContactForm=( (4) FormField, SubmitButton=( ButtonState ) ) }, Modal{ ClientSetUpForm=( (2) FormField, SubmitButton=( ButtonState ) ) }, Modal{ ?personBeingEdited !== null: PersonFieldsForm=( FormErrorNote=( ?message !== null: StatusIcon ), [ FormField ?contactId !== null: FormField (2) FormField PersonProfileFields=( (5) FormField ) ], SubmitButton=( ButtonState ) ) }, Modal{ ?personToApproach !== null: AskClaudeToDraftApproach=( CopyTextButton ) } ), NetworkSection=( ?connection.captureId !== null: CaptureSourceLink, ?route !== undefined: WarmestRouteSection=( ( (n) LineIcon, LineIcon ) ) ), CapturesSection, LeadConversationsSection=( LeadConversationTable=( RecordsTable{ (6) RecordsCell } ), Modal{ LeadConversationForm=( (6) FormField, SubmitButton=( ButtonState ) ) }, Modal{ ?conversationBeingRead !== null: LeadConversationRead } ), PreOnboardingSection=( ?hasReplied: (n) PreOnboardingReplyPanel=( DashboardPanel{ Badge, ?hasAnswers: PreOnboardingAnswersList } ) ), LeadFirstTermsSection=( ?isShown: DashboardPanel, ?address !== null: FirstTermsLinkField=( FormField ), ?canMakeLink: MakeFirstTermsLinkButton=( QuietActionButton=( ButtonState, FormErrorNote ) ) ), LeadNoSection=( ?isShown: DashboardPanel, ?shownCertificate !== null: DeletionCertificate, ?canDelete: DeleteLeadDataButton=( DangerConfirmModal=( DangerConfirmForm ) ), ?isChoosing: RecordLeadNoForm=( (2) FormField, SubmitButton=( ButtonState ) ) ), FiledEmailsSection=( RecordsTable{ FiledEmailCells=( (4) RecordsCell, RecordsCell{ [ ?email.tagId === null: Button Button ] } ) }, ?tagging !== undefined: TagEmailForm=( ?taggableEmails.length > 0: (n) TagEmailRow=( [ Button ?tracker.errorMessage !== null: FormErrorNote ] ) ) ), ClientGroupSection=( ?children.length > 0: StagePill, ?children.length === 0 && parent…: GroupUnderForm=( SubmitButton=( ButtonState ) ) ), ClientProjectsSection=( ClientProjectList, Modal{ AssignProjectForm=( FormField, (2) FormField, SubmitButton=( ButtonState ) ) } ), ClientContinuityCopySection=( [ (3) FormField ], SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), ClientSupportSection=( SupportTaskTable=( RecordsTable{ (4) RecordsCell } ) ), ClientObservations=( ?observations.length > 0: (n) ObservationRow ), ClientEventLedger=( EmptyState ), ClientDeletion=( DangerConfirmModal=( DangerConfirmForm=( FormErrorNote, SubmitButton ) ) )
```

### `/[register=salesRegister]/[clientId]/brain`
`src/routes/[register=salesRegister]/[clientId]/brain/+page.svelte`

```
LeadWorkspaceHeader=( WorkspaceHeader{ LeadTabs=( TabStrip ) } ), ( ?organisationId === null || brai…: NoLeadOrganisation=( EmptyState, [ OpenLeadOrganisationButton=( QuietActionButton=( ButtonState, FormErrorNote ) ) CopyTextButton ] ) | BusinessBrainBody=( TabStrip, DashboardPanel{ ( ?shownTab === businessBrainTabKe…: ( DomainWordCloud=( ?wordCount === 0: EmptyState, DomainCloudKey, ?chosenWord !== undefined: DomainCloudChosenThing=( Button ) ), BusinessBrainQuestionRecordLinks ) | ?shownTab === businessBrainTabKe…: BusinessBrainFilesTable=( RecordsTable{ RecordsCell, RecordsCell{ ( ?file.isNamedByPage: Badge | Badge ) }, (2) RecordsCell } ) | ?shownTab === businessBrainTabKe…: BusinessBrainPagesTable=( RecordsTable{ (3) RecordsCell } ) | ?shownTab === businessBrainTabKe…: BrainCheckTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ BrainCheckKeepForm=( FormErrorNote, SubmitButton ) } } ) ) } ) )
```

### `/[register=salesRegister]/[clientId]/brand-kit`
`src/routes/[register=salesRegister]/[clientId]/brand-kit/+page.svelte`

```
LeadWorkspaceHeader=( WorkspaceHeader{ LeadTabs=( TabStrip ) } ), ( ?kit === null: NoLeadOrganisation=( EmptyState, [ OpenLeadOrganisationButton=( QuietActionButton=( ButtonState, FormErrorNote ) ) CopyTextButton ] ) | BrandKitPanels=( DashboardPanel{ BrandSwatches=( BrandDecisionNote ) }, (2) DashboardPanel{ BrandKitList=( BrandDecisionNote ) }, DashboardPanel{ BrandChannelTable=( RecordsTable{ (5) RecordsCell } ) }, (4) DashboardPanel{ BrandKitList=( BrandDecisionNote ) } ) )
```

### `/[register=salesRegister]/[clientId]/domain`
`src/routes/[register=salesRegister]/[clientId]/domain/+page.svelte`

```
LeadWorkspaceHeader=( WorkspaceHeader{ LeadTabs=( TabStrip ) } ), ( ?organisation === null || readin…: NoLeadOrganisation=( EmptyState, [ OpenLeadOrganisationButton=( QuietActionButton=( ButtonState, FormErrorNote ) ) CopyTextButton ] ) | OrganisationDomainBody=( ( ?!isBrainOpen: EmptyState | ?domain === null || cloud === nu…: EmptyState ), TabStrip, ( ?shownTab === domainTabKeys.cloud: DashboardPanel{ DomainWordCloud=( ?wordCount === 0: EmptyState, DomainCloudKey, ?chosenWord !== undefined: DomainCloudChosenThing=( Button ) ) } | ?shownTab === domainTabKeys.thin…: DomainThingsPane=( DashboardPanel{ DomainThingsTable=( RecordsTable{ (5) RecordsCell } ) }, ?openedThing !== undefined && th…: DomainThingPanels=( DashboardPanel{ DomainThingFacts, ?isEvent: DomainEventFacts }, ( ?isGroup: DashboardPanel{ DomainGroupMembersTable } | ?hasLifecycle: DashboardPanel{ DomainThingLifecycleTable } ), DashboardPanel{ DomainThingExamplesTable }, DashboardPanel{ DomainThingFieldsTable }, DashboardPanel{ DomainRulesTable }, DashboardPanel{ DomainThingStationsTable }, DashboardPanel{ DomainThingSourcesTable } ) ) | ?shownTab === domainTabKeys.rules: DashboardPanel{ DomainRulesTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ DomainRulePlaces }, RecordsCell } ) } | ?shownTab === domainTabKeys.ques…: DashboardPanel{ DomainQuestionsTable=( RecordsTable{ (4) RecordsCell } ) } | DashboardPanel{ DomainWordsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ DomainWordNames }, (3) RecordsCell } ) } ) ) )
```

### `/[register=salesRegister]/[clientId]/quote`
`src/routes/[register=salesRegister]/[clientId]/quote/+page.svelte`

```
PrintOnPaper{ LeadWorkspaceHeader=( WorkspaceHeader{ LeadTabs=( TabStrip ) } ){ ?quote !== null: Button }, ( ?quote === null: NoLeadQuote=( EmptyState, CopyTextButton ) | LeadQuoteVersions ), DashboardPanel{ LeadQuoteDocument=( LeadQuoteLinesTable=( RecordsTable{ (4) RecordsCell } ), LeadQuoteTotals ) } }
```

### `/[register=salesRegister]/[clientId]/workflow-map`
`src/routes/[register=salesRegister]/[clientId]/workflow-map/+page.svelte`

```
LeadWorkspaceHeader=( WorkspaceHeader{ LeadTabs=( TabStrip ) } ), ( ?!hasOrganisation: NoLeadOrganisation=( EmptyState, [ OpenLeadOrganisationButton=( QuietActionButton=( ButtonState, FormErrorNote ) ) CopyTextButton ] ) | ?maps === null || openingStage =…: EmptyState | WorkflowMapView=( ?tabs !== null: TabStrip, ( ?shownView !== null && shownLine…: ( WorkflowMapPanel=( DashboardPanel{ LineMap, WorkflowMapLegend=( (n) LegendSample ) } ), ?details !== null: StationPanel=( DashboardPanel{ [ (2) StationColumn{ (n) StationFlowItem } StationColumn{ StationPlaceLine } StationColumn{ StationDomainColumn } ] } ) ) | WorkflowMapTablePane=( MapWorkflowsTable=( RecordsTable{ (5) RecordsCell } ), MapChangesTable=( RecordsTable{ (5) RecordsCell } ), MapProductsTable=( RecordsTable{ (5) RecordsCell } ), PeopleInTheLoopTable=( RecordsTable{ (4) RecordsCell } ), MapQuestionsTable=( RecordsTable{ (4) RecordsCell } ), DashboardPanel ) ) ) )
```

### `/about`
`src/routes/about/+page.svelte`

```
PageMeta, AboutStorySection, AboutTeamSection=( (n) TeamMemberProfile ), DiscoveryCallSection=( DiscoveryCallButton=( ?hasCalendarIcon: LineIcon, LineIcon ) )
```

### `/account`
`src/routes/account/+page.svelte`

```
[ PageTitle SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ], FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ?data.secondStepMethod !== null: SecondStepPanel=( SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), Modal{ DisplayNameForm=( SmallCapsField=( FormField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) }
```

### `/account/second-step`
`src/routes/account/second-step/+page.svelte`

```
PageTitle, FormErrorNote=( ?message !== null: StatusIcon ), ( ?setUp !== null: AuthenticatorSetUpForm=( SecondStepCodeField=( SmallCapsField=( FormField ) ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) | ?isGivingCode: ( SecondStepCodeForm=( SecondStepCodeField=( SmallCapsField=( FormField ) ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ), ?isEmailed: SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), ?data.method !== null: LostSecondStepForm=( SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) ) | SecondStepChoice=( (2) SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) )
```

### `/account/set-password`
`src/routes/account/set-password/+page.svelte`

```
PageTitle, (2) SmallCapsField=( FormField ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) )
```

### `/account/sign-in`
`src/routes/account/sign-in/+page.svelte`

```
PageTitle, EmailPasswordForm=( (2) SmallCapsField=( FormField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), GoogleSignInButton
```

### `/admin`
`src/routes/admin/+page.svelte`

```
PageTitle, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), WaysBackInPanel=( SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), BuildModelsPanel=( ReviewModelForm=( FormErrorNote=( ?message !== null: StatusIcon ), [ FormField SubmitButton=( ButtonState ) SavedAt ] ), (n) BuildModelRow=( [ (2) PointsSelect=( InlineField ) SubmitButton=( ButtonState ) ], FormErrorNote=( ?message !== null: StatusIcon ) ), BuildModelRow=( [ (2) PointsSelect=( InlineField ) SubmitButton=( ButtonState ) ], FormErrorNote=( ?message !== null: StatusIcon ) ) ), (n) AdminUserRow=( AdminActionsMenu=( ActionsMenu{ (3) AdminMenuAction=( ?tracker.isSaving: WorkingSpinner, FormErrorNote ), ?!user.isAdmin: AdminMenuAction=( ?tracker.isSaving: WorkingSpinner, FormErrorNote ) }, SetPasswordModal=( Modal{ SmallCapsField, FormErrorNote, SubmitButton } ) ) )
```

### `/admin/company-mail`
`src/routes/admin/company-mail/+page.svelte`

```
PageTitle, DashboardPanel{ CompanyMailReceivedTable=( RecordsTable{ (4) RecordsCell } ) }
```

### `/admin/ddb`
`src/routes/admin/ddb/+page.svelte`

```
LineIcon, PageTitle, DdbTranscriptsTable=( RecordsTable{ (4) RecordsCell } )
```

### `/admin/ddb/[videoId]`
`src/routes/admin/ddb/[videoId]/+page.svelte`

```
LineIcon, PageTitle
```

### `/admin/documents`
`src/routes/admin/documents/+page.svelte`

```
LineIcon, PageTitle, BeforeFirstUseNote, (2) ClientDocumentList=( ( ?entries as entry (entry.slug): ClientDocumentRow | EmptyState ) )
```

### `/admin/documents/[slug]`
`src/routes/admin/documents/[slug]/+page.svelte`

```
LineIcon, DocumentProse, OptionalClauseList=( ?clauses.length > 0: (n) OptionalClauseCard=( DocumentProse ) )
```

### `/admin/documents/client-packs`
`src/routes/admin/documents/client-packs/+page.svelte`

```
LineIcon, PageTitle, OrganisationPicker=( [ FormField Button ] ), ?picked !== null: ( ?pack !== null: ContractPackSummary=( PackCommentList ), ?pack !== null && data.isAwaitin…: PackCountersignPanel=( PackSignerFields=( (3) FormField ), Button, FormErrorNote=( ?message !== null: StatusIcon ) ), ?sending !== null: PackSendingPanel=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ) ), ContractPackForm=( (2) PackChoiceList, (n) FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button )
```

### `/admin/phone-lines`
`src/routes/admin/phone-lines/+page.svelte`

```
PageTitle, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ( ?lines as line (line.id): DashboardPanel{ PhoneLineDetails=( ?closures.length > 0: ClosureList=( SubmitButton=( ButtonState ) ), PutThroughList=( ?people.length === 0: EmptyState, SubmitButton=( ButtonState ) ) ), AgentGreetingState=( [ ?canPush: SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ] ), RingingForm=( FormField, [ (2) FormField ], (3) FormField, [ (2) FormField ], SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) } | DashboardPanel{ EmptyState } ), DashboardPanel{ PhoneLineForm=( (6) FormField, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) }, ?hasLines: ( DashboardPanel{ AgentPushList=( ?pushes.length === 0: EmptyState, ?push.outcome === null: AgentPushDecision=( [ (2) SubmitButton=( ButtonState ) ] ) ) }, DashboardPanel{ RecentCallsTable=( RecordsTable{ (6) RecordsCell } ) }, DashboardPanel{ PutThroughForm=( LineChoiceField=( FormField ), (3) FormField, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) }, DashboardPanel{ ClosureForm=( LineChoiceField=( FormField ), (3) FormField, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) }, DashboardPanel{ TeamMailboxForm=( LineChoiceField=( FormField ), (2) FormField, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) } )
```

### `/admin/stripe-payments`
`src/routes/admin/stripe-payments/+page.svelte`

```
PageTitle, DashboardPanel{ StripeEventsToCheckTable=( RecordsTable{ (3) RecordsCell, RecordsCell{ Badge }, RecordsCell, RecordsCell{ Button } } ) }
```

### `/admin/trust-facts`
`src/routes/admin/trust-facts/+page.svelte`

```
PageTitle, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), DashboardPanel{ TrustFactList=( ( ?facts.length === 0: EmptyState | ?fact.hasLapsed: Badge ) ) }, DashboardPanel{ TrustFactForm=( (5) FormField, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) }, DashboardPanel{ PortalProvidersList=( ( ?portals.length === 0: EmptyState | ?portal.hasLapsed: Badge ) ) }, ?portals.length > 0: DashboardPanel{ PortalProvidersForm=( (5) FormField, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) }
```

### `/approach/meet/[token]`
`src/routes/approach/meet/[token]/+page.svelte`

```
PageTitle, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ( ( MeetingTimeChoice=( FormField{ (n) MeetingDayOptions } ), Button ) | TapCardForm=( ?isStepping: TapCardSteps=( [ (2) Button ] ), (n) TapCardScreen=( (n) TapChoiceRow, ?typedBox !== null: TypedBoxField=( FormField ) ), TypedBoxField=( FormField ), ?!hasMeeting: MeetingTimeChoice=( FormField{ (n) MeetingDayOptions } ), (2) Button ) )
```

### `/approach/stop/[token]`
`src/routes/approach/stop/[token]/+page.svelte`

```
PageTitle, Button
```

### `/archive/jbb`
`src/routes/archive/jbb/+page.svelte`

```
PageTitle, ?archive !== null: DashboardPanel{ ArchiveHoldings }, ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/[...portalPath]`
`src/routes/archive/jbb/[...portalPath]/+page.svelte`

```
DashboardPanel{ EmptyState }
```

### `/archive/jbb/architects`
`src/routes/archive/jbb/architects/+page.svelte`

```
PartiesView=( PageTitle, DashboardPanel{ PartiesTable=( RecordsTable{ (3) RecordsCell } ) }, DashboardPanel{ (n) PartyContactBook=( RecordsTable{ RecordsCell{ ?contact.isPrimary: Badge }, (2) RecordsCell } ) }, ArchiveNotArrived=( DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/audit`
`src/routes/archive/jbb/audit/+page.svelte`

```
PageTitle, ?trail !== null: ( AuditTrailFilters=( [ (2) FormField ] ), DashboardPanel{ TabStrip, AuditEventsTable=( RecordsTable{ (3) RecordsCell, RecordsCell{ ?event.pathway !== '': Badge }, (2) RecordsCell } ) } ), DashboardPanel{ EmptyState }
```

### `/archive/jbb/calendar`
`src/routes/archive/jbb/calendar/+page.svelte`

```
PageTitle, ( ?archive !== null: DashboardPanel{ CalendarEventsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ ?event.isCompanyEvent: Badge, ?event.isClientVisible: Badge }, RecordsCell, ?isShowingProject: RecordsCell, (2) RecordsCell } ) } | ArchiveNotArrived=( DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/clients`
`src/routes/archive/jbb/clients/+page.svelte`

```
PartiesView=( PageTitle, DashboardPanel{ PartiesTable=( RecordsTable{ (3) RecordsCell } ) }, DashboardPanel{ (n) PartyContactBook=( RecordsTable{ RecordsCell{ ?contact.isPrimary: Badge }, (2) RecordsCell } ) }, ArchiveNotArrived=( DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/cost-codes`
`src/routes/archive/jbb/cost-codes/+page.svelte`

```
PageTitle, DashboardPanel{ CostCodeTable=( RecordsTable{ (3) RecordsCell, RecordsCell{ ( ?code.isActive: Badge | Badge ) } } ) }, ArchiveNotArrived=( DashboardPanel{ EmptyState } )
```

### `/archive/jbb/directory`
`src/routes/archive/jbb/directory/+page.svelte`

```
DirectoryView=( PageTitle, TabStrip, ?companies !== null: CompaniesPanel=( TabStrip, CompaniesFilters=( [ (2) FormField ] ), DashboardPanel{ TabStrip, FirmsTable=( RecordsTable{ RecordsCell, RecordsCell{ Badge }, RecordsCell{ (n) Badge }, (2) RecordsCell, RecordsCell{ Badge } } ) } ), DashboardPanel{ PartiesTable=( RecordsTable{ (3) RecordsCell } ) }, ArchiveNotArrived=( DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/directory/[firmId]`
`src/routes/archive/jbb/directory/[firmId]/+page.svelte`

```
FirmView=( PageTitle, FirmSection=( DashboardPanel ){ ArchivedLabelledList }, FirmSection=( DashboardPanel ){ (n) Badge }, FirmSection=( DashboardPanel ){ FirmContactsTable=( RecordsTable{ (3) RecordsCell } ) }, FirmSection=( DashboardPanel ){ ?cisVerification.length > 0: ArchivedLabelledList }, FirmSection=( DashboardPanel ){ ?current.length > 0: FirmDocumentsList=( (n) FirmDocumentItem=( [ DocumentFile Badge ] ) ), ?replaced.length > 0: ReplacedDocumentsList=( DocumentFile ) } )
```

### `/archive/jbb/directory/compliance`
`src/routes/archive/jbb/directory/compliance/+page.svelte`

```
PageTitle, DashboardPanel{ ComplianceRegisterTable=( RecordsTable{ RecordsCell{ ComplianceCompanyCell }, (4) RecordsCell, RecordsCell{ Badge } } ) }, ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/emergency-contacts`
`src/routes/archive/jbb/emergency-contacts/+page.svelte`

```
PageTitle, ?archive !== null: DashboardPanel{ EmergencyContactList=( ?contacts.length === 0: EmptyState, ?contacts.length > 0: (n) EmergencyContactCard ) }, ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/finance/payment-certificates`
`src/routes/archive/jbb/finance/payment-certificates/+page.svelte`

```
PageTitle, TabStrip, (n) DashboardPanel, PaymentCertificatesTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ ?certificate.isOverpaymentRecove…: Badge }, (2) RecordsCell } ), ?groups.length === 0: DashboardPanel{ EmptyState }, ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/finance/profit-summary`
`src/routes/archive/jbb/finance/profit-summary/+page.svelte`

```
PageTitle, ?archive !== null: ( TabStrip, ?hasEntries: ProfitSummaryTiles=( (n) StatTile ), (n) DashboardPanel, ProfitSummaryTable=( RecordsCell, (n) ProfitFigureCell=( RecordsCell ), RecordsTable{ ProfitProjectCell=( RecordsCell{ Badge } ), (n) ProfitFigureCell=( RecordsCell ) } ) ), ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/finance/weekly-cashflow/as-at`
`src/routes/archive/jbb/finance/weekly-cashflow/as-at/+page.svelte`

```
PageTitle, ?archive !== null: ( WeeklyCashflowAsAtPicker=( FormField ), DashboardPanel{ WeeklyCashflowGridTable=( RecordsTable{ RecordsCell, (n) RecordsCell } ) }, WeeklyCashflowAccuracyPanel=( DashboardPanel{ TabStrip, WeeklyCashflowAccuracyTable=( RecordsTable{ (8) RecordsCell } ) } ) ), ?notice === null: DashboardPanel{ EmptyState }, ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/forms`
`src/routes/archive/jbb/forms/+page.svelte`

```
PageTitle, ?archive !== null: FormsReceivedView=( FormsSectionTabs=( TabStrip ), DashboardPanel{ TabStrip, FormSubmissionsTable=( RecordsTable{ (5) RecordsCell, RecordsCell{ Badge } } ) } ), ?archive === null: FormsAwaitingExport=( DashboardPanel{ EmptyState } )
```

### `/archive/jbb/forms/folders`
`src/routes/archive/jbb/forms/folders/+page.svelte`

```
PageTitle, ?archive !== null: FormsFoldersView=( FormsSectionTabs=( TabStrip ), DashboardPanel{ FormFoldersTable=( RecordsTable{ (5) RecordsCell } ) } ), ?archive === null: FormsAwaitingExport=( DashboardPanel{ EmptyState } )
```

### `/archive/jbb/forms/received/[submissionId]`
`src/routes/archive/jbb/forms/received/[submissionId]/+page.svelte`

```
PageTitle, FormSubmissionView=( DashboardPanel{ ArchivedLabelledList }, ?lines.length > 0: DashboardPanel{ FormAnswerList=( ?line.table !== null && line.has…: FormAnswerTableView=( RecordsTable{ (n) RecordsCell } ), ?line.hasFiles: FormFileList ) }, ?otherFiles.length > 0: DashboardPanel{ FormFileList } )
```

### `/archive/jbb/forms/right-to-work`
`src/routes/archive/jbb/forms/right-to-work/+page.svelte`

```
PageTitle, TabStrip, DashboardPanel{ RightToWorkTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ RightToWorkCheckCell }, (2) RecordsCell{ Badge } } ) }, ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/forms/sent`
`src/routes/archive/jbb/forms/sent/+page.svelte`

```
PageTitle, ?archive !== null: FormsSentView=( FormsSectionTabs=( TabStrip ), DashboardPanel{ FormPacksTable=( RecordsTable{ (7) RecordsCell, RecordsCell{ Badge } } ) }, DashboardPanel{ FormLinksTable=( RecordsTable{ (7) RecordsCell, RecordsCell{ Badge } } ) } ), ?archive === null: FormsAwaitingExport=( DashboardPanel{ EmptyState } )
```

### `/archive/jbb/forms/training`
`src/routes/archive/jbb/forms/training/+page.svelte`

```
PageTitle, ?archive !== null: ( TabStrip, DashboardPanel{ TrainingRecordsTable=( RecordsTable{ (6) RecordsCell, RecordsCell{ Badge }, RecordsCell } ) } ), ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/forms/workstations`
`src/routes/archive/jbb/forms/workstations/+page.svelte`

```
PageTitle, ?archive !== null: ( TabStrip, DashboardPanel{ WorkstationActionsTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ Badge }, RecordsCell } ) } ), ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/internal/communications/[[category]]`
`src/routes/archive/jbb/internal/communications/[[category]]/+page.svelte`

```
FamilyCommunicationsView=( PageTitle, ( ?emails !== null: DashboardPanel{ TabStrip, FiledEmailsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ ?email.pathway !== '': Badge }, (3) RecordsCell } ) } | DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/labour/overview`
`src/routes/archive/jbb/labour/overview/+page.svelte`

```
PageTitle, ?overview !== null: ( MonthPicker, OverviewTotals=( [ (3) StatTile ] ), DashboardPanel{ OverviewWorkersTable=( RecordsTable{ (6) RecordsCell } ) }, [ (2) DashboardPanel{ OverviewCutTable=( RecordsTable{ RecordsCell, ?hasTrade: RecordsCell, (2) RecordsCell } ) } ], DashboardPanel{ SignOffsTable=( RecordsTable{ (4) RecordsCell } ) } ), ?overview === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/labour/planner`
`src/routes/archive/jbb/labour/planner/+page.svelte`

```
PageTitle, ?plan !== null: ( LabourWeekPicker, WeekPlannerTotals=( [ (3) StatTile ] ), DashboardPanel{ WeekPlannerTable=( RecordsTable{ RecordsCell{ (n) Badge }, RecordsCell, (n) RecordsCell{ Badge }, (3) RecordsCell } ) } ), ?plan === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/labour/workers`
`src/routes/archive/jbb/labour/workers/+page.svelte`

```
PageTitle, DashboardPanel{ WorkerRegistryTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ ?worker.isSoleTrader: Badge }, (2) RecordsCell, RecordsCell{ Badge } } ) }, ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/manual`
`src/routes/archive/jbb/manual/+page.svelte`

```
ManualMasterView=( PageTitle, ?hasArrived: ( TabStrip, ?families.length === 0: DashboardPanel{ EmptyState }, (n) DashboardPanel, ManualModulesTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ Badge }, (6) RecordsCell } ) ), ?!hasArrived: ArchiveNotArrived=( DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/manual/[manualModuleId]`
`src/routes/archive/jbb/manual/[manualModuleId]/+page.svelte`

```
ManualModuleView=( PageTitle, Badge, DashboardPanel{ ArchivedLabelledList }, DashboardPanel{ ProseText }, ?isBeingRevised(module): DashboardPanel{ ProseText }, DashboardPanel{ ManualVersionsTable=( RecordsTable{ (7) RecordsCell } ) }, DashboardPanel{ ManualAcknowledgementsTable=( RecordsTable{ (4) RecordsCell } ) } )
```

### `/archive/jbb/manual/view/[view]`
`src/routes/archive/jbb/manual/view/[view]/+page.svelte`

```
ManualRoleView=( PageTitle, TabStrip, ?families.length === 0: DashboardPanel{ EmptyState }, (n) ManualModuleReading=( DashboardPanel{ Badge, ProseText } ), ?!hasArrived: ArchiveNotArrived=( DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/messages`
`src/routes/archive/jbb/messages/+page.svelte`

```
PageTitle, ( ?data.conversations !== null: DashboardPanel{ ConversationsTable=( RecordsTable{ (4) RecordsCell } ) } | ArchiveNotArrived=( DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/messages/[conversationId]`
`src/routes/archive/jbb/messages/[conversationId]/+page.svelte`

```
ConversationView=( PageTitle, DashboardPanel{ (n) ChatMessageItem } )
```

### `/archive/jbb/policies`
`src/routes/archive/jbb/policies/+page.svelte`

```
PoliciesView=( PageTitle, ?hasArrived: DashboardPanel{ PoliciesTable=( RecordsTable{ (3) RecordsCell, (2) RecordsCell{ Badge }, (2) RecordsCell, ?policy.policyId === openedId: PolicySignOffList } ) }, ?!hasArrived: ArchiveNotArrived=( DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/projects`
`src/routes/archive/jbb/projects/+page.svelte`

```
PageTitle, ?archive !== null: DashboardPanel, ArchivedProjectsTable=( RecordsTable{ (5) RecordsCell, RecordsCell{ ValuationDueBadge=( ?pill !== null: Badge ) } } ), ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/projects/[projectId]/activity`
`src/routes/archive/jbb/projects/[projectId]/activity/+page.svelte`

```
PageTitle, DashboardPanel{ ActivityList=( ?lines.length === 0: EmptyState ) }
```

### `/archive/jbb/projects/[projectId]/architect-instructions`
`src/routes/archive/jbb/projects/[projectId]/architect-instructions/+page.svelte`

```
ArchitectInstructionsView=( PageTitle, DashboardPanel{ ArchitectInstructionsTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ InstructionVariationChips }, RecordsCell{ InstructionDocumentLink } } ) } )
```

### `/archive/jbb/projects/[projectId]/bid-package-invites`
`src/routes/archive/jbb/projects/[projectId]/bid-package-invites/+page.svelte`

```
PageTitle, BidPackageListTable=( RecordsTable, (2) RecordsCell, RecordsCell{ Badge }, (2) RecordsCell )
```

### `/archive/jbb/projects/[projectId]/bid-package-invites/[bidPackageId]`
`src/routes/archive/jbb/projects/[projectId]/bid-package-invites/[bidPackageId]/+page.svelte`

```
PageTitle, Badge, BidPackageSummary, BidPackageLineGroups=( RecordsTable{ (3) RecordsCell, RecordsCell{ ?line.costCode === '': Badge }, RecordsCell } ), BidPackageTenderTable=( RecordsTable, RecordsCell{ TenderFirm=( ?entry.isProspect: Badge, ?entry.email === '': Badge ) }, (2) RecordsCell, (2) RecordsCell{ Badge } ), BidPackageApproachesTable=( RecordsTable, (2) RecordsCell, RecordsCell{ Badge }, (2) RecordsCell )
```

### `/archive/jbb/projects/[projectId]/boq`
`src/routes/archive/jbb/projects/[projectId]/boq/+page.svelte`

```
PageTitle, BoqLinesTable=( RecordsTable{ (18) RecordsCell } )
```

### `/archive/jbb/projects/[projectId]/building-control`
`src/routes/archive/jbb/projects/[projectId]/building-control/+page.svelte`

```
BuildingControlView=( PageTitle, ( ?activeCase === null: DashboardPanel | ( BuildingControlCasePanel=( DashboardPanel{ Badge, ArchivedLabelledList } ), CaseDocuments=( DashboardPanel{ BuildingControlFileRows } ), DashboardPanel{ InspectionsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ Badge }, (3) RecordsCell } ) } ) ) )
```

### `/archive/jbb/projects/[projectId]/building-control/inspections/[inspectionId]`
`src/routes/archive/jbb/projects/[projectId]/building-control/inspections/[inspectionId]/+page.svelte`

```
InspectionView=( PageTitle, Badge, DashboardPanel{ ArchivedLabelledList }, InspectionPhotos=( DashboardPanel{ (n) InspectionPhotoTile } ), DashboardPanel{ BuildingControlFileRows } )
```

### `/archive/jbb/projects/[projectId]/calendar`
`src/routes/archive/jbb/projects/[projectId]/calendar/+page.svelte`

```
PageTitle, DashboardPanel{ CalendarEventsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ ?event.isCompanyEvent: Badge, ?event.isClientVisible: Badge }, RecordsCell, ?isShowingProject: RecordsCell, (2) RecordsCell } ) }
```

### `/archive/jbb/projects/[projectId]/cashflow`
`src/routes/archive/jbb/projects/[projectId]/cashflow/+page.svelte`

```
PageTitle, ?statement.isConcluded: ConcludedCashflowNotice, CashflowStatementPanel=( (5) CashflowLine, CashflowLine{ UnpaidBillsDetails=( UnpaidLinesTable=( RecordsTable{ RecordsCell, RecordsCell{ ?line.isSplit: Badge }, (16) RecordsCell } ), ?hasUnallocated: UnallocatedBillsTable=( RecordsTable{ (12) RecordsCell } ) ) }, CompletionLines=( (4) CashflowLine ) ), ?hasBuyBack: OverspendBuyBackCard=( (2) CashflowLine ), ?hasPotential: PotentialVariationsCard=( (2) CashflowLine ), CashflowNotes
```

### `/archive/jbb/projects/[projectId]/communications`
`src/routes/archive/jbb/projects/[projectId]/communications/+page.svelte`

```
PageTitle, DashboardPanel{ TabStrip, FiledEmailsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ ?email.pathway !== '': Badge }, (3) RecordsCell } ) }
```

### `/archive/jbb/projects/[projectId]/defects`
`src/routes/archive/jbb/projects/[projectId]/defects/+page.svelte`

```
DefectsView=( PageTitle, DashboardPanel{ DefectsTable=( RecordsTable{ (6) RecordsCell, RecordsCell{ Badge } } ) } )
```

### `/archive/jbb/projects/[projectId]/defects/[defectId]`
`src/routes/archive/jbb/projects/[projectId]/defects/[defectId]/+page.svelte`

```
DefectView=( PageTitle, Badge, DashboardPanel{ ArchivedLabelledList } )
```

### `/archive/jbb/projects/[projectId]/documents`
`src/routes/archive/jbb/projects/[projectId]/documents/+page.svelte`

```
DocumentsView=( ( PageTitle, ?page.ambiguousCount > 0: Badge ), DashboardPanel{ (n) RegisterSection=( DocumentsTable=( DocumentRow, RecordsTable{ (3) RecordsCell, RecordsCell{ Badge }, (2) RecordsCell{ DocumentBadges }, RecordsCell } ) ) } )
```

### `/archive/jbb/projects/[projectId]/documents/[documentId]`
`src/routes/archive/jbb/projects/[projectId]/documents/[documentId]/+page.svelte`

```
DocumentView=( DocumentPagerLinks, PageTitle, DashboardPanel{ ArchivedLabelledList }, RevisionHistory=( DashboardPanel{ (n) RevisionItem=( (2) DocumentBadges ) } ), ExtractedData=( DashboardPanel{ ExtractionSections=( ExtractionDimensions, ExtractionNotes, ExtractionShapes ) } ) )
```

### `/archive/jbb/projects/[projectId]/financials`
`src/routes/archive/jbb/projects/[projectId]/financials/+page.svelte`

```
PageTitle, FinancialsTables=( (2) DashboardPanel{ FinancialsTable=( RecordsTable{ RecordsCell, RecordsCell{ ?line.isPackage: Badge, ?line.isLocked: Badge }, (n) FinancialsFigureCell=( RecordsCell ), (2) RecordsCell, (n) FinancialsFigureCell=( RecordsCell ) } ) } ), FinancialsFootnote, PackagesSection=( DashboardPanel{ PackagesTable=( RecordsTable{ RecordsCell{ ?row.isLocked: Badge }, (7) RecordsCell } ), ?isUnpackagedShown: UnpackagedScopePanels } )
```

### `/archive/jbb/projects/[projectId]/hs`
`src/routes/archive/jbb/projects/[projectId]/hs/+page.svelte`

```
HsView=( PageTitle, DashboardPanel{ TabStrip, ( ?pane === HsPanes.actions: HsRecordsTable=( RecordsTable{ ?showsKind: RecordsCell, (2) RecordsCell, RecordsCell{ Badge }, (2) RecordsCell, RecordsCell{ ?record.hasPhoto: Badge }, RecordsCell } ) | ?pane === HsPanes.register: HsRecordsTable=( RecordsTable{ ?showsKind: RecordsCell, (2) RecordsCell, RecordsCell{ Badge }, (2) RecordsCell, RecordsCell{ ?record.hasPhoto: Badge }, RecordsCell } ) | HsAuditsTable=( RecordsTable{ (6) RecordsCell, (2) RecordsCell{ Badge } } ) ) } )
```

### `/archive/jbb/projects/[projectId]/hs/audits/[hsAuditId]`
`src/routes/archive/jbb/projects/[projectId]/hs/audits/[hsAuditId]/+page.svelte`

```
HsAuditView=( PageTitle, [ (2) Badge ], DashboardPanel{ (2) ArchivedLabelledList }, (n) DashboardPanel, HsAuditSectionTable=( RecordsTable{ RecordsCell, RecordsCell{ ?item.isAction: Badge }, (8) RecordsCell } ) )
```

### `/archive/jbb/projects/[projectId]/inventory`
`src/routes/archive/jbb/projects/[projectId]/inventory/+page.svelte`

```
PageTitle, InventoryTable=( RecordsTable{ (5) RecordsCell } )
```

### `/archive/jbb/projects/[projectId]/labour`
`src/routes/archive/jbb/projects/[projectId]/labour/+page.svelte`

```
PageTitle, ?week !== null: LabourWeekPicker, DashboardPanel{ TimesheetsTable=( RecordsTable{ RecordsCell, RecordsCell{ [ ?timesheet.isFiledLate: Badge ?timesheet.isEnteredByOffice: Badge TimesheetOnPhone=( ?timesheet.isUncoded: Badge, Badge ) ] }, RecordsCell{ ?timesheet.isUncoded: Badge }, (2) RecordsCell, RecordsCell{ Badge } } ) }, DashboardPanel{ SiteWorkersTable=( RecordsTable{ RecordsCell{ ?worker.isTakenOff: Badge } } ) }, DashboardPanel{ SiteRegisterTable=( RecordsTable{ (3) RecordsCell, RecordsCell{ ?!attendance.hasSignedOut: Badge } } ) }
```

### `/archive/jbb/projects/[projectId]/programme`
`src/routes/archive/jbb/projects/[projectId]/programme/+page.svelte`

```
ProgrammeView=( PageTitle, ProgrammeViewTabs=( TabStrip ), ?view === ProgrammeViews.program…: ProgrammeGanttView=( ?banner !== null: ProgrammeBannerNote, DashboardPanel{ ?taskRows.length > 0: ProgrammeGantt=( ProgrammeRulerHeader, (n) ProgrammeTaskRowView, ProgrammeVariationRows, ProgrammeExtensionRows ) }, DashboardPanel{ ProgrammeBaselinesList=( ?baselines.length > 0: ?baseline.programmeBaselineId ==…: Badge ) } ), ?view === ProgrammeViews.claims: ProgrammeClaimsView=( DashboardPanel{ NoticeOfDelayList=( ClaimList{ (n) ClaimCard, Badge } ) }, DashboardPanel{ ExtensionOfTimeList=( ClaimList{ ClaimCard{ ?fromNoticeReference !== null: Badge, Badge } } ) }, DashboardPanel{ LadClaimList=( ClaimList{ (n) ClaimCard, Badge } ) } ), ?view === ProgrammeViews.critica…: DashboardPanel{ CriticalRfiList=( ClaimList{ (n) ClaimCard, Badge, RequestStatusPill=( Badge ) } ) } )
```

### `/archive/jbb/projects/[projectId]/progress`
`src/routes/archive/jbb/projects/[projectId]/progress/+page.svelte`

```
PageTitle, DashboardPanel{ ProgressReportsTable=( RecordsTable{ (4) RecordsCell } ) }, DashboardPanel{ ?updates.length > 0: (n) ProgressUpdateCard=( ProgressPhotoStrip ) }
```

### `/archive/jbb/projects/[projectId]/progress/contractors-reports`
`src/routes/archive/jbb/projects/[projectId]/progress/contractors-reports/+page.svelte`

```
PageTitle, DashboardPanel{ ContractorsReportsTable=( RecordsTable{ (7) RecordsCell } ) }
```

### `/archive/jbb/projects/[projectId]/progress/contractors-reports/[reportId]`
`src/routes/archive/jbb/projects/[projectId]/progress/contractors-reports/[reportId]/+page.svelte`

```
PageTitle, DashboardPanel{ ContractorsReportFacts }, DashboardPanel{ (n) PrintedReportSection=( (n) ReportLines, ReportLines ) }
```

### `/archive/jbb/projects/[projectId]/reconciliation-audit`
`src/routes/archive/jbb/projects/[projectId]/reconciliation-audit/+page.svelte`

```
PageTitle, DashboardPanel{ ReconciliationMovesTable=( RecordsTable{ (4) RecordsCell } ) }
```

### `/archive/jbb/projects/[projectId]/requests`
`src/routes/archive/jbb/projects/[projectId]/requests/+page.svelte`

```
RequestRegisterView=( PageTitle, TabStrip, DashboardPanel{ TabStrip, RequestSearchBox, RequestRegisterTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ [ ?request.isCriticalPath: Badge ?request.isMerged: Badge ] }, (5) RecordsCell, RecordsCell{ RequestStatusPill=( Badge ) } } ) } )
```

### `/archive/jbb/projects/[projectId]/requests/[kind]`
`src/routes/archive/jbb/projects/[projectId]/requests/[kind]/+page.svelte`

```
RequestRegisterView=( PageTitle, TabStrip, DashboardPanel{ TabStrip, RequestSearchBox, RequestRegisterTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ [ ?request.isCriticalPath: Badge ?request.isMerged: Badge ] }, (5) RecordsCell, RecordsCell{ RequestStatusPill=( Badge ) } } ) } )
```

### `/archive/jbb/projects/[projectId]/requests/general`
`src/routes/archive/jbb/projects/[projectId]/requests/general/+page.svelte`

```
RequestRegisterView=( PageTitle, TabStrip, DashboardPanel{ TabStrip, RequestSearchBox, RequestRegisterTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ [ ?request.isCriticalPath: Badge ?request.isMerged: Badge ] }, (5) RecordsCell, RecordsCell{ RequestStatusPill=( Badge ) } } ) } )
```

### `/archive/jbb/projects/[projectId]/requests/variations`
`src/routes/archive/jbb/projects/[projectId]/requests/variations/+page.svelte`

```
VariationRegisterView=( PageTitle, (n) StatTile, DashboardPanel{ TabStrip, RequestSearchBox, VariationRegisterTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ VariationRequestLink }, RecordsCell{ VariationStatusPill=( Badge ) }, (3) RecordsCell } ) } )
```

### `/archive/jbb/projects/[projectId]/requests/view/[requestId]`
`src/routes/archive/jbb/projects/[projectId]/requests/view/[requestId]/+page.svelte`

```
RequestHeader=( [ RequestStatusPill=( Badge ) ?request.impliesVariation: Badge ?request.isCriticalPath: Badge ], PageTitle ), DashboardPanel{ ArchivedLabelledList }, DashboardPanel, DashboardPanel{ RequestOfficialForm=( ?formItems.length > 0: RecordsTable, (5) RecordsCell ) }, RequestResponse=( ?responseText !== '': DashboardPanel ), DashboardPanel{ RequestThread }
```

### `/archive/jbb/projects/[projectId]/settings`
`src/routes/archive/jbb/projects/[projectId]/settings/+page.svelte`

```
PageTitle, TabStrip, DashboardPanel{ ?pane === ProjectSettingsPanes.d…: ProjectDetailsPane=( ArchivedLabelledList ), ?pane === ProjectSettingsPanes.r…: ProjectRetentionPane=( ValuationDueBadge=( ?pill !== null: Badge ), ArchivedFieldsPane=( ?fields === null: EmptyState, ?fields !== null: ArchivedLabelledList ) ), ?pane === ProjectSettingsPanes.c…: ProjectContractPane=( ArchivedFieldsPane=( ?fields === null: EmptyState, ?fields !== null: ArchivedLabelledList ), ArchivedAmendmentsTable=( RecordsTable{ (4) RecordsCell } ) ), ?pane === ProjectSettingsPanes.c…: ProjectCorrespondencePane=( ArchivedContactsTable=( RecordsTable{ (5) RecordsCell } ) ) }
```

### `/archive/jbb/projects/[projectId]/site-instructions`
`src/routes/archive/jbb/projects/[projectId]/site-instructions/+page.svelte`

```
SiteInstructionsView=( PageTitle, DashboardPanel{ SiteInstructionsTable=( RecordsTable{ RecordsCell, RecordsCell{ ?instruction.needsWrittenConfirm…: Badge }, (3) RecordsCell } ) } )
```

### `/archive/jbb/projects/[projectId]/todos`
`src/routes/archive/jbb/projects/[projectId]/todos/+page.svelte`

```
PageTitle, TodoListPanel=( DashboardPanel{ TabStrip, TodosTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ Badge } } ) } )
```

### `/archive/jbb/projects/[projectId]/useful-information`
`src/routes/archive/jbb/projects/[projectId]/useful-information/+page.svelte`

```
PageTitle, UsefulInformationNotes=( ( ?notes.length === 0: DashboardPanel{ EmptyState } | (n) DashboardPanel ) )
```

### `/archive/jbb/projects/[projectId]/valuation`
`src/routes/archive/jbb/projects/[projectId]/valuation/+page.svelte`

```
PageTitle, ?statement !== null: ( TabStrip, ClaimStatementView=( Badge, (n) StatementSectionPanel=( DashboardPanel{ StatementLinesTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ StatementLineMatchForm } } ) } ), DashboardPanel{ ValuationSummaryList } ) ), ?statement === null: DashboardPanel{ EmptyState }, ValuationInvoicesPanel=( DashboardPanel{ ValuationInvoicesTable=( RecordsTable{ RecordsCell{ ?invoice.isManual: Badge }, (2) RecordsCell, RecordsCell{ InvoiceStatusCell=( Badge ) }, (3) RecordsCell } ) } )
```

### `/archive/jbb/projects/[projectId]/variations`
`src/routes/archive/jbb/projects/[projectId]/variations/+page.svelte`

```
VariationRegisterView=( PageTitle, (n) StatTile, DashboardPanel{ TabStrip, RequestSearchBox, VariationRegisterTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ VariationRequestLink }, RecordsCell{ VariationStatusPill=( Badge ) }, (3) RecordsCell } ) } )
```

### `/archive/jbb/projects/[projectId]/variations/[variationOrderId]`
`src/routes/archive/jbb/projects/[projectId]/variations/[variationOrderId]/+page.svelte`

```
VariationRecordView=( VariationHeader=( VariationStatusPill=( Badge ), PageTitle ), DashboardPanel{ ArchivedLabelledList }, DashboardPanel{ VariationLinesTable=( RecordsTable{ (10) RecordsCell } ) }, DashboardPanel{ VariationMessages }, DashboardPanel{ ArchivedLabelledList } )
```

### `/archive/jbb/projects/[projectId]/voq/[variationOrderId]`
`src/routes/archive/jbb/projects/[projectId]/voq/[variationOrderId]/+page.svelte`

```
VariationRecordView=( VariationHeader=( VariationStatusPill=( Badge ), PageTitle ), DashboardPanel{ ArchivedLabelledList }, DashboardPanel{ VariationLinesTable=( RecordsTable{ (10) RecordsCell } ) }, DashboardPanel{ VariationMessages }, DashboardPanel{ ArchivedLabelledList } )
```

### `/archive/jbb/projects/[projectId]/work-orders`
`src/routes/archive/jbb/projects/[projectId]/work-orders/+page.svelte`

```
PageTitle, TabStrip, WorkOrdersSummary, WorkOrderGroupsTable=( RecordsTable{ WorkOrderGroupCells=( (7) RecordsCell ){ ?openKeys.has(group.key): WorkOrderLinesTable=( RecordsTable{ (3) RecordsCell, RecordsCell{ ?listing !== undefined: OrderStatusBadges=( [ Badge ?billing !== undefined: (2) Badge ] ) }, (2) RecordsCell } ), WorkOrderGroupsTotal=( (7) RecordsCell ) } } ), (4) OrderListingsPanel=( RecordsTable{ (3) RecordsCell, RecordsCell{ OrderStatusBadges=( [ Badge ?billing !== undefined: (2) Badge ] ) }, RecordsCell } )
```

### `/archive/jbb/projects/[projectId]/work-orders/[workOrderId]/po`
`src/routes/archive/jbb/projects/[projectId]/work-orders/[workOrderId]/po/+page.svelte`

```
PageTitle, PurchaseOrderLetterhead, PurchaseOrderParties=( RecordsTable{ (3) RecordsCell } ), PurchaseOrderScope=( PurchaseOrderTerms ), PurchaseOrderLines=( ?lines.length > 0: RecordsTable, (14) RecordsCell ), PurchaseOrderSignatures
```

### `/archive/jbb/rate-library`
`src/routes/archive/jbb/rate-library/+page.svelte`

```
PageTitle, DashboardPanel{ RateTable=( RecordsTable{ (6) RecordsCell } ) }, ArchiveNotArrived=( DashboardPanel{ EmptyState } )
```

### `/archive/jbb/registers`
`src/routes/archive/jbb/registers/+page.svelte`

```
PageTitle, ( ?items !== null: DashboardPanel{ TabStrip, RegisterItemsTable=( RecordsTable{ (7) RecordsCell } ) } | DashboardPanel{ EmptyState } )
```

### `/archive/jbb/rfis`
`src/routes/archive/jbb/rfis/+page.svelte`

```
PageTitle, DashboardPanel{ RfisAcrossProjectsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ ?rfi.impliesVariation: Badge }, (5) RecordsCell, RecordsCell{ RequestStatusPill=( Badge ) } } ) }, ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/sales/leads`
`src/routes/archive/jbb/sales/leads/+page.svelte`

```
LeadsView=( PageTitle, ( ?hasArrived: ( FigureTiles=( (n) StatTile ), DashboardPanel{ TabStrip, LeadSearchBox, LeadsTable=( RecordsTable{ (5) RecordsCell, RecordsCell{ Badge }, (3) RecordsCell } ) } ) | DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/sales/leads/[leadId]`
`src/routes/archive/jbb/sales/leads/[leadId]/+page.svelte`

```
LeadView=( [ PageTitle Badge ], [ ( DashboardPanel{ ArchivedLabelledList }, ?lead.notes.trim() !== '': DashboardPanel{ ArchivedLabelledList }, DashboardPanel{ LeadEstimatesTable=( RecordsTable{ (5) RecordsCell, RecordsCell{ Badge } } ) }, DashboardPanel{ LeadProposalsTable=( RecordsTable{ (6) RecordsCell } ) }, DashboardPanel{ LeadTimeline=( ?timeline as activity (activity.…: LeadTimelineEntry ) } ) DashboardPanel{ LeadStageLadder } ] )
```

### `/archive/jbb/sales/leads/[leadId]/estimates/[estimateId]`
`src/routes/archive/jbb/sales/leads/[leadId]/estimates/[estimateId]/+page.svelte`

```
EstimateView=( [ PageTitle Badge ], [ ( DashboardPanel{ EstimateSectionTable=( RecordsTable{ (6) RecordsCell } ) }, DashboardPanel ) ( (2) DashboardPanel{ ArchivedLabelledList }, ?estimate.houseModel !== '': DashboardPanel{ EstimateHouseModel } ) ] )
```

### `/archive/jbb/sales/marketing`
`src/routes/archive/jbb/sales/marketing/+page.svelte`

```
PageTitle, ( ?marketing !== null: MarketingView=( MailshotPanel=( DashboardPanel{ MailshotHistoryTable=( RecordsTable{ (4) RecordsCell } ) } ), BrochuresPanel=( DashboardPanel{ EmptyState } ), ( ?page.taggedProjects as project …: DashboardPanel{ TaggedContentTable=( RecordsTable{ (2) RecordsCell } ) } | DashboardPanel{ EmptyState } ) ) | ArchiveNotArrived=( DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/sales/pipeline`
`src/routes/archive/jbb/sales/pipeline/+page.svelte`

```
PipelineView=( PageTitle, FigureTiles=( (n) StatTile ), (n) PipelineColumnView=( ?column.cards as card (card.lead…: PipelineCardView ), (n) PipelineOutcomeView, DashboardPanel{ EmptyState } )
```

### `/archive/jbb/sales/strategies`
`src/routes/archive/jbb/sales/strategies/+page.svelte`

```
PageTitle, ( ?archive !== null: StrategyCard=( Badge, StrategyCardFigures ) | DashboardPanel{ EmptyState } ), ArchiveNotArrived=( DashboardPanel{ EmptyState } )
```

### `/archive/jbb/sales/strategies/[strategyId]`
`src/routes/archive/jbb/sales/strategies/[strategyId]/+page.svelte`

```
StrategyView=( StrategyHeader=( [ PageTitle Badge ] ), StrategyFunnelTiles=( [ (6) StatTile ] ), [ ( ?strategy.researchFindings.trim(…: DashboardPanel{ KeptWriting }, DashboardPanel{ KeptWriting } ) ( DashboardPanel{ ArchivedLabelledList }, DashboardPanel{ StrategyFunnelSteps } ) ], DashboardPanel{ StrategyLeadsTable=( RecordsTable{ (3) RecordsCell, RecordsCell{ Badge }, (2) RecordsCell } ) } )
```

### `/archive/jbb/site-notes`
`src/routes/archive/jbb/site-notes/+page.svelte`

```
PageTitle, DashboardPanel{ SiteNotesTable=( RecordsTable{ (6) RecordsCell } ) }, ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/site-photos`
`src/routes/archive/jbb/site-photos/+page.svelte`

```
PageTitle, TabStrip, DashboardPanel{ SitePhotoGrid=( ?photos.length > 0: (n) SitePhotoCard=( Badge ) ) }, ?archive === null: DashboardPanel{ EmptyState }
```

### `/archive/jbb/subcontractors/communications/[[category]]`
`src/routes/archive/jbb/subcontractors/communications/[[category]]/+page.svelte`

```
FamilyCommunicationsView=( PageTitle, ( ?emails !== null: DashboardPanel{ TabStrip, FiledEmailsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ ?email.pathway !== '': Badge }, (3) RecordsCell } ) } | DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/suppliers/communications/[[category]]`
`src/routes/archive/jbb/suppliers/communications/[[category]]/+page.svelte`

```
FamilyCommunicationsView=( PageTitle, ( ?emails !== null: DashboardPanel{ TabStrip, FiledEmailsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ ?email.pathway !== '': Badge }, (3) RecordsCell } ) } | DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/todos`
`src/routes/archive/jbb/todos/+page.svelte`

```
PageTitle, ( ?data.list !== null: TodoListPanel=( DashboardPanel{ TabStrip, TodosTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ Badge } } ) } ) | ArchiveNotArrived=( DashboardPanel{ EmptyState } ) )
```

### `/archive/jbb/todos/[todoItemId]`
`src/routes/archive/jbb/todos/[todoItemId]/+page.svelte`

```
TodoView=( PageTitle, Badge, DashboardPanel{ (2) ArchivedLabelledList }, DashboardPanel{ TodoTasksList }, DashboardPanel{ TodoActivityList }, DashboardPanel{ TodosTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ Badge } } ) } )
```

### `/auth/confirm`
`src/routes/auth/confirm/+page.svelte`

```
PageTitle
```

### `/businesses`
`src/routes/businesses/+page.svelte`

```
WorkspaceHeader{ BusinessSearchForm=( [ (2) FormField Button ] ) }, ( ?refusal !== null: FormErrorNote=( ?message !== null: StatusIcon ) | DashboardPanel{ BusinessesFoundTable=( RecordsTable{ (4) RecordsCell } ) } )
```

### `/businesses/[organisationId=uuid]`
`src/routes/businesses/[organisationId=uuid]/+page.svelte`

```
WorkspaceHeader, BusinessProfilePanel=( DashboardPanel ), ?canReview: ReviewForm=( DashboardPanel{ (2) FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) } ), DashboardPanel{ ProfileReviewsTable=( RecordsTable{ (4) RecordsCell } ) }
```

### `/businesses/swaps`
`src/routes/businesses/swaps/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ SkillSwapAdsTable=( RecordsTable{ (4) RecordsCell } ) }, PostSkillSwapAdForm=( DashboardPanel{ ( TradingBusinessField=( FormField ), (2) FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } )
```

### `/businesses/swaps/[adId=uuid]`
`src/routes/businesses/swaps/[adId=uuid]/+page.svelte`

```
WorkspaceHeader, ?offerChoices.length > 0: SkillSwapOfferForm=( DashboardPanel{ TradingBusinessField=( FormField ), FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) } ), DashboardPanel{ SkillSwapOffersTable=( RecordsTable{ (3) RecordsCell, ?canAccept: RecordsCell{ AcceptOfferButton=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } } ) }
```

### `/call-outs/[token]`
`src/routes/call-outs/[token]/+page.svelte`

```
PageTitle, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), CallOutStepForms=( ?isOpen: ( ?isTheirs: Button | Button ), Button )
```

### `/case-study`
`src/routes/case-study/+page.svelte`

```
PageMeta, CaseStudyIntroSection, (n) CaseStudyBusinessSection=( CaseStudyOutcomes ), PortalScreensSection=( (n) PortalScreenCard ), CaseStudyMethodSection, DiscoveryCallSection=( DiscoveryCallButton=( ?hasCalendarIcon: LineIcon, LineIcon ) )
```

### `/clients`
`src/routes/clients/+page.svelte`

```
SalesRegisterPage=( WorkspaceHeader, Button, SalesSearchBox=( SubmitButton=( ButtonState ) ), RegisterStageTabs=( TabStrip ), ?reading.isPitchOnly: PitchStepTabs=( TabStrip ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ( ?clients.length === 0: EmptyState | ClientTable=( (n) ClientRow=( [ ?isWebsitePitch(client.stage, we…: Badge StagePill ClientRowActions ] ) ) ) )
```

### `/clients/meetings/[invitationId]`
`src/routes/clients/meetings/[invitationId]/+page.svelte`

```
LineIcon, PageTitle, MeetingSummary, DashboardPanel{ OfficeTasksTable=( RecordsTable{ RecordsCell, RecordsCell{ Badge }, RecordsCell{ ?task.hoursAWeek !== null: SavingsFigure=( FigureBasisList=( (n) Badge ) ) }, RecordsCell{ ?task.hoursBackAWeek !== null: SavingsFigure=( FigureBasisList=( (n) Badge ) ) } } ) }, DashboardPanel{ GivesBackList=( (n) SavingsFigure=( FigureBasisList=( (n) Badge ) ) ) }
```

### `/clients/patches`
`src/routes/clients/patches/+page.svelte`

```
PageTitle, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), FormErrorNote=( ?message !== null: StatusIcon ), DashboardPanel{ ReadingOrderTable=( RecordsTable{ (6) RecordsCell, RecordsCell{ ReadingOrderMoves=( [ Button (2) Button{ ArrowIcon=( LineIcon ) } ] ) } } ) }, DashboardPanel{ CoverageTable=( RecordsTable{ RecordsCell{ CoverageAreaCell=( ChevronIcon=( LineIcon ) ) }, (4) RecordsCell, RecordsCell{ ?row.ask !== null: CoverAskForm=( Button ) } } ) }, CreatePatchForm=( (2) FormField, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ), ?suggestion !== null: SuggestedDistricts=( (n) SuggestedDistrictTick ), SuggestDistrictsForm=( (2) FormField ) )
```

### `/clients/picked/[companyNumber]`
`src/routes/clients/picked/[companyNumber]/+page.svelte`

```
LineIcon, PageTitle, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ?card !== null: DashboardPanel{ FirmCardView=( ResearchTools=( [ GoogleSearchMenu ?isResearching: CopyTextButton CopyTextButton ] ), TabStrip, ( ?selectedKey === cardTabKeys.ema…: ( CardEmail=( ?approach === null: AddAnythingBox=( (2) FormField, Button, FormErrorNote ), [ ?isWaitingToGo(approach.state): PictureModal=( Button, Modal{ (3) FormField, FormErrorNote, [ Button SubmitButton ], ?picture !== null: TakeOutPictureForm } ) TestLabelModal=( ?isLabelled(testLabel): Badge, Button, Modal{ (2) FormField, FormErrorNote, [ Button SubmitButton ] } ) SendTestModal=( Button, Modal{ FormField, FormErrorNote, [ Button SubmitButton ] } ) ChangeAddressModal=( Button, Modal{ FormField, FormErrorNote, [ Button SubmitButton ] } ) ], EmailFindingKey, ?picture !== null && index === l…: EmailPicture, ?rewritableClose !== null: RewriteCloseModal=( Button, Modal{ (2) FormField, FormErrorNote, [ Button SubmitButton ] } ) ), ?isFollowedUp: FollowUps=( ?canWrite: FollowUpModal=( Button, Modal{ FormField, FormErrorNote, [ Button SubmitButton ] } ), ?canFollowUp && waiting !== null: ( Button, FormErrorNote=( ?message !== null: StatusIcon ) ) ) ) | ?selectedKey === cardTabKeys.dis…: CardDiscussion=( (n) DiscussionEntry, ?canPost: ( FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) ) ) | ?selectedKey === cardTabKeys.fin…: CardFinancials=( SummaryPoints ) | ?selectedKey === cardTabKeys.sum…: CardSummary=( ( ?hasSummary: SummaryPoints | ?isResearched: CopyTextButton ) ) | ?selectedKey === cardTabKeys.ref…: CardFindings=( CardFinding=( Button, FindingModal ), EmptyState, WarmestRouteSection=( ( (n) LineIcon, LineIcon ) ) ) | ?selectedKey === cardTabKeys.cha…: ChangesTable=( RecordsTable{ (3) RecordsCell } ) | CardPeopleAndNotes=( [ ( CardPeople, CardLinks=( Button, [ FormField Button ] ) ) CardContext=( ?hasBox: AddAnythingBox ) ], ?hasHistory: [ CardHistory ?awaitingReply !== null: ReplyForm=( (3) FormField, Button ) ] ) ) ) }, FirmActions=( [ ?isReady: Button ?canSkip: SkipFirmButton=( Button, Modal{ FormField, FormErrorNote=( ?message !== null: StatusIcon ), [ (2) Button ] } ) ] ), DashboardPanel{ PickedFirmDirectorsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ ?held === null: Button } } ) }
```

### `/clients/pipeline`
`src/routes/clients/pipeline/+page.svelte`

```
PipelineHeader=( [ PageTitle SalesSearchBox=( SubmitButton=( ButtonState ) ) HeldRepliesModal=( Button, Modal{ ?fromPeople.length === 0: EmptyState, (2) (n) HeldReplyRow=( [ FormField Button ] ) } ) TestResultsModal=( Button, Modal{ TestResultsTable=( RecordsTable{ (5) RecordsCell } ) } ) PickMoreProspectsForm=( Button ) ] ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), DashboardPanel{ ?narrowing !== null: PickedFromNote, StageChips, ?isReadyStage: SendingStrip=( [ [ (2) SendingFigure SendingFigure{ SendingFigure } ] ?roomToLineUp > 0: Button Button ], ?isShowingOptions: MoreSendingOptions=( ?goingToday > 0: SendTopNow=( SendingOptionRow{ Button }, DangerConfirmModal ), ?readyCount > roomToday: SendOverLimit=( SendingOptionRow{ Button }, DangerConfirmModal ), SendingPaceSetting=( SendingOptionRow{ [ FormField Button ] } ), AutomaticSendingSwitch=( SendingOptionRow{ ?isAdmin && isAutomatic: Button, ?isAdmin && !isAutomatic: Button }, DangerConfirmModal ) ) ), SummariseReadyPrompt=( ?batch.length > 0: CopyTextButton ), ?isResearchingStage: BatchResearchPrompt=( ?batchCount > 0: CopyTextButton ), ?isReadyStage || isResearchingSt…: PipelineFilters=( ?isFitShown || isCashShown: ?isFitShown: (n) CountedFilterChip, ?isCashShown: (n) CountedFilterChip ), ( ?stageRows.length === 0: EmptyState | ?rows.length === 0: EmptyState | ( ( ?isRankedList: ReadyRankingList=( ReadyRankingRow{ TabStrip, ?isTicking: TickedLineUpBar=( ?hasTicked: ( SendOnFields=( (2) FormField ), Button ), Button, ?!isAllTicked: Button ) } ) | PipelineFirmList ), PipelineReadingPanel=( ( ?card === null: EmptyState | ( [ CardTitle=( ?status !== null: Badge ) ?stepping !== null: FirmStepper=( [ ?previousHref === null: LineIcon LineIcon ?nextHref === null: LineIcon LineIcon ] ) ], ?ranking !== null: RankControls=( [ Button (2) Button{ ArrowIcon=( LineIcon ) } Button ] ), ?card.summary !== null: CardFit=( Badge ), FirmCardView=( ResearchTools=( [ GoogleSearchMenu ?isResearching: CopyTextButton CopyTextButton ] ), TabStrip, ( ?selectedKey === cardTabKeys.ema…: ( CardEmail=( ?approach === null: AddAnythingBox, [ ?isWaitingToGo(approach.state): PictureModal TestLabelModal SendTestModal ChangeAddressModal ], EmailFindingKey, ?picture !== null && index === l…: EmailPicture, ?rewritableClose !== null: RewriteCloseModal ), ?isFollowedUp: FollowUps=( ?canWrite: FollowUpModal, ?canFollowUp && waiting !== null: ( Button, FormErrorNote ) ) ) | ?selectedKey === cardTabKeys.dis…: CardDiscussion=( (n) DiscussionEntry, ?canPost: ( FormField, Button, FormErrorNote ) ) | ?selectedKey === cardTabKeys.fin…: CardFinancials=( SummaryPoints ) | ?selectedKey === cardTabKeys.sum…: CardSummary=( ( ?hasSummary: SummaryPoints | ?isResearched: CopyTextButton ) ) | ?selectedKey === cardTabKeys.ref…: CardFindings=( CardFinding, EmptyState, WarmestRouteSection ) | ?selectedKey === cardTabKeys.cha…: ChangesTable=( RecordsTable{ (3) RecordsCell } ) | CardPeopleAndNotes=( [ ( CardPeople, CardLinks ) CardContext ], ?hasHistory: [ CardHistory ?awaitingReply !== null: ReplyForm ] ) ) ) ) ), ?ranking !== null: LineUpControls=( [ ?isLinedUp: Button Button ] ), FirmActions=( [ ?isReady: Button ?canSkip: SkipFirmButton=( Button, Modal{ FormField, FormErrorNote, [ (2) Button ] } ) ] ) ) ) ) }
```

### `/clients/prospect`
`src/routes/clients/prospect/+page.svelte`

```
LineIcon, PageTitle, ( ?!data.isConfigured: FormErrorNote=( ?message !== null: StatusIcon ) | ProspectSearchForm=( (2) FormField, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) ), ?companies !== null && companies…: EmptyState, ?companies !== null && companies…: ProspectResultTable=( [ (2) ( ProspectSeedFields, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) ] )
```

### `/clients/research`
`src/routes/clients/research/+page.svelte`

```
LineIcon, PageTitle, AskClaudeToResearch=( ?clientId === null: FormField, CopyTextButton )
```

### `/clients/scoreboard`
`src/routes/clients/scoreboard/+page.svelte`

```
PageTitle, SalesScoreboardTable=( RecordsTable{ (5) RecordsCell } ), DashboardPanel{ SalesLeaderboardTable=( RecordsTable{ (6) RecordsCell } ) }
```

### `/clients/search`
`src/routes/clients/search/+page.svelte`

```
PageTitle, SalesSearchBox=( SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), FormErrorNote=( ?message !== null: StatusIcon ), ?hasSearched: DashboardPanel{ FoundRecordsTable=( RecordsTable{ (3) RecordsCell } ) }, ?look !== null: CompaniesHouseLookResults=( ( ?companies.length === 0: EmptyState | ProspectResultTable=( [ (2) ( ProspectSeedFields, SubmitButton=( ButtonState ) ) ] ) ), ( ?officers.length === 0: EmptyState | OfficerResultList=( SubmitButton=( ButtonState ) ) ) )
```

### `/clients/skills`
`src/routes/clients/skills/+page.svelte`

```
PageTitle, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), (n) SalesSkillPanel=( DashboardPanel{ FormField, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ), SalesSkillHistory=( (n) SalesSkillVersionRow=( SubmitButton ) ) } )
```

### `/company`
`src/routes/company/+page.svelte`

```
LegalArticle=( LegalSections )
```

### `/complaints`
`src/routes/complaints/+page.svelte`

```
LegalArticle=( LegalSections )
```

### `/connect`
`src/routes/connect/+page.svelte`

```
PageMeta, PageTitle, ConnectAddressStep=( ConnectSection{ CopyTextButton } ), ConnectPlanStep=( ConnectSection ), ConnectPromptStep=( ConnectSection{ CopyTextButton } ), ConnectNoClaudeYet
```

### `/contact`
`src/routes/contact/+page.svelte`

```
PageMeta, [ ?data.isAwaitingAccess: AwaitingAccessNotice ( ?isSent: DiscoveryCallThankYou, ?!isSent: DiscoveryCallForm=( [ (6) FormField ], FormField, FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) ) ]
```

### `/demo`
`src/routes/demo/+page.svelte`

```
PageMeta, DemoStartSection=( (n) DemoKindChoiceCard=( SubmitButton=( ButtonState ) ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ) )
```

### `/demo/[token]`
`src/routes/demo/[token]/+page.svelte`

```
PageMeta, DemoConnectSection=( CopyTextButton ), DemoQuestionsSection, DemoMoneySection, DemoLinkedSystemsSection=( (n) DemoLinkedSystemRow ), DemoBrainSection, DemoActivitySection=( (n) DemoActivityRow, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), DemoOwnSystemSection
```

### `/first-terms/[token]`
`src/routes/first-terms/[token]/+page.svelte`

```
PageTitle, ?data.isVersionInForce: FirstTermsWording, ?acceptance === null && data.isV…: ( FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), FirstTermsAcceptanceForm=( (2) FormField, Button ) )
```

### `/ideas`
`src/routes/ideas/+page.svelte`

```
IdeasPageHeader=( WorkspaceHeader{ (2) Button } ){ FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), IdeaCategoryChips, DashboardPanel{ IdeasTable=( RecordsTable{ RecordsCell{ IdeaRankButtons=( Button{ LineIcon } ) }, RecordsCell{ ?wasProject(idea): Badge }, RecordsCell{ Badge }, (2) RecordsCell, RecordsCell{ [ (2) Button ?!wasProject(idea): Button ] } } ) }, IdeaDialogBoxes=( Modal{ IdeaForm=( FormField, IdeaCategoryField=( FormField ), FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) }, Modal{ MoveProjectForm=( FormField, IdeaCategoryField=( FormField ), FormErrorNote=( ?message !== null: StatusIcon ), Button ) }, ?idea !== null: Modal, IdeaForm=( FormField, IdeaCategoryField=( FormField ), FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ), Modal{ PromoteIdeaForm=( FormErrorNote=( ?message !== null: StatusIcon ), Button ) }, DangerConfirmModal=( DangerConfirmForm=( FormErrorNote, SubmitButton ) ) ) }
```

### `/leads`
`src/routes/leads/+page.svelte`

```
SalesRegisterPage=( WorkspaceHeader, Button, SalesSearchBox=( SubmitButton=( ButtonState ) ), RegisterStageTabs=( TabStrip ), ?reading.isPitchOnly: PitchStepTabs=( TabStrip ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ( ?clients.length === 0: EmptyState | ClientTable=( (n) ClientRow=( [ ?isWebsitePitch(client.stage, we…: Badge StagePill ClientRowActions ] ) ) ) ){ ?selfConnected.length > 0: SelfConnectedPanel=( DashboardPanel{ (n) SelfConnectedRow=( [ (2) SubmitButton=( ButtonState ) ] ) } ), ?followUpsDue.length > 0: FollowUpsPanel=( DashboardPanel{ (n) FollowUpRow } ), AddLeadForm=( ( ?leadKind === leadKinds.person: AddPersonForm=( SubmitButton=( ButtonState ) ) | ( BroughtInBySelect, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) ) ) }
```

### `/links`
`src/routes/links/+page.svelte`

```
PageMeta, LinkPageProfile=( BrandWordmark, PageTitle ), LinkPageLinkList=( (n) LineIcon, LineIcon, EmptyState )
```

### `/my-board`
`src/routes/my-board/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ MyBoardTable=( RecordsTable{ RecordsCell, RecordsCell{ Badge }, (2) RecordsCell } ) }
```

### `/newsletter`
`src/routes/newsletter/+page.svelte`

```
PageMeta, PageTitle, NewsletterSignUpForm=( ( SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ), FormErrorNote=( ?message !== null: StatusIcon ) ) )
```

### `/newsletter/unsubscribe/[token]`
`src/routes/newsletter/unsubscribe/[token]/+page.svelte`

```
PageTitle, Button
```

### `/notifications`
`src/routes/notifications/+page.svelte`

```
[ PageTitle ?hasUnread: MarkAllReadForm=( SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) ], ( ?notificationGroups.length === 0: Button | (n) NotificationRow=( SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) )
```

### `/oauth/authorize`
`src/routes/oauth/authorize/+page.svelte`

```
PageTitle, [ (2) SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ]
```

### `/open-your-business`
`src/routes/open-your-business/+page.svelte`

```
PageTitle, CompanySearchForm=( FormField, Button ), FirstTermsWording, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ?hasFoundCompanies: OpeningForm=( (n) CompanyChoiceRow, (2) FormField, Button )
```

### `/organisations`
`src/routes/organisations/+page.svelte`

```
OrganisationsPageHeader=( WorkspaceHeader ){ FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ( ?organisations.length === 0: EmptyState | OrganisationRegister=( (n) OrganisationRow ) ), Modal{ NewOrganisationForm=( OrganisationDetailsFields=( FormField, (n) OrganisationDetailInput=( FormField ) ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) } }
```

### `/organisations/[organisationId=uuid]`
`src/routes/organisations/[organisationId=uuid]/+page.svelte`

```
WorkspaceHeader, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), OrganisationOverviewTabs=( TabStrip, ( ?shownTab === organisationOvervi…: OrganisationPeoplePanel=( ?canManage: Button, DashboardPanel{ RecordsTable{ OrganisationMemberCells=( RecordsCell{ PersonLine }, RecordsCell{ Badge }, RecordsCell, ?canManage: RecordsCell{ Button }, Button ) } }, ?accountClosures.length > 0: AccountClosuresSection=( DashboardPanel{ (n) AccountClosureCard } ), Modal{ InviteMemberForm=( SmallCapsField, FormErrorNote, SubmitButton ) }, ?memberAwaitingRemoval !== null: DangerConfirmModal=( DangerConfirmForm ) ) | ?shownTab === organisationOvervi…: OrganisationDetailsPanel=( ?canManage: Button, [ (n) DashboardPanel{ OrganisationDetailList } OrganisationVatPanel=( DashboardPanel{ ?canManage: Button }, Modal{ OrganisationVatForm } ) OrganisationConnectorPanel=( DashboardPanel{ CopyTextButton } ) OrganisationConnectorsFound=( DashboardPanel{ RecordsTable{ (2) RecordsCell } } ) ], Modal{ OrganisationDetailsForm=( OrganisationDetailsFields, FormErrorNote, SubmitButton ) } ) | ?shownTab === organisationOvervi…: OrganisationModulesPanel=( DashboardPanel{ RecordsTable{ OrganisationModuleCells=( RecordsCell, RecordsCell{ Badge }, ?canSwitch: RecordsCell{ Button } ) } } ) | ?shownTab === organisationOvervi…: OrganisationDirectorsPanel=( ?canNameAnother: Button, DashboardPanel{ RecordsTable{ OrganisationDirectorCells=( RecordsCell{ PersonLine }, RecordsCell, ?canName: RecordsCell{ ?director.accountId !== null: Button } ) } }, Modal{ NameDirectorForm=( FormField, FormErrorNote, SubmitButton ) } ) | ?shownTab === organisationOvervi…: OrganisationBillingPanel=( Button, ( ?billing.schedules as schedule (…: BillingScheduleSection=( DashboardPanel{ BillingScheduleMenu, BillingScheduleLinesTable } ) | EmptyState ), ?billing.azureCost !== null: BilledAzureCostSection=( DashboardPanel{ [ ?hasReading && azureCost.isHalfO…: Badge Badge ] } ), ?serviceEnding !== null && hasSe…: ServiceEndConfirmationsSection=( DashboardPanel{ SubmitButton, (n) ServiceEndConfirmationCard } ), BilledInvoicesTable=( DashboardPanel{ RecordsTable{ (4) RecordsCell, RecordsCell{ Badge }, RecordsCell } } ), ?openForm !== null: Modal{ BillingScheduleForm=( BillingScheduleSettingsFields, BillingScheduleLineRows, FormErrorNote, SubmitButton ) } ) | ?shownTab === organisationOvervi…: ReceptionistMinutesPanel=( ?canBuy || canAssign: ?canBuy && hasPrice: Button, ?canAssign: Button, DashboardPanel, DashboardPanel{ MinuteEntriesTable=( RecordsTable{ (4) RecordsCell } ) }, ?canBuy && hasPrice: Modal{ BuyMinutesForm=( FormField, FormErrorNote, SubmitButton ) }, ?canAssign: Modal{ AssignMinutesForm=( (2) FormField, FormErrorNote, SubmitButton ) } ) | ?shownTab === organisationOvervi…: OrganisationDataPanel=( Button, ?canDownload: Button, DashboardPanel, DashboardPanel{ RecordsTable{ OrganisationExportCells=( RecordsCell, RecordsCell{ PersonLine }, RecordsCell ) } } ) ) ), DangerConfirmModal=( DangerConfirmForm=( FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) )
```

### `/organisations/[organisationId=uuid]/boardroom`
`src/routes/organisations/[organisationId=uuid]/boardroom/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ BoardMeetingsTable=( RecordsTable{ MeetingStageBadge=( Badge ) } ) }, CallMeetingPanel=( DashboardPanel{ [ (2) FormField ], FormField, (n) AgendaItemFields=( FormField, [ FormField ?canRemove: Button ] ), [ (2) Button ] } )
```

### `/organisations/[organisationId=uuid]/boardroom/[meetingId]`
`src/routes/organisations/[organisationId=uuid]/boardroom/[meetingId]/+page.svelte`

```
WorkspaceHeader{ MeetingStageBadge=( Badge ) }, ?minutes.isClosed: MeetingMinutesPanel=( DashboardPanel{ ?minutes.latestVersion !== null: Badge, CopyTextButton, WriteMinutesForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ), ?minutes.canAnswer && minutes.la…: MinutesAnswerForm=( FormField, [ (2) Button ] ), (n) MinutesVersionEntry=( ?answers.length > 0: (n) MinutesAnswerEntry=( DirectorAnswerEntry ) ) } ), MeetingAgendaPanel=( DashboardPanel{ (n) AgendaItemEntry=( [ Badge ?item.isAnyOtherBusiness: Badge ], ?item.canRevise: ReviseAgendaItem=( RewordAgendaItemForm, FormErrorNote, Button ), ?papers.length > 0: (n) BoardPaperEntry, ?item.canAddPaper: AddPaperForm=( (3) FormField, FormErrorNote, Button ), AgendaItemBriefing=( ?ownBrief !== null: OwnBriefSummary, ?briefing.canBrief: BoardBriefForm ), ItemRoomTalk=( ?badge !== null: Badge, ?said.length > 0: (n) BoardContributionEntry ), ?item.held !== null: HeldPieceCard=( [ (2) Button ] ), ?item.decision !== null: ItemDecision=( Badge, ?answers.length > 0: (n) DecisionAnswerEntry, ?decision.canAnswer: DecisionAnswerForm ), ItemActions=( ?entries.length > 0 || actions.c…: ( ?entries.length > 0: (n) BoardActionEntry, ?actions.canRaiseAgain: Button ), ?actions.canRecord: BoardActionForm ) ), ?withdrawnTitles.length > 0: WithdrawnAgendaItems } ), ?close.canClose: MeetingClosePanel=( DashboardPanel{ Button } ), ?meeting.ownClaude !== null: OwnClaudePanel=( DashboardPanel{ [ Badge ?ownClaude.isAskingFirst: Badge ], ?ownClaude.canChange: ( [ (2) SeatSettingForm=( Button ) ], SteerNoteForm=( FormField, Button ) ), SteerNotesList } ), MeetingFactsPanel=( DashboardPanel{ DecisionRuleForm=( (3) FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) } )
```

### `/organisations/[organisationId=uuid]/books`
`src/routes/organisations/[organisationId=uuid]/books/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), ?tabs.length > 0: TabStrip, BooksPeriodForm=( Button ), BooksClosingForm=( Button ), FinalisePeriodForm=( [ (2) FormField Button ] ), LedgerPostingPanel=( DashboardPanel{ [ (3) Button ] }, JournalModal=( Modal{ [ (2) FormField ], JournalLineRows=( (2) Button ), FormErrorNote=( ?message !== null: StatusIcon ), Button } ), (2) MonthEndEntryModal=( Modal{ ( ?isPrepayment: (3) FormField | (2) FormField ), MonthEndCostFields=( (3) FormField ), FormErrorNote=( ?message !== null: StatusIcon ), Button } ) ), DashboardPanel{ ?shownStatement !== undefined: StatementTable=( RecordsTable{ RecordsCell, StatementFigureCell=( RecordsCell ) } ) }
```

### `/organisations/[organisationId=uuid]/books/accounts/[accountCode]`
`src/routes/organisations/[organisationId=uuid]/books/accounts/[accountCode]/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ AccountEntriesTable=( RecordsTable{ (3) RecordsCell, (3) StatementFigureCell=( RecordsCell ), (5) RecordsCell, StatementFigureCell=( RecordsCell ) } ) }
```

### `/organisations/[organisationId=uuid]/books/aged-debts`
`src/routes/organisations/[organisationId=uuid]/books/aged-debts/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ AgeBandTotals }, DashboardPanel{ AgedDebtsTable=( RecordsTable{ RecordsCell, (n) RecordsCell, (2) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/aged-debts/[customerId=uuid]`
`src/routes/organisations/[organisationId=uuid]/books/aged-debts/[customerId=uuid]/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ ChaseStandingsTable=( RecordsTable{ (5) RecordsCell, RecordsCell{ ChaseHoldForm=( ?hold === null: [ Button FormErrorNote=( ?message !== null: StatusIcon ) ], Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } } ) }, DashboardPanel{ ChaserList=( ?hasChasers: (n) ChaserCard=( [ (2) Button ], FormErrorNote=( ?message !== null: StatusIcon ) ) ) }, ?hasDebts: ( DashboardPanel{ WriteChaserForm=( ChaseInvoiceTicks, (4) FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) ) }, DashboardPanel{ RecordChaseForm=( ChaseInvoiceTicks, [ (2) FormField ], FormField, [ (3) FormField ], Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } ), DashboardPanel{ ChasesTable=( RecordsTable{ RecordsCell, ?customerNameOf !== null: RecordsCell, (7) RecordsCell } ) }, FiledEmailsSection=( RecordsTable{ FiledEmailCells=( (4) RecordsCell, RecordsCell{ [ ?email.tagId === null: Button Button ] } ) }, ?tagging !== undefined: TagEmailForm=( ?taggableEmails.length > 0: (n) TagEmailRow=( [ Button ?tracker.errorMessage !== null: FormErrorNote ] ) ) )
```

### `/organisations/[organisationId=uuid]/books/approvals`
`src/routes/organisations/[organisationId=uuid]/books/approvals/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), AwaitingApprovalPanel=( DashboardPanel{ (2) AwaitingApprovalList=( ?canApprove: ApprovalDecisionForms=( BooksPressButton, FormField, FormErrorNote, Button ) ) } ), DashboardPanel{ RecordApproversTable=( RecordsTable{ RecordsCell, RecordsCell{ ?canChoose && !approver.isFixed: RecordApproverForm=( [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) }, RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/bank`
`src/routes/organisations/[organisationId=uuid]/books/bank/+page.svelte`

```
WorkspaceHeader{ Button }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ BankFeedPanel=( Badge, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), ?canManage: ( StarlingTokenForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ), ?standing.isConnected: Button ) ) }, TabStrip, DashboardPanel{ BankLinesTable=( RecordsTable{ (3) RecordsCell, (3) StatementFigureCell=( RecordsCell ), RecordsCell, RecordsCell{ BankLineMatchCell=( ( ?line.isMatched: BooksPressButton=( Button, FormErrorNote ) | Button ), Button, BankLineMatchModal=( Modal{ ( ?isMoneyIn: BankLineInvoiceField | BankLineCostFields ), FormErrorNote, Button } ), BankLineDeleteModal=( Modal{ BooksPressButton } ) ) } } ) }, BankRulesPanel=( DashboardPanel{ Button, BooksPressButton=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ) }, BankRuleModal=( Modal{ BankRuleFields=( (5) FormField, ?isCost: FormField ), FormErrorNote=( ?message !== null: StatusIcon ), Button } ) ), BankStatementModal=( Modal{ (2) FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } )
```

### `/organisations/[organisationId=uuid]/books/cashflow`
`src/routes/organisations/[organisationId=uuid]/books/cashflow/+page.svelte`

```
WorkspaceHeader{ (2) Button }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ CostCentreFilter=( [ FormField Button ] ), CashflowWeeksTable=( RecordsTable{ RecordsCell, (n) RecordsCell, (3) RecordsCell } ) }, DashboardPanel{ ForecastAgainstActualTable=( RecordsTable{ (6) RecordsCell } ) }, DashboardPanel{ CashflowForecastTable=( RecordsTable{ (5) RecordsCell } ) }, DashboardPanel{ CostProjectionTable=( RecordsTable{ (6) RecordsCell } ) }, DashboardPanel{ CashflowItemsTable=( RecordsTable{ (6) RecordsCell, RecordsCell{ CashflowItemPlacingForm=( [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) }, RecordsCell{ CashflowItemCostCentreForm=( [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) }, RecordsCell{ CashflowItemChangeCell=( Button, CashflowItemModal=( Modal{ CashflowItemFields, FormErrorNote, Button } ) ) } } ) }, (n) DashboardPanel, LoanBudgetPresses=( [ (3) Button ], LoanBudgetModal=( Modal{ LoanBudgetFields=( (7) FormField ), FormErrorNote=( ?message !== null: StatusIcon ), Button } ), LoanDrawModal=( Modal{ (2) FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } ), BudgetLineModal=( Modal{ (3) FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } ) ), LoanBudgetLinesTable=( RecordsTable{ (6) RecordsCell, RecordsCell{ BudgetLinePresses=( [ Button ?line.isApproved: Button BooksPressButton=( Button, FormErrorNote ) ] ) } }, ?chosenLine !== null: ( BudgetLineModal=( Modal{ (3) FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } ), LoanSpendModal=( Modal{ (3) FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } ) ) ), CashflowItemModal=( Modal{ CashflowItemFields=( [ (7) FormField ] ), FormErrorNote=( ?message !== null: StatusIcon ), Button } ), LoanBudgetModal=( Modal{ LoanBudgetFields=( (7) FormField ), FormErrorNote=( ?message !== null: StatusIcon ), Button } )
```

### `/organisations/[organisationId=uuid]/books/cashflow/snapshots`
`src/routes/organisations/[organisationId=uuid]/books/cashflow/snapshots/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ ForecastAgainstActualTable=( RecordsTable{ (6) RecordsCell } ) }, DashboardPanel{ CashflowSnapshotsTable=( RecordsTable{ (3) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/cashflow/snapshots/[snapshotId=uuid]`
`src/routes/organisations/[organisationId=uuid]/books/cashflow/snapshots/[snapshotId=uuid]/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ CashflowWeeksTable=( RecordsTable{ RecordsCell, (n) RecordsCell, (3) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/cashflow/weeks/[weekOf]`
`src/routes/organisations/[organisationId=uuid]/books/cashflow/weeks/[weekOf]/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ WeekEntriesTable=( RecordsTable{ (6) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/chart`
`src/routes/organisations/[organisationId=uuid]/books/chart/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ BooksSettingsForm=( [ BooksSettingsTextFields=( (8) FormField ) (3) FormField ], FormErrorNote=( ?message !== null: StatusIcon ), Button ) }, LedgerAccountsPanel=( DashboardPanel{ Button, RecordsTable{ (4) RecordsCell, RecordsCell{ LedgerAccountCell=( [ Button ?account.isArchived: BooksPressButton=( Button, FormErrorNote ) ?!account.isSystem: BooksPressButton=( Button, FormErrorNote ) ], Modal{ FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } ) } } }, AddLedgerAccountModal=( Modal{ (3) FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } ) ), CostCentresPanel=( DashboardPanel{ [ Button FormErrorNote=( ?message !== null: StatusIcon ) ], RecordsTable{ (2) RecordsCell, RecordsCell{ CostCentreCell=( [ [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ?costCentre.isArchived: BooksPressButton=( Button, FormErrorNote ) BooksPressButton=( Button, FormErrorNote ) ] ) } } } )
```

### `/organisations/[organisationId=uuid]/books/chases`
`src/routes/organisations/[organisationId=uuid]/books/chases/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ ChasesDueTable=( RecordsTable{ (4) RecordsCell } ) }, DashboardPanel{ ChaserList=( ?hasChasers: (n) ChaserCard=( [ (2) Button ], FormErrorNote=( ?message !== null: StatusIcon ) ) ) }, DashboardPanel{ ChasesTable=( RecordsTable{ RecordsCell, ?customerNameOf !== null: RecordsCell, (7) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/cis`
`src/routes/organisations/[organisationId=uuid]/books/cis/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ CisReturnMonthsTable=( RecordsTable{ (4) RecordsCell } ) }, DashboardPanel{ CisContractorForm=( [ (3) FormField FormErrorNote=( ?message !== null: StatusIcon ) Button ] ) }
```

### `/organisations/[organisationId=uuid]/books/cis/[taxMonth]`
`src/routes/organisations/[organisationId=uuid]/books/cis/[taxMonth]/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ CisReturnLinesTable=( RecordsTable{ (6) RecordsCell } ) }, CisHmrcPanel=( DashboardPanel{ ?isWaitingForHmrc: BooksPressButton=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ), ?canSendToHmrc: SendCisReturnForm=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } ), ?canMarkFiled: DashboardPanel{ BooksPressButton=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ) }
```

### `/organisations/[organisationId=uuid]/books/costs`
`src/routes/organisations/[organisationId=uuid]/books/costs/+page.svelte`

```
WorkspaceHeader{ (2) Button }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), TabStrip, DashboardPanel{ CostsTable=( RecordsTable{ (5) RecordsCell, RecordsCell{ ?cost.paidOn === null: CostPaidForm=( [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) } } ) }
```

### `/organisations/[organisationId=uuid]/books/costs/[expenseId=uuid]`
`src/routes/organisations/[organisationId=uuid]/books/costs/[expenseId=uuid]/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ CostAllocationsTable=( RecordsTable{ (3) RecordsCell } ) }, DashboardPanel{ MapCostForm=( (n) MapCostRow=( (2) FormField ), Button, FormErrorNote=( ?message !== null: StatusIcon ) ) }, ?cis.isSubcontractor: BillCisPanel=( DashboardPanel{ ?canTake: TakeCisForm=( [ FormField FormErrorNote=( ?message !== null: StatusIcon ) Button ] ) } ), DeleteCostPanel=( DashboardPanel{ Button }, DangerConfirmModal=( DangerConfirmForm=( FormErrorNote, SubmitButton ) ) )
```

### `/organisations/[organisationId=uuid]/books/costs/mapping`
`src/routes/organisations/[organisationId=uuid]/books/costs/mapping/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ CostsToMapTable=( RecordsTable{ (6) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/costs/new`
`src/routes/organisations/[organisationId=uuid]/books/costs/new/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ RecordCostForm=( [ (3) FormField CostVatFields=( ?vatChoice.isVatRegistered: FormField, FormField ) CostCodingFields=( (3) FormField ) BillFields=( (3) FormField ) ], FormErrorNote=( ?message !== null: StatusIcon ), Button ) }
```

### `/organisations/[organisationId=uuid]/books/finalised`
`src/routes/organisations/[organisationId=uuid]/books/finalised/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ RecordsTable{ (2) RecordsCell } }
```

### `/organisations/[organisationId=uuid]/books/finalised/[periodId=uuid]`
`src/routes/organisations/[organisationId=uuid]/books/finalised/[periodId=uuid]/+page.svelte`

```
WorkspaceHeader, (n) DashboardPanel, StatementTable=( RecordsTable{ RecordsCell, StatementFigureCell=( RecordsCell ) } )
```

### `/organisations/[organisationId=uuid]/books/invoices`
`src/routes/organisations/[organisationId=uuid]/books/invoices/+page.svelte`

```
WorkspaceHeader{ (4) Button }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), TabStrip, DashboardPanel{ ( ?isInvoiceTab(selectedTab): InvoicesTable=( RecordsTable{ (6) RecordsCell, RecordsCell{ Badge }, RecordsCell } ) | ?selectedTab === SetApartTabs.cu…: BooksCustomersTable=( RecordsTable{ (5) RecordsCell, RecordsCell{ CustomerChangeCell=( Button, ChangeCustomerModal=( Modal{ CustomerFields, FormErrorNote, Button, ( ?customer.isArchived: BooksPressButton | BooksPressButton ) } ) ) } } ) | BillingSchedulesTable=( RecordsTable{ (7) RecordsCell, RecordsCell{ BillingSchedulePresses=( ( ?schedule.isPaused: BooksPressButton=( Button, FormErrorNote ) | BooksPressButton=( Button, FormErrorNote ) ), [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) } } ) ) }, AddCustomerModal=( Modal{ CustomerFields=( (4) FormField ), FormErrorNote=( ?message !== null: StatusIcon ), Button } ), BillingRunModal=( Modal{ BooksPressButton=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } )
```

### `/organisations/[organisationId=uuid]/books/invoices/[invoiceId]`
`src/routes/organisations/[organisationId=uuid]/books/invoices/[invoiceId]/+page.svelte`

```
InvoiceDocumentPage=( PrintOnPaper{ WorkspaceHeader{ Badge, (2) Button }, DashboardPanel{ InvoiceDocument=( [ InvoiceDocumentParty=( InvoiceDocumentFacts ) InvoiceDocumentFacts ], InvoiceDocumentParty=( InvoiceDocumentFacts ), BilledLinesTable=( RecordsTable{ (4) RecordsCell, ?isCharged: RecordsCell, (6) RecordsCell, ?isCharged: (3) RecordsCell } ), InvoiceDocumentFacts, ?isSayingHowToPay(document): InvoiceDocumentPayment=( InvoiceDocumentFacts ) ) } } ){ ?hasPresses || pressMessage !== …: InvoicePressesPanel=( DashboardPanel{ FlashMessage=( ?message !== undefined && messag…: StatusIcon ), ?standing !== null: InvoiceApprovalSection=( ?isAwaiting && canApprove: ApprovalDecisionForms=( BooksPressButton, FormField, FormErrorNote, Button ) ), ?presses.canIssue && isCleared: BooksPressButton=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ), ?presses.canSend: InvoiceSendForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ), ?presses.canRecordPayment: InvoicePaymentForm=( [ (2) FormField ], FormErrorNote=( ?message !== null: StatusIcon ), Button ), ?presses.canVoid: Button, ?presses.canChange || presses.ca…: InvoiceRecordPresses=( [ ?presses.canChange: Button ?presses.canDelete: Button ], DangerConfirmModal=( DangerConfirmForm ) ) }, DangerConfirmModal=( DangerConfirmForm=( FormErrorNote, SubmitButton ) ) ), ?quoteSource !== null: InvoiceQuoteSourcePanel=( DashboardPanel ), InvoiceCostsPanel=( DashboardPanel ), InvoiceDateHistoryPanel=( DashboardPanel{ ?canChangeDate || redateMessage …: ( FlashMessage=( ?message !== undefined && messag…: StatusIcon ), ?canChangeDate: InvoiceRedateForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) ), InvoiceDateChangesTable=( RecordsTable{ (4) RecordsCell } ) } ) }
```

### `/organisations/[organisationId=uuid]/books/invoices/[invoiceId]/change`
`src/routes/organisations/[organisationId=uuid]/books/invoices/[invoiceId]/change/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ DraftInvoiceForm=( [ BillingCustomerField=( FormField ) (4) FormField ], BillingScheduleLineRows=( (n) BillingScheduleLineRow=( (5) FormField, ?isVatRegistered: FormField, Button ), Button ), FormErrorNote=( ?message !== null: StatusIcon ), Button ) }
```

### `/organisations/[organisationId=uuid]/books/invoices/new`
`src/routes/organisations/[organisationId=uuid]/books/invoices/new/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ DraftInvoiceForm=( [ BillingCustomerField=( FormField ) (4) FormField ], BillingScheduleLineRows=( (n) BillingScheduleLineRow=( (5) FormField, ?isVatRegistered: FormField, Button ), Button ), FormErrorNote=( ?message !== null: StatusIcon ), Button ) }
```

### `/organisations/[organisationId=uuid]/books/invoices/new-schedule`
`src/routes/organisations/[organisationId=uuid]/books/invoices/new-schedule/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ NewBillingScheduleForm=( BillingCustomerField=( FormField ), BillingScheduleSettingsFields=( [ (7) FormField ] ), BillingScheduleLineRows=( (n) BillingScheduleLineRow=( (5) FormField, ?isVatRegistered: FormField, Button ), Button ), FormErrorNote=( ?message !== null: StatusIcon ), Button ) }
```

### `/organisations/[organisationId=uuid]/books/loans`
`src/routes/organisations/[organisationId=uuid]/books/loans/+page.svelte`

```
WorkspaceHeader{ Button }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ LoansTable=( RecordsTable{ (4) RecordsCell } ) }, ?openedLoan !== null: LoanStatementModal=( Modal{ LoanStatementTable=( RecordsTable{ RecordsCell, RecordsCell{ ?row.isOverdrawn: Badge }, (3) StatementFigureCell=( RecordsCell ) } ), LoanAccountChangeForm=( LoanAccountFields=( (2) FormField ), FormErrorNote=( ?message !== null: StatusIcon ), Button, ( ?loan.isClosed: BooksPressButton=( Button, FormErrorNote ) | BooksPressButton=( Button, FormErrorNote ) ) ) } ), OpenLoanAccountModal=( Modal{ LoanAccountFields=( (2) FormField ), FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } )
```

### `/organisations/[organisationId=uuid]/books/margins`
`src/routes/organisations/[organisationId=uuid]/books/margins/+page.svelte`

```
WorkspaceHeader{ BooksPeriodForm=( Button ) }, (3) DashboardPanel{ MarginTable=( RecordsTable{ (6) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/pay-runs`
`src/routes/organisations/[organisationId=uuid]/books/pay-runs/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ PayRunDayForm=( [ FormField Button ] ), PayRunDraftForm=( (n) PayeeTickRow, FormErrorNote=( ?message !== null: StatusIcon ), Button ) }, DashboardPanel{ PayRunsTable=( RecordsTable{ (3) RecordsCell, RecordsCell{ Badge }, RecordsCell, RecordsCell{ ?run.status === drawnUpRun: BooksPressButton=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } } ) }
```

### `/organisations/[organisationId=uuid]/books/pay-runs/[payRunId=uuid]`
`src/routes/organisations/[organisationId=uuid]/books/pay-runs/[payRunId=uuid]/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), PayRunApprovalPanel=( DashboardPanel{ ?canPress: BooksPressButton=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } ), DashboardPanel{ PayRunLinesTable=( RecordsTable{ (4) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/payables`
`src/routes/organisations/[organisationId=uuid]/books/payables/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), BillsAwaitingApprovalPanel=( DashboardPanel{ ?canApprove: ApprovalDecisionForms=( BooksPressButton=( Button, FormErrorNote ), FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) } ), DashboardPanel{ PayablesTable=( RecordsTable{ RecordsCell{ ?payable.isOverdue: Badge }, (4) RecordsCell, RecordsCell{ Badge } } ) }
```

### `/organisations/[organisationId=uuid]/books/reports`
`src/routes/organisations/[organisationId=uuid]/books/reports/+page.svelte`

```
WorkspaceHeader{ BooksPeriodForm=( Button ) }, DashboardPanel{ ReportListTable=( RecordsTable{ (3) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/reports/[report]`
`src/routes/organisations/[organisationId=uuid]/books/reports/[report]/+page.svelte`

```
WorkspaceHeader{ BooksPeriodForm=( Button ) }, DashboardPanel{ ?statement: StatementTable=( RecordsTable{ RecordsCell, StatementFigureCell=( RecordsCell ) } ) }
```

### `/organisations/[organisationId=uuid]/books/service-costs`
`src/routes/organisations/[organisationId=uuid]/books/service-costs/+page.svelte`

```
WorkspaceHeader{ (2) Button }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ ServiceCostMonthForm=( [ FormField Button ] ), ServiceCostsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ Button }, (2) RecordsCell } ) }, RecordServiceCostModal=( Modal{ ServiceChoiceFields=( (2) FormField ), (3) FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } ), SetServicePayerModal=( Modal{ ServiceChoiceFields=( (2) FormField ), FormErrorNote=( ?message !== null: StatusIcon ), Button } )
```

### `/organisations/[organisationId=uuid]/books/suppliers`
`src/routes/organisations/[organisationId=uuid]/books/suppliers/+page.svelte`

```
WorkspaceHeader{ Button }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ SuppliersTable=( RecordsTable{ (6) RecordsCell } ) }, AddSupplierModal=( Modal{ FormField, SupplierGroupField=( FormField ), FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } )
```

### `/organisations/[organisationId=uuid]/books/suppliers/[supplierId=uuid]`
`src/routes/organisations/[organisationId=uuid]/books/suppliers/[supplierId=uuid]/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ SupplierBillsTable=( RecordsTable{ (7) RecordsCell, RecordsCell{ BillDetailsCell=( Button, BillDetailsModal=( Modal{ BillFields, FormErrorNote, Button } ) ) } } ) }, DashboardPanel{ StatementsTable=( RecordsTable{ (3) RecordsCell } ) }, DashboardPanel{ FileStatementForm=( FormField, (n) StatementLineFields, [ ?canAddRow: Button Button ], FormErrorNote=( ?message !== null: StatusIcon ) ) }, ?isUnderCis: DashboardPanel{ CisStatementMonthsTable=( RecordsTable{ (4) RecordsCell } ) }, DashboardPanel{ CisSubcontractorForm=( [ (4) FormField FormErrorNote=( ?message !== null: StatusIcon ) Button ] ) }, CisVerificationPanel=( DashboardPanel{ ?isWaitingForHmrc: BooksPressButton=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ), ?canVerifyWithHmrc: VerifySubcontractorForm=( [ (4) FormField ?isPartnership: (2) FormField FormErrorNote=( ?message !== null: StatusIcon ) Button ] ) } ), DashboardPanel{ SupplierSettingsForm=( [ SupplierGroupField=( FormField ) FormField FormErrorNote=( ?message !== null: StatusIcon ) Button ] ) }, FiledEmailsSection=( RecordsTable{ FiledEmailCells=( (4) RecordsCell, RecordsCell{ [ ?email.tagId === null: Button Button ] } ) }, ?tagging !== undefined: TagEmailForm=( ?taggableEmails.length > 0: (n) TagEmailRow=( [ Button ?tracker.errorMessage !== null: FormErrorNote ] ) ) )
```

### `/organisations/[organisationId=uuid]/books/suppliers/[supplierId=uuid]/cis/[taxMonth]`
`src/routes/organisations/[organisationId=uuid]/books/suppliers/[supplierId=uuid]/cis/[taxMonth]/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ CisPaymentsTable=( RecordsTable{ (6) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/suppliers/[supplierId=uuid]/statements/[statementId=uuid]`
`src/routes/organisations/[organisationId=uuid]/books/suppliers/[supplierId=uuid]/statements/[statementId=uuid]/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), StatementBalancesPanel=( DashboardPanel ), DashboardPanel{ StatementLinesTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ StatementLineMatchForm=( [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) } } ) }, DashboardPanel{ BillsMissingFromStatementTable=( RecordsTable{ (4) RecordsCell } ) }, (2) DashboardPanel{ StatementLinesTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ StatementLineMatchForm=( [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) } } ) }
```

### `/organisations/[organisationId=uuid]/books/vat`
`src/routes/organisations/[organisationId=uuid]/books/vat/+page.svelte`

```
WorkspaceHeader, BooksPeriodForm=( Button ), DashboardPanel{ VatBoxesTable=( RecordsTable{ (3) RecordsCell } ), ?canSend: SendVatReturnForm=( HmrcPressForm=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ) ), ?canMarkFiled: MarkVatReturnFiledForm=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ) }, DashboardPanel{ HmrcVatStanding=( ( ?connection === null: Button | HmrcPressForm=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ) ) ), VatObligationsTable=( RecordsTable{ (4) RecordsCell } ) }, ?connection !== null: HmrcVatBalances=( DashboardPanel{ ReadVatBalancesForm=( HmrcPressForm=( Button, FormErrorNote ) ), VatLiabilitiesTable=( RecordsTable{ (5) RecordsCell } ), VatPaymentsTable=( RecordsTable{ (2) RecordsCell } ) } ), DashboardPanel{ FiledVatReturnsTable=( RecordsTable{ (4) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/brand`
`src/routes/organisations/[organisationId=uuid]/brand/+page.svelte`

```
WorkspaceHeader{ (2) Button }, BrandKitPanels=( DashboardPanel{ BrandSwatches=( BrandDecisionNote ) }, (2) DashboardPanel{ BrandKitList=( BrandDecisionNote ) }, DashboardPanel{ BrandChannelTable=( RecordsTable{ (5) RecordsCell } ) }, (4) DashboardPanel{ BrandKitList=( BrandDecisionNote ) } ){ DashboardPanel{ BrandAwaitingTable=( RecordsTable{ (3) RecordsCell } ) }, DashboardPanel{ ProductBrandTable=( RecordsTable{ (2) RecordsCell } ) }, DashboardPanel{ BrandCampaignTable=( RecordsTable{ (4) RecordsCell } ) } }, BrandFilesPanels=( DashboardPanel{ BrandFileTable=( RecordsTable{ (5) RecordsCell, ( ?own !== null: RecordsCell | ?fallback !== null && fallbackNa…: RecordsCell | RecordsCell ) } ) }, DashboardPanel{ (n) DocumentRow=( [ DocumentNewVersion=( Modal{ FormField, FormErrorNote, Button } ) DocumentDetailsChange=( Modal{ (2) FormField, DocumentStandingFields, FormErrorNote, SubmitButton } ) DocumentRemoval=( DangerConfirmModal ) ] ) }, ?fallbackName !== null && fallba…: DashboardPanel{ (n) ReachableDocumentRow }, BrandFileAddForm=( DashboardPanel{ FormField{ (n) BrandSlotChoices }, (3) FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } ) )
```

### `/organisations/[organisationId=uuid]/brand/campaigns/[campaignId]`
`src/routes/organisations/[organisationId=uuid]/brand/campaigns/[campaignId]/+page.svelte`

```
PrintOnPaper{ WorkspaceHeader{ Button }, DashboardPanel{ CampaignFigureTiles=( [ (6) StatTile ] ) }, DashboardPanel{ [ (2) CampaignAudienceTable=( RecordsTable{ (4) RecordsCell } ) ] } }
```

### `/organisations/[organisationId=uuid]/brand/content/[contentPieceId]`
`src/routes/organisations/[organisationId=uuid]/brand/content/[contentPieceId]/+page.svelte`

```
WorkspaceHeader{ ContentStageBadge=( Badge ) }, DashboardPanel{ ContentPieceText }, DashboardPanel{ ContentPostChannelTable=( RecordsTable{ ?row.isThisPiece: RecordsCell, Badge, RecordsCell, RecordsCell{ ContentStageBadge=( Badge ) }, RecordsCell } ) }, ?hasFilm: DashboardPanel{ StoryboardFilmPlayer=( StoryboardFilmFrame=( ?shot !== null: ( ?shot.clip !== null: StoryboardFilmClip, StoryboardFilmWords ) ), StoryboardFilmControls=( LineIcon ), ?film.musicUrl !== null: StoryboardFilmMusic ) }, ?hasFilm || makingKind === FilmM…: ContentFilmMakingPanel=( DashboardPanel ), DashboardPanel{ ContentStoryboardTable=( RecordsTable{ (8) RecordsCell } ) }, DashboardPanel{ ContentPostPictures=( ?badge !== null: Badge, (n) [ LibraryPreview Badge ] ) }, ContentReviewPanel=( DashboardPanel{ ?isAwaitingApproval: ContentReviewForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), [ (2) Button ] ) } ), DashboardPanel{ ContentReviewList }
```

### `/organisations/[organisationId=uuid]/brand/library`
`src/routes/organisations/[organisationId=uuid]/brand/library/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ BrandLibraryTable=( RecordsTable{ RecordsCell{ LibraryPreview }, (2) RecordsCell, RecordsCell{ Badge }, RecordsCell } ) }, DashboardPanel{ ?hasBrand: BrandLibraryForm=( (3) FormField, ?isPermissionGiven: FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) }
```

### `/organisations/[organisationId=uuid]/brand/plan`
`src/routes/organisations/[organisationId=uuid]/brand/plan/+page.svelte`

```
WorkspaceHeader{ (2) Button }, ?isAnyAwaitingApproval: DashboardPanel{ ContentPlanApproveForm=( FormErrorNote=( ?message !== null: StatusIcon ), Button ), ContentPlanApprovalTable=( RecordsTable{ (3) RecordsCell, RecordsCell{ ContentPlanApprovalChannels }, RecordsCell{ ContentPlanApprovalPicture=( (n) LibraryPreview ) } } ) }, DashboardPanel{ ContentPlanCounts=( [ (5) StatTile ] ) }, DashboardPanel{ ContentPlanRhythmTable=( RecordsTable{ (4) RecordsCell } ) }, DashboardPanel{ ContentPlanKindTable=( RecordsTable{ (2) RecordsCell } ) }, (n) ( ContentPlanWeekTallies=( (n) ( Badge, ?tally.extra !== noneExtra: Badge ) ), DashboardPanel{ ContentPlanWeekTable=( RecordsTable{ RecordsCell, ?row.post === null: RecordsCell, (2) RecordsCell, ( ?row.dueFor === null: RecordsCell | RecordsCell{ Badge } ), (4) RecordsCell, ( RecordsCell, RecordsCell{ ContentPlanChannelLinks }, (3) RecordsCell, RecordsCell{ ContentPlanPictureCell=( Badge ) }, RecordsCell{ ContentPlanChannelStages=( (n) ( ContentStageBadge=( Badge ), ?channel.isExtra: Badge ) ) }, RecordsCell{ ContentPlanChannelMoves=( (n) ?channel.canMove: Button ) } ) } ) } ), ContentPlanMoveModal=( Modal{ ?entry !== null: ( (2) FormField, FormErrorNote=( ?message !== null: StatusIcon ), [ (2) Button ] ) } )
```

### `/organisations/[organisationId=uuid]/brand/products/[projectId=uuid]`
`src/routes/organisations/[organisationId=uuid]/brand/products/[projectId=uuid]/+page.svelte`

```
WorkspaceHeader, BrandKitPanels=( DashboardPanel{ BrandSwatches=( BrandDecisionNote ) }, (2) DashboardPanel{ BrandKitList=( BrandDecisionNote ) }, DashboardPanel{ BrandChannelTable=( RecordsTable{ (5) RecordsCell } ) }, (4) DashboardPanel{ BrandKitList=( BrandDecisionNote ) } )
```

### `/organisations/[organisationId=uuid]/brief`
`src/routes/organisations/[organisationId=uuid]/brief/+page.svelte`

```
WorkspaceHeader{ ?canChooseEmail: BriefEmailChoice=( Button ) }, ?brief.money !== null: BriefMoneyPanel=( DashboardPanel{ [ (3) StatTile ], BriefMoneyTable=( RecordsTable{ (4) RecordsCell } ) } ), ?brief.approvals !== null: BriefApprovalsPanel=( DashboardPanel{ RecordsTable{ (2) RecordsCell } } ), ?brief.deadlines !== null: BriefDeadlinesPanels=( DueSoonPanel=( ?deadlines.length > 0: DashboardPanel{ CompanyDeadlinesTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ ?!deadline.isDone: MarkDeadlineDoneForm } } ) } ), ExpiringSoonPanel=( ?rows.length > 0: DashboardPanel{ RenewalsRegisterTable=( RecordsTable{ RecordsCell{ Badge }, (5) RecordsCell } ) } ) ), ?brief.peopleOff !== null: BriefPeopleOffPanel=( DashboardPanel{ RecordsTable{ RecordsCell } } ), ?brief.unreadRooms !== null: BriefUnreadPanel=( DashboardPanel{ RecordsTable{ (2) RecordsCell } } )
```

### `/organisations/[organisationId=uuid]/business-brain`
`src/routes/organisations/[organisationId=uuid]/business-brain/+page.svelte`

```
WorkspaceHeader, BusinessBrainBody=( TabStrip, DashboardPanel{ ( ?shownTab === businessBrainTabKe…: ( DomainWordCloud=( ?wordCount === 0: EmptyState, DomainCloudKey, ?chosenWord !== undefined: DomainCloudChosenThing=( Button ) ), BusinessBrainQuestionRecordLinks ) | ?shownTab === businessBrainTabKe…: BusinessBrainFilesTable=( RecordsTable{ RecordsCell, RecordsCell{ ( ?file.isNamedByPage: Badge | Badge ) }, (2) RecordsCell } ) | ?shownTab === businessBrainTabKe…: BusinessBrainPagesTable=( RecordsTable{ (3) RecordsCell } ) | ?shownTab === businessBrainTabKe…: BrainCheckTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ BrainCheckKeepForm=( FormErrorNote, SubmitButton ) } } ) ) } )
```

### `/organisations/[organisationId=uuid]/business-brain/chatbots/[chatbotId=uuid]/questions`
`src/routes/organisations/[organisationId=uuid]/business-brain/chatbots/[chatbotId=uuid]/questions/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ ChatbotQuestionsFilterForm=( (3) FormField, [ (3) Button ] ), (n) ChatbotQuestionEntry=( ?question.readings as reading, r…: ChatbotReadingLine, ChatbotAnswerReported, ChatbotQuestionDeleteButton=( Button, DangerConfirmModal=( DangerConfirmForm ) ) ) }, DashboardPanel{ ChatbotRecordKeepingForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) }, DashboardPanel{ ChatbotRecordDeletionsList }
```

### `/organisations/[organisationId=uuid]/business-brain/pages/[pageId=uuid]`
`src/routes/organisations/[organisationId=uuid]/business-brain/pages/[pageId=uuid]/+page.svelte`

```
WorkspaceHeader{ Badge }, BusinessBrainPageText=( DashboardPanel{ ProseText } ), BusinessBrainKeepingPanel=( DashboardPanel{ ( PageCheckForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ), PageRetireForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) ) } ), BusinessBrainSourcePanel=( DashboardPanel ), BusinessBrainFilesPanel=( DashboardPanel{ (n) BusinessBrainFileRow } ), BusinessBrainHistoryPanel=( DashboardPanel ), BusinessBrainLinksPanel=( DashboardPanel ), FiledEmailsSection=( RecordsTable{ FiledEmailCells=( (4) RecordsCell, RecordsCell{ [ ?email.tagId === null: Button Button ] } ) }, ?tagging !== undefined: TagEmailForm=( ?taggableEmails.length > 0: (n) TagEmailRow=( [ Button ?tracker.errorMessage !== null: FormErrorNote ] ) ) )
```

### `/organisations/[organisationId=uuid]/calls`
`src/routes/organisations/[organisationId=uuid]/calls/+page.svelte`

```
WorkspaceHeader, CallGapsNote, DashboardPanel{ RecordsTable{ (5) RecordsCell } }
```

### `/organisations/[organisationId=uuid]/calls/[callId=uuid]`
`src/routes/organisations/[organisationId=uuid]/calls/[callId=uuid]/+page.svelte`

```
WorkspaceHeader{ HeaderFacts=( ?facts.length > 0: (n) HeaderFact=( LineIcon ) ) }, DashboardPanel{ CallDetailsList }, DashboardPanel
```

### `/organisations/[organisationId=uuid]/calls/failures`
`src/routes/organisations/[organisationId=uuid]/calls/failures/+page.svelte`

```
WorkspaceHeader, CallGapsNote, CallFailureOverview=( (n) StatTile ), DashboardPanel{ FailureKindsTable=( RecordsTable{ (4) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/calls/weekly`
`src/routes/organisations/[organisationId=uuid]/calls/weekly/+page.svelte`

```
WorkspaceHeader, CallGapsNote, CallsAtAGlance=( (n) StatTile ), (2) DashboardPanel{ ReviewedCallsTable=( RecordsTable{ (4) RecordsCell } ) }, DashboardPanel{ AskedForTable=( RecordsTable{ (2) RecordsCell } ) }, DashboardPanel{ ReviewedCallsTable=( RecordsTable{ (4) RecordsCell } ) }, DashboardPanel
```

### `/organisations/[organisationId=uuid]/chat`
`src/routes/organisations/[organisationId=uuid]/chat/+page.svelte`

```
WorkspaceHeader, TabStrip, ?selectedTab === roomsTab: ChatRoomsPanel=( Button, DashboardPanel{ RecordsTable{ ChatRoomCells=( (2) RecordsCell, RecordsCell{ ChatUnreadBadge=( ?hasUnread: Badge ) }, RecordsCell{ Button } ) } }, Modal{ ChatRoomForm=( (2) FormField, ?!isGeneral: FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) }, Modal{ ?editedRoom !== null: ( ChatRoomForm=( (2) FormField, ?!isGeneral: FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ), ?!editedRoom.isGeneral: ArchiveChatRoomForm=( FormErrorNote=( ?message !== null: StatusIcon ), Button ) ) } ), ?selectedTab === decisionsTab: ChatDecisionsTable=( ?hasDecisions: DashboardPanel{ RecordsTable }, ChatDecisionCells=( (4) RecordsCell, RecordsCell{ Badge }, RecordsCell ), EmptyState )
```

### `/organisations/[organisationId=uuid]/chat/[roomId=uuid]`
`src/routes/organisations/[organisationId=uuid]/chat/[roomId=uuid]/+page.svelte`

```
WorkspaceHeader{ ?room.isArchived: Badge, ChatWhiteboardsControl=( Button, Modal{ ChatWhiteboardsTable=( ?hasWhiteboards: RecordsTable, (3) RecordsCell, EmptyState ), ?!room.isArchived: ChatWhiteboardForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) } ) }, Button{ LineIcon }, DashboardPanel{ ChatRoomList=( ChatUnreadBadge=( ?hasUnread: Badge ), EmptyState ) }, ChatCatchUpPanel=( ?summary !== null: DashboardPanel{ ProseText } ), ?hasDecisions: ChatDecisionsPanel=( DashboardPanel{ (n) ChatDecisionRow=( Badge, ?decision.outcome !== null: ProseText, ?isOpen: Button ) }, Modal{ ?closing !== null: ChatDecisionCloseForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) } ), ChatRoomPanel=( DashboardPanel{ ?hasMessages: ChatMoveControl=( [ (2) Button Button ], Modal{ ChatMoveForm=( FormField, FormErrorNote, Button ) } ), ChatMessageList=( (n) ( ?entry.kind === chatFlowKinds.me…: ChatMessageRow=( [ ?selection.isMoving: ChatMessageChoice ( ?hasWords: ProseText, ChatMessageFiles, ChatMessageDecisions ) ] ) | ChatMoveMarker ) ), ?!room.isArchived: ChatComposer=( FormField, ChatAttachControl=( [ (2) Button ], ChatChosenFiles{ FormErrorNote } ), FormErrorNote=( ?message !== null: StatusIcon ), Button ) }, Modal{ ?raisingFrom !== null: ChatDecisionRaiseForm=( ?hasWords: ProseText, (2) FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) } )
```

### `/organisations/[organisationId=uuid]/chat/[roomId=uuid]/whiteboards/[whiteboardId=uuid]`
`src/routes/organisations/[organisationId=uuid]/chat/[roomId=uuid]/whiteboards/[whiteboardId=uuid]/+page.svelte`

```
WorkspaceHeader{ ?room.isArchived: Badge, Button{ LineIcon } }, ChatWhiteboardEditor=( DashboardPanel{ FormField, ?!isArchived: ChatWhiteboardToolbar=( [ (n) Button Button ], ChatWhiteboardPalette=( [ (n) Button ?isWriting: (n) Button ], (n) Button ) ), ChatWhiteboardCanvas, ?board.textAt !== null: ChatWhiteboardTextField=( [ FormField (2) Button ] ), FormErrorNote=( ?message !== null: StatusIcon ), ?!isArchived: [ (2) Button ] } )
```

### `/organisations/[organisationId=uuid]/deadlines`
`src/routes/organisations/[organisationId=uuid]/deadlines/+page.svelte`

```
WorkspaceHeader{ DeadlinesTabs=( TabStrip ) }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DueSoonPanel=( ?deadlines.length > 0: DashboardPanel{ CompanyDeadlinesTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ ?!deadline.isDone: MarkDeadlineDoneForm=( Button ) } } ) } ), ExpiringSoonPanel=( ?rows.length > 0: DashboardPanel{ RenewalsRegisterTable=( RecordsTable{ RecordsCell{ Badge }, (5) RecordsCell } ) } ), CompanyDeadlinesPanel=( DashboardPanel{ Button, CompanyDeadlinesTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ ?!deadline.isDone: MarkDeadlineDoneForm=( Button ) } } ) } ), TaxRegistrationsForm=( DashboardPanel{ (2) FormField, Button } )
```

### `/organisations/[organisationId=uuid]/deadlines/breaches`
`src/routes/organisations/[organisationId=uuid]/deadlines/breaches/+page.svelte`

```
WorkspaceHeader{ Button, DeadlinesTabs=( TabStrip ), BreachRuleNote }, DashboardPanel{ BreachLogTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ Badge } } ) }
```

### `/organisations/[organisationId=uuid]/deadlines/breaches/[breachId=uuid]`
`src/routes/organisations/[organisationId=uuid]/deadlines/breaches/[breachId=uuid]/+page.svelte`

```
WorkspaceHeader{ BreachRuleNote }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), BreachCountdown=( DashboardPanel{ Badge } ), BreachRecordPanel=( DashboardPanel{ FormField, Button } ), BreachDecisionPanel=( DashboardPanel{ [ (3) FormField Button ] } )
```

### `/organisations/[organisationId=uuid]/deadlines/breaches/new`
`src/routes/organisations/[organisationId=uuid]/deadlines/breaches/new/+page.svelte`

```
WorkspaceHeader{ BreachRuleNote }, BreachForm=( DashboardPanel{ (3) FormField, Button } )
```

### `/organisations/[organisationId=uuid]/deadlines/privacy-notice`
`src/routes/organisations/[organisationId=uuid]/deadlines/privacy-notice/+page.svelte`

```
WorkspaceHeader{ DeadlinesTabs=( TabStrip ) }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), MissingDetailsPanel=( DashboardPanel ), PrivacyRecordKindsForm=( DashboardPanel{ (2) FormField, Button } ), PrivacyNoticePreview=( DashboardPanel{ ?document !== null: Button, Button, DocumentProse } )
```

### `/organisations/[organisationId=uuid]/deadlines/register`
`src/routes/organisations/[organisationId=uuid]/deadlines/register/+page.svelte`

```
WorkspaceHeader{ ?outOfDateCount > 0: Button, Button, DeadlinesTabs=( TabStrip ) }, DashboardPanel{ RenewalsRegisterTable=( RecordsTable{ RecordsCell{ Badge }, (5) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/deadlines/register/[entryId=uuid]`
`src/routes/organisations/[organisationId=uuid]/deadlines/register/[entryId=uuid]/+page.svelte`

```
WorkspaceHeader, RenewalEntryForm=( DashboardPanel{ [ (5) FormField (2) RegisterChoiceSelect=( FormField ) Button ] } )
```

### `/organisations/[organisationId=uuid]/deadlines/register/[entryId=uuid]/renew`
`src/routes/organisations/[organisationId=uuid]/deadlines/register/[entryId=uuid]/renew/+page.svelte`

```
WorkspaceHeader, RenewalForm=( DashboardPanel{ [ FormField (2) RegisterChoiceSelect=( FormField ) Button ] } )
```

### `/organisations/[organisationId=uuid]/deadlines/register/new`
`src/routes/organisations/[organisationId=uuid]/deadlines/register/new/+page.svelte`

```
WorkspaceHeader, RenewalEntryForm=( DashboardPanel{ [ (5) FormField (2) RegisterChoiceSelect=( FormField ) Button ] } )
```

### `/organisations/[organisationId=uuid]/deadlines/register/out-of-date`
`src/routes/organisations/[organisationId=uuid]/deadlines/register/out-of-date/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), OutOfDateForm=( DashboardPanel{ RecordsTable{ (5) RecordsCell }, ?rows.length > 0: Button } )
```

### `/organisations/[organisationId=uuid]/documents`
`src/routes/organisations/[organisationId=uuid]/documents/+page.svelte`

```
WorkspaceHeader, DocumentShelf=( ( ?shelves.length === 0: DocumentShelfEmpty | (n) DocumentSectionList=( (n) DocumentRow=( [ DocumentNewVersion DocumentDetailsChange DocumentRemoval ] ) ) ) ), DocumentAddForm=( DashboardPanel{ (4) FormField, DocumentStandingFields=( (2) FormField ), FormErrorNote=( ?message !== null: StatusIcon ), Button } ), ReachableDocuments=( ?holdings.length > 0: (n) DocumentHoldingList=( ( ?holding.documents as document (…: ReachableDocumentRow | EmptyState ) ) ), ?contractTemplates.length > 0: ClientDocumentList=( ( ?entries as entry (entry.slug): ClientDocumentRow | EmptyState ) )
```

### `/organisations/[organisationId=uuid]/documents/[documentId=uuid]`
`src/routes/organisations/[organisationId=uuid]/documents/[documentId=uuid]/+page.svelte`

```
WorkspaceHeader, DocumentReading=( DocumentReaderBar=( LineIcon ), ( ?documentHtml !== null: DocumentProse | ?viewUrl !== null: DocumentFileView=( PageTitle ) ), [ DashboardPanel{ DocumentReviewList=( (n) DocumentReviewItem=( (n) ReviewedClauseItem ) ) } DashboardPanel{ DocumentVersionList } DashboardPanel{ DocumentInputList } DashboardPanel{ SendForSignature=( Modal{ SignerFields, (3) FormField, FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) } ), DocumentSigningList=( (n) SigningRequestItem=( ?isOpen: SubmitButton, FormErrorNote, (n) SignerLine ) ) } ] ), FiledEmailsSection=( RecordsTable{ FiledEmailCells=( (4) RecordsCell, RecordsCell{ [ ?email.tagId === null: Button Button ] } ) }, ?tagging !== undefined: TagEmailForm=( ?taggableEmails.length > 0: (n) TagEmailRow=( [ Button ?tracker.errorMessage !== null: FormErrorNote ] ) ) )
```

### `/organisations/[organisationId=uuid]/documents/positions`
`src/routes/organisations/[organisationId=uuid]/documents/positions/+page.svelte`

```
WorkspaceHeader, ContractPositionList=( DashboardPanel{ ( ?hasPositions: (n) ContractPositionItem=( PositionWordsFields=( (3) FormField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) | ( FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) ) } ), ContractPositionAddForm=( DashboardPanel{ PositionWordsFields=( (3) FormField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) } )
```

### `/organisations/[organisationId=uuid]/domain`
`src/routes/organisations/[organisationId=uuid]/domain/+page.svelte`

```
WorkspaceHeader, OrganisationDomainBody=( ( ?!isBrainOpen: EmptyState | ?domain === null || cloud === nu…: EmptyState ), TabStrip, ( ?shownTab === domainTabKeys.cloud: DashboardPanel{ DomainWordCloud=( ?wordCount === 0: EmptyState, DomainCloudKey, ?chosenWord !== undefined: DomainCloudChosenThing=( Button ) ) } | ?shownTab === domainTabKeys.thin…: DomainThingsPane=( DashboardPanel{ DomainThingsTable=( RecordsTable{ (5) RecordsCell } ) }, ?openedThing !== undefined && th…: DomainThingPanels=( DashboardPanel{ DomainThingFacts, ?isEvent: DomainEventFacts }, ( ?isGroup: DashboardPanel{ DomainGroupMembersTable } | ?hasLifecycle: DashboardPanel{ DomainThingLifecycleTable } ), DashboardPanel{ DomainThingExamplesTable }, DashboardPanel{ DomainThingFieldsTable }, DashboardPanel{ DomainRulesTable }, DashboardPanel{ DomainThingStationsTable }, DashboardPanel{ DomainThingSourcesTable } ) ) | ?shownTab === domainTabKeys.rules: DashboardPanel{ DomainRulesTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ DomainRulePlaces }, RecordsCell } ) } | ?shownTab === domainTabKeys.ques…: DashboardPanel{ DomainQuestionsTable=( RecordsTable{ (4) RecordsCell } ) } | DashboardPanel{ DomainWordsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ DomainWordNames }, (3) RecordsCell } ) } ) )
```

### `/organisations/[organisationId=uuid]/inbox`
`src/routes/organisations/[organisationId=uuid]/inbox/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ RecordsTable{ (4) RecordsCell } }
```

### `/organisations/[organisationId=uuid]/inbox/[emailId=uuid]`
`src/routes/organisations/[organisationId=uuid]/inbox/[emailId=uuid]/+page.svelte`

```
WorkspaceHeader{ HeaderFacts=( ?facts.length > 0: (n) HeaderFact=( LineIcon ) ) }, DashboardPanel, DashboardPanel{ EmailAttachmentsList }, DangerConfirmModal=( DangerConfirmForm=( FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) )
```

### `/organisations/[organisationId=uuid]/mailboxes`
`src/routes/organisations/[organisationId=uuid]/mailboxes/+page.svelte`

```
WorkspaceHeader, MailHandlePanel=( DashboardPanel{ ?canManage: MailHandleForm=( FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) ), ?isStaff: MailHandleForm=( FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } ), DashboardPanel{ RecordsTable{ (2) RecordsCell } }, ?canManage: MailboxNameForm=( DashboardPanel{ FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) } )
```

### `/organisations/[organisationId=uuid]/news`
`src/routes/organisations/[organisationId=uuid]/news/+page.svelte`

```
WorkspaceHeader, NewsPageBody=( TabStrip, ( ?isOnWatchList: NewsWatchListPanel=( ?canKeep: Button, DashboardPanel{ RecordsTable{ WatchedThingCells=( (4) RecordsCell, ?canKeep: RecordsCell{ Button } ) } }, ?canKeep && suggestions.length >…: DashboardPanel{ WatchListSuggestionsForm=( (n) WatchListSuggestionLine, FormErrorNote, SubmitButton ) }, Modal{ AddWatchedThingForm=( (3) FormField, FormErrorNote, SubmitButton ) } ) | NewsStoriesPanel=( DashboardPanel{ RecordsTable{ NewsStoryCells=( (4) RecordsCell, RecordsCell{ [ NewsStoryMarkForm Button ] } ) } }, Modal{ ?storyToRaise !== null: RaiseNewsStoryForm=( (2) FormField, FormErrorNote, SubmitButton ) } ) ) )
```

### `/organisations/[organisationId=uuid]/profile`
`src/routes/organisations/[organisationId=uuid]/profile/+page.svelte`

```
WorkspaceHeader{ ?canManage && profile !== null: BusinessProfilePublishing=( [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) }, BusinessProfilePanel=( DashboardPanel ), ?canManage: BusinessProfileForm=( DashboardPanel{ (8) FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) } ), DashboardPanel{ ProfileReviewsTable=( RecordsTable{ (4) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/sales/quotes`
`src/routes/organisations/[organisationId=uuid]/sales/quotes/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ RegisterQuotesTable=( RecordsTable{ (5) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/sales/quotes/[clientId=uuid]`
`src/routes/organisations/[organisationId=uuid]/sales/quotes/[clientId=uuid]/+page.svelte`

```
WorkspaceHeader{ ?quote !== null: Button, Button }, ( ?quote === null: DashboardPanel | ( ?sending !== null: QuoteSendingPanel=( DashboardPanel{ Badge, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), ?canSend: QuoteSendForm=( [ (3) FormField ], FormErrorNote=( ?message !== null: StatusIcon ), Button ) } ){ ?sending.standing === quoteStand…: QuoteBillingSection=( ?isBooksOn: QuoteRaiseForm=( ?isAccountNeeded: FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) ) }, LeadQuoteVersions{ DashboardPanel{ InvoiceDocumentParty=( InvoiceDocumentFacts ), LeadQuoteDocument=( LeadQuoteLinesTable=( RecordsTable{ (4) RecordsCell } ), LeadQuoteTotals ) } } ) )
```

### `/organisations/[organisationId=uuid]/sales/quotes/[clientId=uuid]/new`
`src/routes/organisations/[organisationId=uuid]/sales/quotes/[clientId=uuid]/new/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ QuoteForm=( [ (4) FormField ], (n) QuoteLineRow=( [ (9) FormField ?isVatRegistered: FormField FormField Button ] ), Button, FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) }
```

### `/organisations/[organisationId=uuid]/staff`
`src/routes/organisations/[organisationId=uuid]/staff/+page.svelte`

```
WorkspaceHeader{ [ Button ?isDirector: Button ] }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), ?waiting.length > 0 || isDirector: LeaveWaitingPanel=( DashboardPanel{ RecordsTable{ (4) RecordsCell, RecordsCell{ LeaveRequestMoves=( [ ?canChoose: [ (2) Button ] ?canWithdraw: Button ?canCancel: Button ] ) } } } ), DashboardPanel{ StaffRegisterTable=( RecordsTable{ (4) RecordsCell } ) }, ?isDirector: ( AddStaffPanel=( DashboardPanel{ StaffLoginField=( FormField ), StaffDetailsFields=( [ (8) FormField WorkingWeekdaysField ] ), StaffContactFields=( [ (5) FormField ] ), Button } ), LeaveSettingsPanel=( DashboardPanel{ [ (5) FormField Button ] } ), ?absence !== null: AbsenceSummaryPanel=( DashboardPanel{ RecordsTable{ (5) RecordsCell } } ) )
```

### `/organisations/[organisationId=uuid]/staff/[staffMemberId=uuid]`
`src/routes/organisations/[organisationId=uuid]/staff/[staffMemberId=uuid]/+page.svelte`

```
WorkspaceHeader{ HeaderFacts=( ?facts.length > 0: (n) HeaderFact=( LineIcon ) ), ?canSeePayslips: Button }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), HolidayPanel=( DashboardPanel{ LeaveRequestsTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ LeaveRequestMoves=( [ ?canChoose: [ (2) Button ] ?canWithdraw: Button ?canCancel: Button ] ) } } ), ?leave.canAsk: RequestLeaveForm=( [ (4) FormField Button ] ) } ), AbsencePanel=( DashboardPanel{ AbsenceTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ ?canRemove: Button } } ), ?absence.canRecord: RecordAbsenceForm=( [ (4) FormField Button ] ) } ), StaffDocumentsPanel=( DashboardPanel{ RecordsTable{ (3) RecordsCell }, ?canAdd: StaffDocumentForm=( (3) FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } ), ?isDirector: ( AllowancePanel=( DashboardPanel{ [ (2) FormField Button ] } ), EditStaffPanel=( DashboardPanel{ ?hasNoLogin: StaffLoginField=( FormField ), StaffDetailsFields=( [ (8) FormField WorkingWeekdaysField ] ), StaffContactFields=( [ (5) FormField ] ), Button } ) ), StaffHistoryTable=( DashboardPanel{ RecordsTable{ (3) RecordsCell } } )
```

### `/organisations/[organisationId=uuid]/staff/[staffMemberId=uuid]/payslips`
`src/routes/organisations/[organisationId=uuid]/staff/[staffMemberId=uuid]/payslips/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ PayslipsTable=( RecordsTable{ (3) RecordsCell } ) }, DashboardPanel{ TaxFormsTable=( RecordsTable{ (3) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/staff/[staffMemberId=uuid]/payslips/[payPeriodId=uuid]`
`src/routes/organisations/[organisationId=uuid]/staff/[staffMemberId=uuid]/payslips/[payPeriodId=uuid]/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), (2) DashboardPanel{ PayFiguresTable=( RecordsTable{ RecordsCell, (n) RecordsCell } ) }, PayslipFilePanel=( DashboardPanel{ ?canKeep: PayslipFileForm=( FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } )
```

### `/organisations/[organisationId=uuid]/staff/calendar`
`src/routes/organisations/[organisationId=uuid]/staff/calendar/+page.svelte`

```
WorkspaceHeader, [ (2) Button ], DashboardPanel{ TeamCalendarTable=( RecordsTable{ (3) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/staff/pay`
`src/routes/organisations/[organisationId=uuid]/staff/pay/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ PayPeriodsTable=( RecordsTable{ (3) RecordsCell } ) }, DashboardPanel{ OpenPayPeriodForm=( [ (3) FormField Button ] ) }, DashboardPanel{ PayAccountsForm=( [ (n) PayAccountField=( FormField ) Button ] ) }
```

### `/organisations/[organisationId=uuid]/staff/pay/[payPeriodId=uuid]`
`src/routes/organisations/[organisationId=uuid]/staff/pay/[payPeriodId=uuid]/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), PayVersionPanel=( DashboardPanel{ (2) PayFiguresTable=( RecordsTable{ RecordsCell, (n) RecordsCell } ), ?isWaiting: Button } ), PayPostingsPanel=( DashboardPanel{ ?canPost: Button } ), TellPayslipsPanel=( DashboardPanel{ ?isApproved: Button } ), PayReportPanel=( DashboardPanel{ FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) } ), DashboardPanel{ FilePayFiguresForm=( (n) PersonPayFields=( (n) FormField ), FormField, Button ) }
```

### `/organisations/[organisationId=uuid]/task-management`
`src/routes/organisations/[organisationId=uuid]/task-management/+page.svelte`

```
WorkspaceHeader, TabStrip, TeamWorkFilterBar=( (n) CountedFilterChip ), DashboardPanel{ TeamWorkTable=( RecordsTable{ (3) RecordsCell, RecordsCell{ OwnerPicker=( (n) PersonInitials, FormErrorNote=( ?message !== null: StatusIcon ), Button ) }, RecordsCell{ Badge }, RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/workflow-map`
`src/routes/organisations/[organisationId=uuid]/workflow-map/+page.svelte`

```
WorkspaceHeader, ( ?maps === null: EmptyState | ?openingStage === null || statio…: EmptyState | WorkflowMapView=( ?tabs !== null: TabStrip, ( ?shownView !== null && shownLine…: ( WorkflowMapPanel=( DashboardPanel{ LineMap, WorkflowMapLegend=( (n) LegendSample ) } ), ?details !== null: StationPanel=( DashboardPanel{ [ (2) StationColumn{ (n) StationFlowItem } StationColumn{ StationPlaceLine } StationColumn{ StationDomainColumn } ] } ) ) | WorkflowMapTablePane=( MapWorkflowsTable=( RecordsTable{ (5) RecordsCell } ), MapChangesTable=( RecordsTable{ (5) RecordsCell } ), MapProductsTable=( RecordsTable{ (5) RecordsCell } ), PeopleInTheLoopTable=( RecordsTable{ (4) RecordsCell } ), MapQuestionsTable=( RecordsTable{ (4) RecordsCell } ), DashboardPanel ) ) ) )
```

### `/people/[personId]`
`src/routes/people/[personId]/+page.svelte`

```
PersonHeader=( LineIcon, PageTitle, PersonFacts=( WarmthPill ) ){ FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), PersonAddAnything=( AddAnythingBox=( (2) FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) ) ), PersonProfileFacts=( ?hasProfile: ProfileSummary=( ?about !== null: ProseText, ?facts.profileCaptureId !== null: CaptureSourceLink ), ?career.length > 0: PositionList=( CaptureSourceLink ), ?education.length + qualificatio…: ( PositionList=( CaptureSourceLink ), CredentialList=( CaptureSourceLink ) ), ?skills.length > 0: CredentialList=( CaptureSourceLink ) ), PersonLinksSection=( PersonLinkList=( [ (n) PersonLinkChip=( LineIcon ) EmptyState ], SubmitButton=( ButtonState ) ) ), ?data.pendingAppointments !== nu…: AppointmentImportForm=( ?appointments.length > 0: [ FormField SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ] ), PersonCompanyList=( (n) PersonCompanyCard=( StagePill, ?company.parentName === '': GroupUnderForm=( SubmitButton ) ) ), PersonChangesPanel=( DashboardPanel{ ChangesTable=( RecordsTable{ (3) RecordsCell } ) } ), PersonNetwork=( NetworkSection=( ?connection.captureId !== null: CaptureSourceLink, ?route !== undefined: WarmestRouteSection=( ( (n) LineIcon, LineIcon ) ) ), HandConnectionForm=( [ (3) FormField Button ] ) ), CapturesSection, PersonNoteTimeline=( ProseText, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), PersonHistorySection=( PersonEventLedger ), PersonNetworkData=( DangerConfirmModal=( DangerConfirmForm=( FormErrorNote, SubmitButton ) ) ) }, Modal{ PersonFieldsForm=( FormErrorNote=( ?message !== null: StatusIcon ), [ FormField ?contactId !== null: FormField (2) FormField PersonProfileFields=( (5) FormField ) ], SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) }, Modal{ AskClaudeToDraftApproach=( CopyTextButton ) }, Modal{ AskClaudeToResearchPerson=( CopyTextButton ) }, DangerConfirmModal=( DangerConfirmForm=( FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) )
```

### `/portal`
`src/routes/portal/+page.svelte`

```
WorkspaceHeader{ HeaderFacts=( ?facts.length > 0: (n) HeaderFact=( LineIcon ) ) }, PortalProjectList=( DashboardPanel{ ?projects.length > 0: (n) PortalProjectRow=( [ PortalEnvironmentLink=( ?environmentUrl !== '': LineIcon ) ProjectStatusBadge=( Badge ) ], (n) PortalGoalRow=( ProgressTrack ) ) } ), DashboardPanel{ PortalVisitorCard=( PersonInitials ) }
```

### `/portal/billing`
`src/routes/portal/billing/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ?invoices.length === 0: EmptyState, (n) BilledInvoicePanel=( DashboardPanel{ Badge, Button, ?canPay: Button, BilledLinesTable=( RecordsTable{ (4) RecordsCell, ?isCharged: RecordsCell, (6) RecordsCell, ?isCharged: (3) RecordsCell } ) } )
```

### `/portal/billing/invoices/[invoiceId]`
`src/routes/portal/billing/invoices/[invoiceId]/+page.svelte`

```
InvoiceDocumentPage=( PrintOnPaper{ WorkspaceHeader{ Badge, (2) Button }, DashboardPanel{ InvoiceDocument=( [ InvoiceDocumentParty=( InvoiceDocumentFacts ) InvoiceDocumentFacts ], InvoiceDocumentParty=( InvoiceDocumentFacts ), BilledLinesTable=( RecordsTable{ (4) RecordsCell, ?isCharged: RecordsCell, (6) RecordsCell, ?isCharged: (3) RecordsCell } ), InvoiceDocumentFacts, ?isSayingHowToPay(document): InvoiceDocumentPayment=( InvoiceDocumentFacts ) ) } } )
```

### `/portal/brain`
`src/routes/portal/brain/+page.svelte`

```
WorkspaceHeader, ( ?brain === null || brain.pageCou…: EmptyState | DashboardPanel{ BusinessBrainPagesTable=( RecordsTable{ (3) RecordsCell } ) } )
```

### `/portal/brain/[pageId=uuid]`
`src/routes/portal/brain/[pageId=uuid]/+page.svelte`

```
WorkspaceHeader{ Badge }, BusinessBrainPageText=( DashboardPanel{ ProseText } ), BusinessBrainSourcePanel=( DashboardPanel )
```

### `/portal/connect`
`src/routes/portal/connect/+page.svelte`

```
WorkspaceHeader, PortalConnectorAddress=( DashboardPanel{ CopyTextButton } ), PortalClaudeAbilities=( DashboardPanel ), PortalClaudePlanSteps=( DashboardPanel{ (n) PortalClaudePlanRow } ), PortalOnePrompt=( DashboardPanel{ CopyTextButton } ), PortalNoClaudeYet=( DashboardPanel )
```

### `/portal/contract`
`src/routes/portal/contract/+page.svelte`

```
WorkspaceHeader, ( ?pack === null: EmptyState | PortalPackDocumentList=( EmptyState ) )
```

### `/portal/contract/[documentId=uuid]`
`src/routes/portal/contract/[documentId=uuid]/+page.svelte`

```
WorkspaceHeader, DocumentProse, PackCommentList, FormErrorNote=( ?message !== null: StatusIcon ), PackCommentForm=( FormErrorNote=( ?message !== null: StatusIcon ), (2) FormField, Button ), ?signature === null: PackSignForm=( FormErrorNote=( ?message !== null: StatusIcon ), PackSignerFields=( (3) FormField ), Button )
```

### `/portal/export`
`src/routes/portal/export/+page.svelte`

```
WorkspaceHeader, ClientExportPrompt=( DashboardPanel{ CopyTextButton } ), DashboardPanel{ ClientExportSendForm=( FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) ) }, DashboardPanel{ ClientExportsSentTable=( RecordsTable{ (3) RecordsCell } ) }
```

### `/portal/news`
`src/routes/portal/news/+page.svelte`

```
WorkspaceHeader, NewsPageBody=( TabStrip, ( ?isOnWatchList: NewsWatchListPanel=( ?canKeep: Button, DashboardPanel{ RecordsTable{ WatchedThingCells=( (4) RecordsCell, ?canKeep: RecordsCell{ Button } ) } }, ?canKeep && suggestions.length >…: DashboardPanel{ WatchListSuggestionsForm=( (n) WatchListSuggestionLine, FormErrorNote, SubmitButton ) }, Modal{ AddWatchedThingForm=( (3) FormField, FormErrorNote, SubmitButton ) } ) | NewsStoriesPanel=( DashboardPanel{ RecordsTable{ NewsStoryCells=( (4) RecordsCell, RecordsCell{ [ NewsStoryMarkForm Button ] } ) } }, Modal{ ?storyToRaise !== null: RaiseNewsStoryForm=( (2) FormField, FormErrorNote, SubmitButton ) } ) ) )
```

### `/portal/people`
`src/routes/portal/people/+page.svelte`

```
WorkspaceHeader{ HeaderFacts=( ?facts.length > 0: (n) HeaderFact=( LineIcon ) ) }, PortalPeopleList=( DashboardPanel{ (n) PortalPersonRow=( ?canManage: PortalPersonActions=( SubmitButton, FormErrorNote, DangerConfirmModal ) ) } ), ?visitor.isAdministrator: PortalInviteForm=( DashboardPanel{ (3) SmallCapsField=( FormField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) } )
```

### `/portal/projects/[projectId]`
`src/routes/portal/projects/[projectId]/+page.svelte`

```
WorkspaceHeader{ ProjectStatusBadge=( Badge ), HeaderFacts=( ?facts.length > 0: (n) HeaderFact=( LineIcon ) ) }, PortalTaskList=( DashboardPanel{ ?tasks.length > 0: (n) PortalTaskRow } ), PortalGoalList=( DashboardPanel{ ?goals.length > 0: (n) PortalGoalRow=( ProgressTrack ) } ), PortalRequestForm=( DashboardPanel{ (3) SmallCapsField=( FormField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) } ), PortalRequestList=( DashboardPanel{ ?requests.length > 0: (n) PortalRequestRow=( ?!request.isDone: PortalRequestReplyForm=( FormErrorNote, SubmitButton ) ) } )
```

### `/portal/workflow-map`
`src/routes/portal/workflow-map/+page.svelte`

```
WorkspaceHeader, ?quote !== null: ClientQuotePanel=( DashboardPanel{ ?isOpenToThisSigner: QuietActionButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ), FormErrorNote=( ?message !== null: StatusIcon ) ) } ), ( ?reading === null || openingStag…: EmptyState | WorkflowMapView=( ?tabs !== null: TabStrip, ( ?shownView !== null && shownLine…: ( WorkflowMapPanel=( DashboardPanel{ LineMap, WorkflowMapLegend=( (n) LegendSample ) } ), ?details !== null: StationPanel=( DashboardPanel{ [ (2) StationColumn{ (n) StationFlowItem } StationColumn{ StationPlaceLine } StationColumn{ StationDomainColumn } ] } ) ) | WorkflowMapTablePane=( MapWorkflowsTable=( RecordsTable{ (5) RecordsCell } ), MapChangesTable=( RecordsTable{ (5) RecordsCell } ), MapProductsTable=( RecordsTable{ (5) RecordsCell } ), PeopleInTheLoopTable=( RecordsTable{ (4) RecordsCell } ), MapQuestionsTable=( RecordsTable{ (4) RecordsCell } ), DashboardPanel ) ) ) ), PortalStationReview=( ( ?stationKey === null: MapConfirmationPanel=( DashboardPanel{ ?canConfirmMap(tally): MapConfirmForm=( FormErrorNote, SubmitButton ) } ) | StationReviewPanel=( DashboardPanel{ StationReviewForm=( ?isNotRight: FormField, FormErrorNote, SubmitButton ) } ) ) ), ?savings !== null: ClientSavingsPanels=( DashboardPanel{ OfficeTasksTable=( RecordsTable{ RecordsCell, RecordsCell{ Badge }, RecordsCell{ ?task.hoursAWeek !== null: SavingsFigure=( FigureBasisList ) }, RecordsCell{ ?task.hoursBackAWeek !== null: SavingsFigure=( FigureBasisList ) } } ) }, DashboardPanel{ GivesBackList=( (n) SavingsFigure=( FigureBasisList ) ) } )
```

### `/privacy`
`src/routes/privacy/+page.svelte`

```
LegalArticle=( LegalSections )
```

### `/projects`
`src/routes/projects/+page.svelte`

```
ProjectsPageHeader=( WorkspaceHeader ){ FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), CompanyFilterChips, ProjectBoard=( ProjectsTabs=( TabStrip ), ( ?shownTab === priorityTasksTab: WaitingOnYouList=( (n) WaitingTaskRow ) | ( ProjectFilterBar, ( ProjectTable=( ProjectTableHeader, ( ?rows as row (row.id): ProjectRow=( ProjectTaskTally, ProjectPriorityCell{ ProjectNameLink, ProjectStatusBadge, ProjectOwnerCell, ProjectOrganisationCell, KitVersionBadge, ProjectStatusBadge, ?project.taskCount > 0: CompletionBar, ?project.isYours: ProjectActionsMenu } ) | EmptyState ) ), ProjectPagination=( ?pageCount > 1: LineIcon, LineIcon ) ) ) ) ){ UnjoinedProjectsPanel=( ?projects.length > 0: DashboardPanel{ RecordsTable }, (3) RecordsCell, RecordsCell{ ProjectStatusBadge=( Badge ) }, RecordsCell{ Button } ) }, Modal{ NewProjectForm=( (3) SmallCapsField=( FormField ), OrganisationSelect=( ?organisations.length > 0: SmallCapsField=( FormField ) ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) }, ?selectedProject !== null: ProjectEditModals=( Modal{ EditProjectForm=( (2) SmallCapsField=( FormField ), [ SmallCapsField=( FormField ) ProjectPositionField=( PriorityField ) ?projectTypes.length > 0: ProjectTypeField=( SmallCapsField ) ], OrganisationSelect=( ?organisations.length > 0: SmallCapsField ), (2) SmallCapsField=( FormField ), ProjectDeployFields=( [ (3) SmallCapsField ] ), ProjectDatabaseFields=( [ SmallCapsField ?hasDatabase: SmallCapsField ], ?isAzureSql: [ (3) SmallCapsField ] ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) }, DangerConfirmModal=( DangerConfirmForm=( FormErrorNote, SubmitButton ) ) ), PriorityModal=( Modal{ PriorityField=( [ PriorityControls=( ArrowIcon, ?tracker.isSaving: WorkingSpinner ) FieldSaveState=( [ ?tracker.isSaving: WorkingSpinner ?tracker.isSaved: SavedTick ], FormErrorNote ) ] ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) } ) }
```

### `/projects/[projectId]`
`src/routes/projects/[projectId]/+page.svelte`

```
ProjectDetailHeader=( ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ){ ( ?isInternalProject: InternalProjectBadge=( Badge ) | KitVersionBadge=( ?standing !== kitStandings.noRep…: Badge ) ), ProjectHeaderMenu=( ActionsMenu ){ HeaderFacts=( ?facts.length > 0: (n) HeaderFact=( LineIcon ) ) } }, Modal{ EditProjectForm=( (2) SmallCapsField=( FormField ), [ SmallCapsField=( FormField ) ProjectPositionField=( PriorityField ) ?projectTypes.length > 0: ProjectTypeField=( SmallCapsField ) ], OrganisationSelect=( ?organisations.length > 0: SmallCapsField ), (2) SmallCapsField=( FormField ), ProjectDeployFields=( [ (3) SmallCapsField ] ), ProjectDatabaseFields=( [ SmallCapsField ?hasDatabase: SmallCapsField ], ?isAzureSql: [ (3) SmallCapsField ] ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) } ), ?isDevelopmentSide: DevelopmentTabs=( TabStrip ), AssignedElsewhereNote, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ?data.bugCauses !== null: BugCausesPanel=( DashboardPanel{ TabStrip, (n) StatTile } ), ( ?isDevelopmentSide: TaskTreePanel=( DashboardPanel{ BacklogFilterBar=( CountedFilterChip{ AssigneeFilterChips=( (n) CountedFilterChip ){ ?isDoneFilterShown: DoneTaskFilter } } ), TaskGroupSections=( (n) TaskGroupSection=( TaskGroupHeader{ ?isOpen: TaskGroupList } ) ) }, ?longTermGroups.length > 0: DashboardPanel{ TaskGroupSections=( (n) TaskGroupSection=( TaskGroupHeader{ ?isOpen: TaskGroupList } ) ) } ) | ProjectDashboard=( ProjectPulseStrip=( [ (4) StatTile ] ), PanelTabs=( TabStrip ), InternalWorkBoard=( TabStrip, DashboardPanel{ BacklogFilterBar=( CountedFilterChip{ AssigneeFilterChips{ ?isDoneFilterShown: DoneTaskFilter } } ), ( ?isTableShown: InternalWorkTable=( (n) InternalWorkGroupTable ) | ?chosenView.key === internalWork…: InternalStatusBoard=( [ (n) Badge ?column.items as item (item.id): StatusBoardCard ] ) | InternalWorkCalendar=( CalendarNavigation{ CalendarGrid }, UndatedEntries ) ) } ), [ (2) GoalListPanel=( DashboardPanel{ GoalStatusFilter, GoalList=( ( ?goalSummaries as goalSummary, g…: GoalRow | EmptyState ) ) }, Modal{ AddGoalForm=( (2) SmallCapsField, GoalHorizonField, FormErrorNote, SubmitButton ) }, ?priorityGoal !== null: PriorityModal=( Modal{ PriorityField, FormErrorNote, SubmitButton } ) ) ProjectPeoplePanel=( DashboardPanel{ (n) PersonRow=( [ PersonInitials ?canRemove: LineIcon ] ) }, Modal{ InvitePersonForm=( SmallCapsField, FormErrorNote, SubmitButton ) }, Modal{ TransferOwnershipForm=( SmallCapsField, FormErrorNote, SubmitButton ) }, ?personAwaitingRemoval !== null: DangerConfirmModal=( DangerConfirmForm ) ) ] ) ), ProjectNewTaskModal=( Modal{ ( ?isInternalSide: NewInternalTaskForm=( NewTaskFormShell=( NewTaskFormFooter ){ SmallCapsField=( FormField ), NewTaskDetailsField=( SmallCapsField ), TaskOwnerField=( SmallCapsField ), NewTaskDueDateField=( SmallCapsField ), TaskGoalAndKindFields=( [ SmallCapsField{ GoalSelectOptions } ?shouldOfferKind: SmallCapsField ] ), ?sequenceChoices.length > 0: TaskSequenceField=( SmallCapsField ) } ) | NewTaskForm=( NewTaskFormShell=( NewTaskFormFooter ){ SmallCapsField=( FormField ), NewTaskDetailsField=( SmallCapsField ), NewTaskDueDateField=( SmallCapsField ), ?!isSubtask: NewTaskStoryFields, TaskGoalAndKindFields=( [ SmallCapsField{ GoalSelectOptions } ?shouldOfferKind: SmallCapsField ] ), ?canShareAcrossType && sharedTyp…: SharedFaultField, ?sequenceChoices.length > 0: TaskSequenceField=( SmallCapsField ) } ) ) } ), TaskRowModals=( ?statusTask !== null: TaskStatusModal=( Modal{ FormErrorNote=( ?message !== null: StatusIcon ), WorkingNote=( ?isWorking: WorkingSpinner ), (n) TaskStatusOption } ), ?goalTask !== null: TaskGoalModal=( Modal{ FormErrorNote=( ?message !== null: StatusIcon ), WorkingNote=( ?isWorking: WorkingSpinner ), (n) TaskGoalChoiceForm } ), ?priorityTask !== null: PriorityModal=( Modal{ PriorityField=( [ PriorityControls FieldSaveState ] ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) } ), ?storyPointsTask !== null: TaskStoryPointsModal=( Modal{ FormErrorNote=( ?message !== null: StatusIcon ), WorkingNote=( ?isWorking: WorkingSpinner ), (n) TaskStoryPointsOption } ), ?autocompleteTask !== null: TaskAutocompleteModal=( Modal{ FormErrorNote=( ?message !== null: StatusIcon ), WorkingNote=( ?isWorking: WorkingSpinner ), (n) TaskAutocompleteOption } ) ), TaskSheet=( ?target !== null && href !== null: Sheet, ( ?taskData === null: BrandSpinner | TaskPage ) )
```

### `/projects/[projectId]/agent-skills`
`src/routes/projects/[projectId]/agent-skills/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), AgentSkillsPanel=( DashboardPanel{ (n) AgentSkillRow=( [ Badge CopyTextButton ], ?lastRun !== null: ?lastRun.needsAttention: Badge, AgentSkillCadenceForm ) } ), AgentSkillRunsPanel=( DashboardPanel{ (n) AgentSkillRunRow=( ?run.needsAttention: Badge ) } )
```

### `/projects/[projectId]/brand`
`src/routes/projects/[projectId]/brand/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), BrandFilesPanels=( DashboardPanel{ BrandFileTable=( RecordsTable{ (5) RecordsCell, ( ?own !== null: RecordsCell | ?fallback !== null && fallbackNa…: RecordsCell | RecordsCell ) } ) }, DashboardPanel{ (n) DocumentRow=( [ DocumentNewVersion=( Modal{ FormField, FormErrorNote, Button } ) DocumentDetailsChange=( Modal{ (2) FormField, DocumentStandingFields, FormErrorNote, SubmitButton } ) DocumentRemoval=( DangerConfirmModal ) ] ) }, ?fallbackName !== null && fallba…: DashboardPanel{ (n) ReachableDocumentRow }, BrandFileAddForm=( DashboardPanel{ FormField{ (n) BrandSlotChoices }, (3) FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } ) ), BrandKitPanels=( DashboardPanel{ BrandSwatches=( BrandDecisionNote ) }, (2) DashboardPanel{ BrandKitList=( BrandDecisionNote ) }, DashboardPanel{ BrandChannelTable=( RecordsTable{ (5) RecordsCell } ) }, (4) DashboardPanel{ BrandKitList=( BrandDecisionNote ) } )
```

### `/projects/[projectId]/deleted`
`src/routes/projects/[projectId]/deleted/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DashboardPanel{ (n) DeletedTaskEntry=( PutBackTaskModal=( DangerConfirmModal=( DangerConfirmForm ) ) ) }
```

### `/projects/[projectId]/deploys`
`src/routes/projects/[projectId]/deploys/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DevelopmentTabs=( TabStrip ), DashboardPanel{ DeployHistoryFilterBar=( (2) InlineField ), (n) DeployHistoryEntry }, ProjectPagination=( ?pageCount > 1: LineIcon, LineIcon )
```

### `/projects/[projectId]/documents`
`src/routes/projects/[projectId]/documents/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), LibrarySearchBox, ( ?data.search === null: DocumentShelf=( ( ?shelves.length === 0: DocumentShelfEmpty | (n) DocumentSectionList=( (n) DocumentRow=( [ DocumentNewVersion DocumentDetailsChange DocumentRemoval ] ) ) ) ) | LibrarySearchResults=( DashboardPanel{ (n) LibraryMatchRow } ) ), DocumentAddForm=( DashboardPanel{ (4) FormField, DocumentStandingFields=( (2) FormField ), FormErrorNote=( ?message !== null: StatusIcon ), Button } )
```

### `/projects/[projectId]/documents/[documentId=uuid]`
`src/routes/projects/[projectId]/documents/[documentId=uuid]/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DocumentReading=( DocumentReaderBar=( LineIcon ), ( ?documentHtml !== null: DocumentProse | ?viewUrl !== null: DocumentFileView=( PageTitle ) ), [ DashboardPanel{ DocumentReviewList=( (n) DocumentReviewItem=( (n) ReviewedClauseItem ) ) } DashboardPanel{ DocumentVersionList } DashboardPanel{ DocumentInputList } DashboardPanel{ SendForSignature=( Modal{ SignerFields, (3) FormField, FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) } ), DocumentSigningList=( (n) SigningRequestItem=( ?isOpen: SubmitButton, FormErrorNote, (n) SignerLine ) ) } ] )
```

### `/projects/[projectId]/errors`
`src/routes/projects/[projectId]/errors/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DevelopmentTabs=( TabStrip ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), DashboardPanel{ ProjectErrorsTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ Badge }, RecordsCell } ){ ?error.status === projectErrorSt…: ResolveErrorForm=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } }, ErrorKeyPanel=( DashboardPanel{ ?isOwner: ( FormErrorNote=( ?message !== null: StatusIcon ), Button ) } )
```

### `/projects/[projectId]/goals`
`src/routes/projects/[projectId]/goals/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DevelopmentTabs=( TabStrip ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ProjectStatePanel=( DashboardPanel ), [ (2) GoalListPanel=( DashboardPanel{ GoalStatusFilter, GoalList=( ( ?goalSummaries as goalSummary, g…: GoalRow=( [ [ PriorityControls PriorityNumberButton ] ( ?!isOpen: GoalStatusPill, ?shouldShowCompletion: ProgressTrack ) ] ) | EmptyState ) ) }, Modal{ AddGoalForm=( (2) SmallCapsField=( FormField ), GoalHorizonField=( SmallCapsField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) }, ?priorityGoal !== null: PriorityModal=( Modal{ PriorityField=( [ PriorityControls FieldSaveState ] ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) } ) ) ]
```

### `/projects/[projectId]/goals/[goalId]`
`src/routes/projects/[projectId]/goals/[goalId]/+page.svelte`

```
GoalDetailHeader=( WorkspaceHeader{ GoalStatusPill, HeaderFacts=( ?facts.length > 0: (n) HeaderFact=( LineIcon ) ) } ){ FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), GoalMeasurePanel=( DashboardPanel{ ProseText } ), ?data.canSeeAutocomplete: GoalAutocompletePanel=( DashboardPanel{ SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ), FormErrorNote=( ?message !== null: StatusIcon ) } ), GoalTaskList=( DashboardPanel{ TaskLinkList=( TaskKindPill, EmptyState ) } ), ConversationThread=( DashboardPanel{ ConversationBaton=( ?stations.length > 0: BatonTrack=( (n) BatonStationNode ) ), (n) MessageRow=( ?handOff !== null: LineIcon, ProseText ), ConversationComposer=( FormErrorNote=( ?message !== null: StatusIcon ), [ HandOffPicker=( (2) FormField ) SubmitButton=( ButtonState ) ] ) } ), LifecyclePanel=( DashboardPanel{ (n) LifecycleStepItem=( [ ?branchAddress !== null: (2) LineIcon ?step.runUrl !== '': LineIcon ] ) } ), ConversationParticipantsPanel=( DashboardPanel{ (n) ParticipantChip=( LineIcon ), ?outsiders.length > 0: AddParticipantForm=( SubmitButton=( ButtonState ) ) } ), Modal{ EditGoalForm=( (2) SmallCapsField=( FormField ), [ SmallCapsField=( FormField ) GoalHorizonField=( SmallCapsField=( FormField ) ) PriorityField=( [ PriorityControls=( ArrowIcon, ?tracker.isSaving: WorkingSpinner ) FieldSaveState=( [ ?tracker.isSaving: WorkingSpinner ?tracker.isSaved: SavedTick ], FormErrorNote ) ] ) ], FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) }, DangerConfirmModal=( DangerConfirmForm=( FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) ) }
```

### `/projects/[projectId]/legacy-data`
`src/routes/projects/[projectId]/legacy-data/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DashboardPanel{ ArchivedTablesTable=( RecordsTable{ (4) RecordsCell } ) }, DashboardPanel{ ArchivedContainersTable=( RecordsTable{ (2) RecordsCell } ) }, DashboardPanel{ ArchivedSqlFilesTable=( RecordsTable{ (4) RecordsCell } ) }, DashboardPanel{ EmptyState }
```

### `/projects/[projectId]/legacy-data/[tableId=uuid]`
`src/routes/projects/[projectId]/legacy-data/[tableId=uuid]/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DashboardPanel{ ArchivedRowsSearch=( [ (3) FormField ] ), ArchivedRowsTable=( RecordsTable{ RecordsCell, (n) RecordsCell } ) }, ArchivedRowsPager
```

### `/projects/[projectId]/legacy-data/[tableId=uuid]/[rowNumber]`
`src/routes/projects/[projectId]/legacy-data/[tableId=uuid]/[rowNumber]/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DashboardPanel{ ArchivedRowFields }
```

### `/projects/[projectId]/legacy-data/archives/[archiveId=uuid]/files`
`src/routes/projects/[projectId]/legacy-data/archives/[archiveId=uuid]/files/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), ArchivedFolderTrail, ( ?asked.container === '': DashboardPanel{ ArchivedContainersTable=( RecordsTable{ (2) RecordsCell } ) } | ( ?folders.length > 0: DashboardPanel{ ArchivedFoldersTable=( RecordsTable{ RecordsCell } ) }, DashboardPanel{ ArchivedFilesTable=( RecordsTable{ (3) RecordsCell } ) }, ArchivedFilesPager ) )
```

### `/projects/[projectId]/legacy-data/archives/[archiveId=uuid]/sql/[sqlFileId=uuid]`
`src/routes/projects/[projectId]/legacy-data/archives/[archiveId=uuid]/sql/[sqlFileId=uuid]/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DashboardPanel{ ProseText }
```

### `/projects/[projectId]/people`
`src/routes/projects/[projectId]/people/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DevelopmentTabs=( TabStrip ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ProjectPeoplePanel=( DashboardPanel{ (n) PersonRow=( [ PersonInitials ?canRemove: LineIcon ] ) }, Modal{ InvitePersonForm=( SmallCapsField=( FormField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) }, Modal{ TransferOwnershipForm=( SmallCapsField=( FormField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) }, ?personAwaitingRemoval !== null: DangerConfirmModal=( DangerConfirmForm=( FormErrorNote, SubmitButton ) ) )
```

### `/projects/[projectId]/requested`
`src/routes/projects/[projectId]/requested/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DevelopmentTabs=( TabStrip ), DesignRequestsPanel=( DashboardPanel{ (n) RequestedGoalSection=( ?canAnswer: ApproveGoalPlanForm, DesignRequestRow=( ?canAnswer && isRequest: DesignRequestAnswerForm ) ) } )
```

### `/projects/[projectId]/site-map`
`src/routes/projects/[projectId]/site-map/+page.svelte`

```
BlueprintHeader=( ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ){ SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ), HeaderFacts=( ?facts.length > 0: (n) HeaderFact=( LineIcon ) ) } ), DevelopmentTabs=( TabStrip ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ?mcpMap !== null: ParitySummary, ( ?journeyMap === null: EmptyState | JourneySiteMap=( ( ?lineMap === null || chosenRole …: EmptyState | JourneyMapPanel=( DashboardPanel{ LineMap, JourneyLegend=( (n) JourneyLegendSample ) } ) ), ViewPanel=( DashboardPanel{ RaiseChangeButton=( RaiseChangeModal ), Wireframe=( WireframeNode ), ViewJourneys=( (n) JourneySwatch ), ?mcpMap !== null: ScreenTools } ), DashboardPanel{ JourneyViewsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ ViewJourneyMarks=( ( ?journeys.length === 0: Badge | (n) JourneySwatch ) ) }, RecordsCell{ ViewReachedFrom } } ) } ) )
```

### `/projects/[projectId]/staged`
`src/routes/projects/[projectId]/staged/+page.svelte`

```
DeployNowButton=( [ ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) FormErrorNote=( ?message !== null: StatusIcon ) ] ), ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DevelopmentTabs=( TabStrip ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), StagedTasksPanel=( HeaderFacts=( ?facts.length > 0: (n) HeaderFact=( LineIcon ) ), DashboardPanel{ (n) StagedTaskRow=( ?task.pullRequestUrl !== '': LineIcon ) } )
```

### `/projects/[projectId]/tasks/[taskId]`
`src/routes/projects/[projectId]/tasks/[taskId]/+page.svelte`

```
TaskDetailHeader=( WorkspaceHeader{ TaskKindPill } ){ FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), TaskWorkLeftNote, TaskWaitingNote=( ?waitedFor !== null: TaskReferenceLink ), TaskStoryPanel=( DashboardPanel{ ?isSupportTask: SupportTaskFacts=( ?task.resolution !== '': ProseText ), ?task.details !== '': ProseText } ), ?isAwaitingResolution: ResolveSupportTaskForm=( FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), AcceptanceCriteriaSection=( DashboardPanel{ (n) CriterionRow=( [ ( ?tracker.isSaving: WorkingSpinner | ?criterion.isMet: LineIcon ) LineIcon ?tracker.errorMessage !== null: FormErrorNote=( ?message !== null: StatusIcon ) ] ) }, Modal{ SmallCapsField=( FormField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) } ), SubtaskList=( DashboardPanel{ TaskLinkList=( TaskKindPill, EmptyState ) } ){ TaskSequencePanel=( DashboardPanel{ SequenceTrack=( (n) SequenceStepNode=( TaskReferenceLink{ ?look.isTicked: LineIcon }, TaskReferenceLink ) ) } ), TaskTodosPanel=( ?todos.length > 0: DashboardPanel, TodoStatusForm=( FieldSaveState=( [ ?tracker.isSaving: WorkingSpinner ?tracker.isSaved: SavedTick ], FormErrorNote ) ), TodoDeleteButton=( [ ?tracker.isSaving: WorkingSpinner LineIcon ], FormErrorNote=( ?message !== null: StatusIcon ) ) ), ChecklistSection=( DashboardPanel{ (n) ChecklistPanel=( LineIcon, ?items.length > 0: (n) ChecklistItemRow=( [ ( ?tracker.isSaving: WorkingSpinner | ?item.isDone: LineIcon ) LineIcon ?tracker.errorMessage !== null: FormErrorNote ] ), AddChecklistItemForm=( SubmitButton, FormErrorNote ), RenameChecklistModal=( Modal{ SmallCapsField, FormErrorNote, SubmitButton } ), DangerConfirmModal=( DangerConfirmForm ) ) }, Modal{ SmallCapsField=( FormField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) } ), TaskAttachmentsSection=( DashboardPanel{ (n) AttachmentRow=( [ AttachmentThumbnail=( ?isImage: ImageThumbnail ) LineIcon ], ?canPreview: AttachmentPreviewModal=( Modal ), DangerConfirmModal=( DangerConfirmForm ) ), ?errorMessage !== null: FormErrorNote=( ?message !== null: StatusIcon ) } ), ConversationThread=( DashboardPanel{ ConversationBaton=( ?stations.length > 0: BatonTrack=( (n) BatonStationNode ) ), (n) MessageRow=( ?handOff !== null: LineIcon, ProseText ), ConversationComposer=( FormErrorNote=( ?message !== null: StatusIcon ), [ HandOffPicker=( (2) FormField ) SubmitButton=( ButtonState ) ] ) } ) }, TaskAside=( TaskFactsPanel=( DashboardPanel{ PriorityMarkToggle=( ( ?tracker.isSaving: WorkingSpinner | LineIcon ) ), ?task.dueDate !== null: TaskDueDate, ?canSeeAutocomplete: TaskAutocompleteFact=( TaskAutocompleteModal ) } ), TaskComplexityPanel=( DashboardPanel{ [ (3) TaskComplexityCount=( FormField ) ], FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) } ), TaskBranchPanel=( DashboardPanel{ TaskBranchLinks=( ( ?branchAddress === null: LineIcon | (2) LineIcon ), ?task.pullRequestUrl !== '': LineIcon ), ?isEditing: TaskBranchForm=( FormErrorNote, SubmitButton ) } ), LifecyclePanel=( DashboardPanel{ (n) LifecycleStepItem=( [ ?branchAddress !== null: (2) LineIcon ?step.runUrl !== '': LineIcon ] ) } ), ConversationParticipantsPanel=( DashboardPanel{ (n) ParticipantChip=( LineIcon ), ?outsiders.length > 0: AddParticipantForm=( SubmitButton ) } ) ), TaskPageModals=( Modal{ TaskEditForm=( (2) SmallCapsField=( FormField ), TaskStatusAndDueFields=( [ (2) SmallCapsField ] ), TaskPlanningFields=( [ (2) SmallCapsField ] ), TaskSequenceField=( SmallCapsField ), PriorityField=( [ PriorityControls FieldSaveState ] ), TaskGoalAndKindFields=( [ SmallCapsField{ GoalSelectOptions } ?shouldOfferKind: SmallCapsField ] ), TaskDepartmentField=( SmallCapsField ), TaskMoveFields=( SmallCapsField, SmallCapsField ), UserStoryFields=( ?isUserStory: [ (3) FormField ] ), TeamPickerFieldset, FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) }, Modal{ NewTaskForm=( NewTaskFormShell=( NewTaskFormFooter ){ SmallCapsField=( FormField ), NewTaskDetailsField=( SmallCapsField ), NewTaskDueDateField=( SmallCapsField ), ?!isSubtask: NewTaskStoryFields, TaskGoalAndKindFields=( [ SmallCapsField{ GoalSelectOptions } ?shouldOfferKind: SmallCapsField ] ), ?canShareAcrossType && sharedTyp…: SharedFaultField, ?sequenceChoices.length > 0: TaskSequenceField=( SmallCapsField ) } ) }, DeleteTaskModal=( ( ?isTaskDone(task.status): Modal | DangerConfirmModal=( DangerConfirmForm ){ SmallCapsField=( FormField ) } ) ) ) }
```

### `/projects/[projectId]/videos/[[library=videoLibrary]]`
`src/routes/projects/[projectId]/videos/[[library=videoLibrary]]/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), VideoLibraryTabs=( TabStrip ), LibrarySearchBox, ( ?data.search === null: VideoLibrary=( ( ?sections.length === 0: VideoLibraryEmpty | ( ?watching !== null: VideoTheatre=( VideoDetailsChange=( Modal{ (2) FormField, FormErrorNote, SubmitButton } ), VideoRoute=( (n) VideoRouteStop ) ), (n) VideoLine=( (n) VideoStop=( VideoPoster ) ) ) ) ) | LibrarySearchResults=( DashboardPanel{ (n) LibraryMatchRow } ) )
```

### `/projects/[projectId]/workflow-map`
`src/routes/projects/[projectId]/workflow-map/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), ( ?reading.kind === productMapRead…: EmptyState | ?reading.kind === productMapRead…: EmptyState | ?openingStage === null: EmptyState | ProductWorkflowMapView=( ( ?stations.length === 0 || shownL…: EmptyState | ( WorkflowMapPanel=( DashboardPanel{ LineMap, WorkflowMapLegend=( (n) LegendSample ) } ), DashboardPanel{ ProductStationsTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ ProductStationStateLine } } ) }, DashboardPanel{ MapWorkflowsTable=( RecordsTable{ (5) RecordsCell } ) } ) ) ) )
```

### `/projects/autocomplete`
`src/routes/projects/autocomplete/+page.svelte`

```
WorkspaceHeader, AutocompleteRegisterFilter, ( ?register.length === 0: EmptyState | ?projectsShown.length === 0: EmptyState | (n) AutocompleteProjectPanel=( DashboardPanel{ (2) (n) AutocompleteRow } ) )
```

### `/projects/kit-versions`
`src/routes/projects/kit-versions/+page.svelte`

```
WorkspaceHeader{ ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ), FormErrorNote=( ?message !== null: StatusIcon ) }, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), DashboardPanel{ (n) KitVersionRow=( LineIcon, KitVersionBadge=( ?standing !== kitStandings.noRep…: Badge ) ) }
```

### `/promo`
`src/routes/promo/+page.svelte`

```
PageMeta, PromoPlayer=( PromoOverlay=( PromoCaptions=( (n) PromoCaptionHeadline ), ?!isReady: BrandSpinner, ?isWatching: ?clock.hasEnded: PromoEndCard=( DiscoveryCallButton, LineIcon ), LineIcon, PromoControls=( LineIcon, PromoChapterBar{ LineIcon } ) ) ), PromoIntro=( DiscoveryCallButton=( ?hasCalendarIcon: LineIcon, LineIcon ) )
```

### `/security`
`src/routes/security/+page.svelte`

```
LegalArticle=( LegalSections )
```

### `/sign/[token]`
`src/routes/sign/[token]/+page.svelte`

```
PageTitle, ( ?data.documentHtml !== null: DocumentProse | ?data.viewUrl !== null: SignedFileView ), ?data.isTheirTurn: ( SignatureForm=( (3) FormField, FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), DeclineForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) )
```

### `/tax-calculator`
`src/routes/tax-calculator/+page.svelte`

```
TakeHomePageHead=( PageMeta ), CalculatorSubNavigation, CalculatorHero=( HeroIllustration ), SectionHeading{ TaxYearSelect=( InlineField ) }, EarningsForm=( EarningTypeTiles=( EarningTypeIcon ), ?form.isEmployed: BigAmountField=( ?periodAmount.errorMessage: StatusIcon ), ?form.isSelfEmployed: SelfEmploymentFields=( ( ?form.earningType === earningTyp…: BigAmountField=( ?periodAmount.errorMessage: StatusIcon ) | PeriodAmountField=( ?periodAmount.errorMessage: StatusIcon ) ), PeriodAmountField=( ?periodAmount.errorMessage: StatusIcon ), ExpenseExamples=( DisclosureMarker ), ToggleSwitch{ ?isCisSubcontractor: PeriodAmountField=( ?periodAmount.errorMessage: StatusIcon ) } ), TaxRegionField=( FormField ), MoreAccurateOptions=( DisclosureMarker, PensionField=( FormField ), StudentLoanFields=( FormField ), ?form.isEmployed: PeriodAmountField=( ?periodAmount.errorMessage: StatusIcon ), ?form.isSelfEmployed: MileageAndHomeFields=( [ (2) FormField ], ?form.vehicleType !== vehicleTyp…: PeriodAmountField ) ) ), TakeHomeEstimatePanel=( TakeHomePanel{ ?estimate: TakeHomeCard=( ResultPeriodToggle, ?!isLoss: ( TakeHomeDonut, SegmentLegend ), TakeHomeNote=( StatusIcon ) ), TakeHomeActions=( [ (2) LineIcon ] ), EmptyTakeHome } ), ?estimate: ( BiggerPictureSection=( SectionHeading, [ WhatIfCard=( WidgetIcon ) LivingCostsCard=( WidgetIcon, FormField ) ] ), EveryPoundSection=( SectionHeading{ LineIcon }, [ BreakdownCard=( ?period === resultPeriods.quarte…: QuarterlyViewNote, BreakdownTable, BandsDisclosure=( DisclosureMarker, BreakdownTable, ?nationalInsurance.length > 0: BreakdownTable ), EstimateExclusions=( DisclosureMarker ) ) YearComparisonCard TradingRoutesCard=( TradingRouteTiles, CompanyPayFields=( [ ( FormField, ?choices.directorSalaryError: StatusIcon, ?isUnpayable: StatusIcon ) ( FormField, ?choices.runningCostsError: StatusIcon ) ] ), ?company: CompanyWorkingDisclosure=( DisclosureMarker, BreakdownTable ), TradingRouteNotes=( LineIcon, DisclosureMarker ) ) ], ?isPayingHigherRates(estimate): HighIncomeNotice ), ?bill: SelfAssessmentSection=( SectionHeading, [ SelfAssessmentBillCard=( WidgetIcon, ?plan: PaymentTimeline, BreakdownTable ) ?paymentsOnAccount: PaymentsOnAccountCard=( WidgetIcon ) MakingTaxDigitalCard=( WidgetIcon, ?isInScope: QuarterlyDeadlines ) Class2Card=( WidgetIcon ) ] ), DeadlinesEmailCard=( WidgetIcon, ?isSent: DeadlinesEmailSent, ?!isSent: ( FormField, FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) ) ), ComparisonsSection=( SectionHeading, (n) ComparisonCard=( ?comparison.tradingRoutes: SavedTradingRoutes ) ){ HowItWorksSection=( SectionHeading, PlainEnglishExplanations=( DisclosureMarker ), FigureSources=( LineIcon ) ), ClosingStrip=( LineIcon ) }, ?estimate: MobileTakeHomeBar
```

### `/terms`
`src/routes/terms/+page.svelte`

```
LegalArticle=( LegalSections )
```

### `/terms/accept`
`src/routes/terms/accept/+page.svelte`

```
PageTitle, LegalSections, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), (2) Button
```

### `/terms/skills`
`src/routes/terms/skills/+page.svelte`

```
PageTitle, (n) SkillAreaList
```

### `/tools/trade-ready`
`src/routes/tools/trade-ready/+page.svelte`

```
PageTitle, RefundCheckForm=( MoneyField=( FormField ), ChoiceChips{ ?device.isUsingExactDeducted: MoneyField=( FormField ), MoneyField=( FormField ) } ), RefundResult=( ( ?estimate.tiedUpByUnregisteredRa…: RefundRow, (2) RefundRow, ?isOwed: RefundRow ), RefundWorkings=( BreakdownTable, SourceLine ) ), SourceLine, ChecklistCallToAction=( Button )
```

### `/tools/trade-ready/account`
`src/routes/tools/trade-ready/account/+page.svelte`

```
PageTitle, ( ?account === null: Button | ( AccountSavePanel=( Button ), ReminderChoice=( ( ?hasAskedForReminders: Button | Button ) ) ) )
```

### `/tools/trade-ready/checklist`
`src/routes/tools/trade-ready/checklist/+page.svelte`

```
( ?isShowingQuestions: ChecklistQuestionStep=( Button ) | ChecklistView=( ChecklistSummary=( PageTitle, [ (2) SummaryStat ?deadline !== undefined: SummaryStat ], ChecklistBasisLine, [ (2) Button ] ), (2) (n) ChecklistItemCard=( StakeBadge=( Badge ), ItemStatusButtons ), ?sorted.length > 0: (n) ChecklistItemCard=( StakeBadge=( Badge ), ItemStatusButtons ), SourceLine, ActionPlan=( StakeBadge=( Badge ), Button ) ) )
```

### `/tools/trade-ready/expenses`
`src/routes/tools/trade-ready/expenses/+page.svelte`

```
PageTitle, ExpensesTradePicker=( FormField ), ?tradeItems.length > 0: ExpenseSection=( ExpenseRows=( MoneyField=( FormField ) ) ), ExpenseSection=( ExpenseRows=( MoneyField=( FormField ) ) ), ExpenseSection=( ExpenseRows=( MoneyField=( FormField ) ) ){ MilesField=( FormField, SourceLine ) }, ExpensesResult=( ( ?claim.mileage > 0: RefundRow, RefundRow ), ?claim.tradingAllowanceSaving !=…: TradingAllowanceRow=( RefundRow, SourceLine ), ExpensesHandOn=( Button ) ), NotAllowedPanel=( SourceLine )
```

### `/tools/trade-ready/getting-set-up`
`src/routes/tools/trade-ready/getting-set-up/+page.svelte`

```
PageTitle, SetUpStep, SetUpStep{ SourceLine }, SetUpStep{ UtrLetterExample, SourceLine }, SetUpStep{ PhoneLink }, SetUpStep{ SourceLine }, SetUpStep{ Button }
```

### `/tools/trade-ready/gross-status`
`src/routes/tools/trade-ready/gross-status/+page.svelte`

```
PageTitle, GrossStatusForm=( ChoiceChips{ ?!isSoleTrader: FormField, MoneyField=( FormField ), ChoiceChips } ), GrossStatusResult=( ( GrossTestRows, RefundRow, ?check.shortBy !== null: RefundRow, RefundRow ), ?isLimitedCompany: SourceLine ), GrossStatusGuide=( SourceLine )
```

### `/tools/trade-ready/invoice`
`src/routes/tools/trade-ready/invoice/+page.svelte`

```
PageTitle, InvoiceDetailsForm=( (3) InvoiceTextField=( FormField ), ?isVatRegistered: InvoiceTextField=( FormField ), (2) InvoiceTextField=( FormField ), (4) InvoiceTextField=( FormField ) ), InvoiceLinesPanel=( (n) InvoiceLineEditor=( FormField, ChoiceChips{ MoneyField=( FormField ) } ), Button ), InvoiceTermsPanel=( (2) ChoiceChips, SourceLine ), InvoiceGapsLine, InvoicePaper=( InvoicePaperHeader, (2) BreakdownTable ), Button
```

### `/tools/trade-ready/key-dates`
`src/routes/tools/trade-ready/key-dates/+page.svelte`

```
PageTitle, ?next !== undefined: NextKeyDateCard, KeyDatesList=( (2) KeyDateRow ), SourceLine, MissedDeadlinePanel=( (2) SourceLine )
```

### `/tools/trade-ready/making-tax-digital`
`src/routes/tools/trade-ready/making-tax-digital/+page.svelte`

```
PageTitle, MakingTaxDigitalForm=( (2) MoneyField=( FormField ), ChoiceChips ), MakingTaxDigitalResult=( RefundRow, ?check.verdict !== makingTaxDigi…: RefundRow, SourceLine ), ReadinessList
```

### `/tools/trade-ready/statements`
`src/routes/tools/trade-ready/statements/+page.svelte`

```
PageTitle, StatementsNextDue, StatementForm=( (2) FormField, (3) MoneyField=( FormField ), Button ), StatementLog=( StatementGapCard=( Button ), ?logged as entry (entry.index): StatementCard=( BreakdownTable ) ), ?entries.length > 0: StatementTotalsPanel=( BreakdownTable, (2) Button ), SourceLine
```

### `/tools/trade-ready/who-to-call`
`src/routes/tools/trade-ready/who-to-call/+page.svelte`

```
PageTitle, [ (2) HelplineCard=( PhoneLink, SourceLine ) ], FreeHelpPanel
```

### `/upload/[token]`
`src/routes/upload/[token]/+page.svelte`

```
?data.taskTitle === null: PageTitle, ( PageTitle, TaskUploadZone{ SentFileList=( ?pageFiles.hasFiles: (n) SentFileRow=( ?isOnItsWay || hasFailed: LineIcon ) ) } )
```

### `/waiting-on-you`
`src/routes/waiting-on-you/+page.svelte`

```
WorkspaceHeader, CompanyFilterChips, (n) WaitingGroupSection=( (n) WaitingPanelTable=( DashboardPanel{ RecordsTable{ (3) RecordsCell, ?panel.canMarkSeen: RecordsCell{ SeenForm=( Button, FormErrorNote ) } }, ?canSeeEverything: SeenForm=( Button, FormErrorNote ) } ) )
```

### `/what-we-do`
`src/routes/what-we-do/+page.svelte`

```
PageMeta, OfferStepsSection=( (n) OfferStepCard=( ?step.isMonthlyRetainer: SignalBadge ), DiscoveryCallButton=( ?hasCalendarIcon: LineIcon, LineIcon ) ), OfferTermsSection=( DiscoveryCallButton=( ?hasCalendarIcon: LineIcon, LineIcon ) ), DiscoveryCallSection=( DiscoveryCallButton=( ?hasCalendarIcon: LineIcon, LineIcon ) )
```

### `/what-we-have-built`
`src/routes/what-we-have-built/+page.svelte`

```
PageMeta, WhatWeHaveBuiltSection=( (n) BuiltProductCard ), DiscoveryCallSection=( DiscoveryCallButton=( ?hasCalendarIcon: LineIcon, LineIcon ) )
```

## Components of the site

| Component | Used by | Definition |
| --- | --- | --- |
| `RecordsCell` | 246 | — |
| `FormErrorNote` | 198 | `?message !== null: StatusIcon` |
| `SubmitButton` | 120 | `ButtonState` |
| `LineIcon` | 71 | — |
| `SmallCapsField` | 36 | `FormField` |
| `FlashMessage` | 35 | `?message !== undefined && messag…: StatusIcon` |
| `FormOutcomeNote` | 34 | `( ?isRefused: FormErrorNote \| FlashMessage )` |
| `DangerConfirmModal` | 25 | `DangerConfirmForm` |
| `ProjectPageHeader` | 20 | `TabStrip, WorkspaceHeader{ ProjectStatusBadge }` |
| `CopyTextButton` | 19 | — |
| `BooksPressButton` | 17 | `Button, FormErrorNote` |
| `ArchivedLabelledList` | 16 | — |
| `SourceLine` | 15 | — |
| `PageMeta` | 14 | — |
| `ProseText` | 14 | — |
| `StatTile` | 13 | — |
| `ArchiveNotArrived` | 12 | `DashboardPanel{ EmptyState }` |
| `HeaderFacts` | 10 | `?facts.length > 0: (n) HeaderFact` |
| `StatusIcon` | 9 | — |
| `WorkingSpinner` | 9 | — |
| `DevelopmentTabs` | 8 | `TabStrip` |
| `DiscoveryCallButton` | 8 | `?hasCalendarIcon: LineIcon, LineIcon` |
| `DisclosureMarker` | 7 | — |
| `FieldSaveState` | 7 | `[ ?tracker.isSaving: WorkingSpinner ?tracker.isSaved: SavedTick ], FormErrorNote` |
| `WidgetIcon` | 7 | — |
| `ActionsMenu` | 6 | — |
| `BrandWordmark` | 6 | — |
| `ChevronIcon` | 6 | `LineIcon` |
| `DocumentProse` | 6 | — |
| `MoneyField` | 6 | `FormField` |
| `SectionHeading` | 6 | — |
| `BooksPeriodForm` | 5 | `Button` |
| `ButtonState` | 5 | `( ?isSaving: WorkingSpinner \| ?isSaved: SavedTick )` |
| `ChoiceChips` | 5 | — |
| `DiscoveryCallSection` | 5 | `DiscoveryCallButton` |
| `FiledEmailsSection` | 5 | `RecordsTable{ FiledEmailCells }, ?tagging !== undefined: TagEmailForm` |
| `LeadWorkspaceHeader` | 5 | `WorkspaceHeader{ LeadTabs }` |
| `LegalArticle` | 5 | `LegalSections` |
| `PersonInitials` | 5 | — |
| `PriorityField` | 5 | `[ PriorityControls FieldSaveState ]` |
| `ProjectStatusBadge` | 5 | `Badge` |
| `RefundRow` | 5 | — |
| `RequestStatusPill` | 5 | `Badge` |
| `BrandKitPanels` | 4 | `DashboardPanel{ BrandSwatches }, (2) DashboardPanel{ BrandKitList }, DashboardPanel{ BrandChannelTable }, (4) DashboardPanel{ BrandKitList }` |
| `CaptureSourceLink` | 4 | — |
| `CashflowLine` | 4 | — |
| `ClaimCard` | 4 | — |
| `ClaimList` | 4 | — |
| `CountedFilterChip` | 4 | — |
| `DeadlinesTabs` | 4 | `TabStrip` |
| `NavGroupHeading` | 4 | — |
| `NoLeadOrganisation` | 4 | `EmptyState, [ OpenLeadOrganisationButton CopyTextButton ]` |
| `PriorityControls` | 4 | `ArrowIcon, ?tracker.isSaving: WorkingSpinner` |
| `SendingOptionRow` | 4 | — |
| `StagePill` | 4 | — |
| `StatementFigureCell` | 4 | `RecordsCell` |
| `WorkingNote` | 4 | `?isWorking: WorkingSpinner` |
| `AddAnythingBox` | 3 | `(2) FormField, Button, FormErrorNote` |
| `ApprovalDecisionForms` | 3 | `BooksPressButton, FormField, FormErrorNote, Button` |
| `ArrowIcon` | 3 | `LineIcon` |
| `BillingScheduleLineRows` | 3 | `(n) BillingScheduleLineRow, Button` |
| `BreachRuleNote` | 3 | — |
| `CallGapsNote` | 3 | — |
| `ConnectSection` | 3 | — |
| `ContentStageBadge` | 3 | `Badge` |
| `DocumentRow` | 3 | `[ DocumentNewVersion DocumentDetailsChange DocumentRemoval ]` |
| `FamilyCommunicationsView` | 3 | `PageTitle, ( ?emails !== null: DashboardPanel{ TabStrip, FiledEmailsTable } \| DashboardPanel{ EmptyState } )` |
| `FormsAwaitingExport` | 3 | `DashboardPanel{ EmptyState }` |
| `FormsSectionTabs` | 3 | `TabStrip` |
| `HmrcPressForm` | 3 | `Button, FormErrorNote` |
| `InvoiceDocumentFacts` | 3 | — |
| `KitVersionBadge` | 3 | `?standing !== kitStandings.noRep…: Badge` |
| `LibraryPreview` | 3 | — |
| `LineChoiceField` | 3 | `FormField` |
| `NewTaskForm` | 3 | `NewTaskFormShell{ SmallCapsField, NewTaskDetailsField, NewTaskDueDateField, ?!isSubtask: NewTaskStoryFields, TaskGoalAndKindFields, ?canShareAcrossType && sharedTyp…: SharedFaultField, ?sequenceChoices.length > 0: TaskSequenceField }` |
| `PeriodAmountField` | 3 | `?periodAmount.errorMessage: StatusIcon` |
| `PersonLine` | 3 | `PersonInitials` |
| `PrintOnPaper` | 3 | — |
| `PriorityMarkToggle` | 3 | `( ?tracker.isSaving: WorkingSpinner \| LineIcon )` |
| `PriorityModal` | 3 | `Modal{ PriorityField, FormErrorNote, SubmitButton }` |
| `PriorityNumberButton` | 3 | — |
| `ProgrammeTodayLine` | 3 | — |
| `QuietActionButton` | 3 | `ButtonState, FormErrorNote` |
| `RequestRegisterView` | 3 | `PageTitle, TabStrip, DashboardPanel{ TabStrip, RequestSearchBox, RequestRegisterTable }` |
| `SalesSearchBox` | 3 | `SubmitButton` |
| `StatementTable` | 3 | `RecordsTable{ RecordsCell, StatementFigureCell }` |
| `StatusSelect` | 3 | `FieldSaveState` |
| `TaskDueDate` | 3 | — |
| `TaskGoalAndKindFields` | 3 | `[ SmallCapsField{ GoalSelectOptions } ?shouldOfferKind: SmallCapsField ]` |
| `TaskKindPill` | 3 | — |
| `TaskReferenceLink` | 3 | — |
| `TaskSequenceField` | 3 | `SmallCapsField` |
| `VariationStatusPill` | 3 | `Badge` |
| `WorkflowMapView` | 3 | `?tabs !== null: TabStrip, ( ?shownView !== null && shownLine…: ( WorkflowMapPanel, ?details !== null: StationPanel ) \| WorkflowMapTablePane )` |
| `AccountMenu` | 2 | `LineIcon, (n) AccountMenuGroup, ThemeChooser` |
| `ArchivedContainersTable` | 2 | `RecordsTable{ (2) RecordsCell }` |
| `ArchivedFieldsPane` | 2 | `?fields === null: EmptyState, ?fields !== null: ArchivedLabelledList` |
| `AskClaudeToDraftApproach` | 2 | `CopyTextButton` |
| `BacklogFilterBar` | 2 | `CountedFilterChip{ AssigneeFilterChips{ ?isDoneFilterShown: DoneTaskFilter } }` |
| `BigAmountField` | 2 | `?periodAmount.errorMessage: StatusIcon` |
| `BillFields` | 2 | `(3) FormField` |
| `BilledLinesTable` | 2 | `RecordsTable{ (4) RecordsCell, ?isCharged: RecordsCell, (6) RecordsCell, ?isCharged: (3) RecordsCell }` |
| `BillingCustomerField` | 2 | `FormField` |
| `BillingScheduleSettingsFields` | 2 | `[ (7) FormField ]` |
| `BrandDecisionNote` | 2 | — |
| `BrandFilesPanels` | 2 | `DashboardPanel{ BrandFileTable }, DashboardPanel{ (n) DocumentRow }, ?fallbackName !== null && fallba…: DashboardPanel{ (n) ReachableDocumentRow }, BrandFileAddForm` |
| `BrandSpinner` | 2 | — |
| `BroughtInBySelect` | 2 | — |
| `BudgetLineModal` | 2 | `Modal{ (3) FormField, FormErrorNote, Button }` |
| `BuildingControlFileRows` | 2 | — |
| `BusinessBrainBody` | 2 | `TabStrip, DashboardPanel{ ( ?shownTab === businessBrainTabKe…: ( DomainWordCloud, BusinessBrainQuestionRecordLinks ) \| ?shownTab === businessBrainTabKe…: BusinessBrainFilesTable \| ?shownTab === businessBrainTabKe…: BusinessBrainPagesTable \| ?shownTab === businessBrainTabKe…: BrainCheckTable ) }` |
| `BusinessBrainPageText` | 2 | `DashboardPanel{ ProseText }` |
| `BusinessBrainPagesTable` | 2 | `RecordsTable{ (3) RecordsCell }` |
| `BusinessBrainSourcePanel` | 2 | `DashboardPanel` |
| `BusinessProfilePanel` | 2 | `DashboardPanel` |
| `CalendarEntryLink` | 2 | — |
| `CalendarEventsTable` | 2 | `RecordsTable{ (2) RecordsCell, RecordsCell{ ?event.isCompanyEvent: Badge, ?event.isClientVisible: Badge }, RecordsCell, ?isShowingProject: RecordsCell, (2) RecordsCell }` |
| `CapturesSection` | 2 | — |
| `CashflowItemModal` | 2 | `Modal{ CashflowItemFields, FormErrorNote, Button }` |
| `CashflowWeeksTable` | 2 | `RecordsTable{ RecordsCell, (n) RecordsCell, (3) RecordsCell }` |
| `ChangesTable` | 2 | `RecordsTable{ (3) RecordsCell }` |
| `ChaseInvoiceTicks` | 2 | — |
| `ChaserList` | 2 | `?hasChasers: (n) ChaserCard` |
| `ChasesTable` | 2 | `RecordsTable{ RecordsCell, ?customerNameOf !== null: RecordsCell, (7) RecordsCell }` |
| `ChatUnreadBadge` | 2 | `?hasUnread: Badge` |
| `ClientDocumentList` | 2 | `( ?entries as entry (entry.slug): ClientDocumentRow \| EmptyState )` |
| `CompanyDeadlinesTable` | 2 | `RecordsTable{ (4) RecordsCell, RecordsCell{ ?!deadline.isDone: MarkDeadlineDoneForm } }` |
| `CompanyFilterChips` | 2 | — |
| `ConversationParticipantsPanel` | 2 | `DashboardPanel{ (n) ParticipantChip, ?outsiders.length > 0: AddParticipantForm }` |
| `ConversationThread` | 2 | `DashboardPanel{ ConversationBaton, (n) MessageRow, ConversationComposer }` |
| `CostCodingFields` | 2 | `(3) FormField` |
| `CostVatFields` | 2 | `?vatChoice.isVatRegistered: FormField, FormField` |
| `CustomerFields` | 2 | `(4) FormField` |
| `DirectorAnswerEntry` | 2 | `Badge` |
| `DocumentAddForm` | 2 | `DashboardPanel{ (4) FormField, DocumentStandingFields, FormErrorNote, Button }` |
| `DocumentBadges` | 2 | `(n) Badge` |
| `DocumentFile` | 2 | — |
| `DocumentReading` | 2 | `DocumentReaderBar, ( ?documentHtml !== null: DocumentProse \| ?viewUrl !== null: DocumentFileView ), [ DashboardPanel{ DocumentReviewList } DashboardPanel{ DocumentVersionList } DashboardPanel{ DocumentInputList } DashboardPanel{ SendForSignature, DocumentSigningList } ]` |
| `DocumentShelf` | 2 | `( ?shelves.length === 0: DocumentShelfEmpty \| (n) DocumentSectionList )` |
| `DocumentStandingFields` | 2 | `(2) FormField` |
| `DomainRulesTable` | 2 | `RecordsTable{ (2) RecordsCell, RecordsCell{ DomainRulePlaces }, RecordsCell }` |
| `DomainWordCloud` | 2 | `?wordCount === 0: EmptyState, DomainCloudKey, ?chosenWord !== undefined: DomainCloudChosenThing` |
| `DraftInvoiceForm` | 2 | `[ BillingCustomerField (4) FormField ], BillingScheduleLineRows, FormErrorNote, Button` |
| `DueDateField` | 2 | `FieldSaveState` |
| `DueSoonPanel` | 2 | `?deadlines.length > 0: DashboardPanel{ CompanyDeadlinesTable }` |
| `EditProjectForm` | 2 | `(2) SmallCapsField, [ SmallCapsField ProjectPositionField ?projectTypes.length > 0: ProjectTypeField ], OrganisationSelect, (2) SmallCapsField, ProjectDeployFields, ProjectDatabaseFields, FormErrorNote, SubmitButton` |
| `ExpiringSoonPanel` | 2 | `?rows.length > 0: DashboardPanel{ RenewalsRegisterTable }` |
| `FigureTiles` | 2 | `(n) StatTile` |
| `FiledEmailsTable` | 2 | `RecordsTable{ (2) RecordsCell, RecordsCell{ ?email.pathway !== '': Badge }, (3) RecordsCell }` |
| `FirmActions` | 2 | `[ ?isReady: Button ?canSkip: SkipFirmButton ]` |
| `FirmCardView` | 2 | `ResearchTools, TabStrip, ( ?selectedKey === cardTabKeys.ema…: ( CardEmail, ?isFollowedUp: FollowUps ) \| ?selectedKey === cardTabKeys.dis…: CardDiscussion \| ?selectedKey === cardTabKeys.fin…: CardFinancials \| ?selectedKey === cardTabKeys.sum…: CardSummary \| ?selectedKey === cardTabKeys.ref…: CardFindings \| ?selectedKey === cardTabKeys.cha…: ChangesTable \| CardPeopleAndNotes )` |
| `FirstTermsWording` | 2 | — |
| `ForecastAgainstActualTable` | 2 | `RecordsTable{ (6) RecordsCell }` |
| `FormFileList` | 2 | — |
| `FrameNavLink` | 2 | `( ?step === undefined: LineIcon \| ( FrameStepNumber, FrameStepCount ) )` |
| `FramePicker` | 2 | `LineIcon, ?isOpen: FramePickerList` |
| `GivesBackList` | 2 | `(n) SavingsFigure` |
| `GoalHorizonField` | 2 | `SmallCapsField` |
| `GoalListPanel` | 2 | `DashboardPanel{ GoalStatusFilter, GoalList }, Modal{ AddGoalForm }, ?priorityGoal !== null: PriorityModal` |
| `GoalStatusPill` | 2 | — |
| `GroupUnderForm` | 2 | `SubmitButton` |
| `IdeaCategoryField` | 2 | `FormField` |
| `InternalProjectBadge` | 2 | `Badge` |
| `InvoiceDocumentPage` | 2 | `PrintOnPaper{ WorkspaceHeader{ Badge, (2) Button }, DashboardPanel{ InvoiceDocument } }` |
| `InvoiceDocumentParty` | 2 | `InvoiceDocumentFacts` |
| `JourneySwatch` | 2 | — |
| `LabourWeekPicker` | 2 | — |
| `LeadQuoteDocument` | 2 | `LeadQuoteLinesTable, LeadQuoteTotals` |
| `LeadQuoteVersions` | 2 | — |
| `LeadTabs` | 2 | `TabStrip` |
| `LeaveRequestMoves` | 2 | `[ ?canChoose: [ (2) Button ] ?canWithdraw: Button ?canCancel: Button ]` |
| `LegalSections` | 2 | — |
| `LibrarySearchBox` | 2 | — |
| `LibrarySearchResults` | 2 | `DashboardPanel{ (n) LibraryMatchRow }` |
| `LifecyclePanel` | 2 | `DashboardPanel{ (n) LifecycleStepItem }` |
| `LoanAccountFields` | 2 | `(2) FormField` |
| `LoanBudgetModal` | 2 | `Modal{ LoanBudgetFields, FormErrorNote, Button }` |
| `MapWorkflowsTable` | 2 | `RecordsTable{ (5) RecordsCell }` |
| `MeetingStageBadge` | 2 | `Badge` |
| `MeetingTimeChoice` | 2 | `FormField{ (n) MeetingDayOptions }` |
| `MobileMenuButton` | 2 | `LineIcon` |
| `NavigationProgressLine` | 2 | — |
| `NetworkSection` | 2 | `?connection.captureId !== null: CaptureSourceLink, ?route !== undefined: WarmestRouteSection` |
| `NewTaskDetailsField` | 2 | `SmallCapsField` |
| `NewTaskDueDateField` | 2 | `SmallCapsField` |
| `NewTaskFormShell` | 2 | `NewTaskFormFooter` |
| `NewsPageBody` | 2 | `TabStrip, ( ?isOnWatchList: NewsWatchListPanel \| NewsStoriesPanel )` |
| `NewsletterSignUpForm` | 2 | `( SubmitButton, FormErrorNote )` |
| `OfferStepCard` | 2 | `?step.isMonthlyRetainer: SignalBadge` |
| `OfficeTasksTable` | 2 | `RecordsTable{ RecordsCell, RecordsCell{ Badge }, RecordsCell{ ?task.hoursAWeek !== null: SavingsFigure }, RecordsCell{ ?task.hoursBackAWeek !== null: SavingsFigure } }` |
| `OpenLeadOrganisationButton` | 2 | `QuietActionButton` |
| `OrderStatusBadges` | 2 | `[ Badge ?billing !== undefined: (2) Badge ]` |
| `OrganisationDetailsFields` | 2 | `FormField, (n) OrganisationDetailInput` |
| `OrganisationDomainBody` | 2 | `( ?!isBrainOpen: EmptyState \| ?domain === null \|\| cloud === nu…: EmptyState ), TabStrip, ( ?shownTab === domainTabKeys.cloud: DashboardPanel{ DomainWordCloud } \| ?shownTab === domainTabKeys.thin…: DomainThingsPane \| ?shownTab === domainTabKeys.rules: DashboardPanel{ DomainRulesTable } \| ?shownTab === domainTabKeys.ques…: DashboardPanel{ DomainQuestionsTable } \| DashboardPanel{ DomainWordsTable } )` |
| `OrganisationSelect` | 2 | `?organisations.length > 0: SmallCapsField` |
| `OwnerPicker` | 2 | `(n) PersonInitials, FormErrorNote, Button` |
| `PackCommentList` | 2 | — |
| `PackSignerFields` | 2 | `(3) FormField` |
| `PartiesTable` | 2 | `RecordsTable{ (3) RecordsCell }` |
| `PartiesView` | 2 | `PageTitle, DashboardPanel{ PartiesTable }, DashboardPanel{ (n) PartyContactBook }, ArchiveNotArrived` |
| `PayFiguresTable` | 2 | `RecordsTable{ RecordsCell, (n) RecordsCell }` |
| `PersonFacts` | 2 | `WarmthPill` |
| `PersonFieldsForm` | 2 | `FormErrorNote, [ FormField ?contactId !== null: FormField (2) FormField PersonProfileFields ], SubmitButton` |
| `PersonLinkList` | 2 | `[ (n) PersonLinkChip EmptyState ], SubmitButton` |
| `PersonNoteTimeline` | 2 | `ProseText, SubmitButton` |
| `PhoneLink` | 2 | — |
| `PortalGoalRow` | 2 | `ProgressTrack` |
| `PortalLink` | 2 | `LineIcon` |
| `PositionWordsFields` | 2 | `(3) FormField` |
| `ProfileReviewsTable` | 2 | `RecordsTable{ (4) RecordsCell }` |
| `ProgrammePushBar` | 2 | — |
| `ProgressTrack` | 2 | — |
| `ProjectPagination` | 2 | `?pageCount > 1: LineIcon, LineIcon` |
| `ProjectPeoplePanel` | 2 | `DashboardPanel{ (n) PersonRow }, Modal{ InvitePersonForm }, Modal{ TransferOwnershipForm }, ?personAwaitingRemoval !== null: DangerConfirmModal` |
| `ProspectResultTable` | 2 | `[ (2) ( ProspectSeedFields, SubmitButton ) ]` |
| `ReachableDocumentRow` | 2 | — |
| `RegisterChoiceSelect` | 2 | `FormField` |
| `RenewalEntryForm` | 2 | `DashboardPanel{ [ (5) FormField (2) RegisterChoiceSelect Button ] }` |
| `RenewalsRegisterTable` | 2 | `RecordsTable{ RecordsCell{ Badge }, (5) RecordsCell }` |
| `RequestSearchBox` | 2 | — |
| `SalesRegisterPage` | 2 | `WorkspaceHeader, Button, SalesSearchBox, RegisterStageTabs, ?reading.isPitchOnly: PitchStepTabs, FormOutcomeNote, ( ?clients.length === 0: EmptyState \| ClientTable )` |
| `SavedTick` | 2 | — |
| `SavingsFigure` | 2 | `FigureBasisList` |
| `SecondStepCodeField` | 2 | `SmallCapsField` |
| `ServiceChoiceFields` | 2 | `(2) FormField` |
| `ServiceEndEmailPreview` | 2 | — |
| `SignalBadge` | 2 | — |
| `StaffContactFields` | 2 | `[ (5) FormField ]` |
| `StaffDetailsFields` | 2 | `[ (8) FormField WorkingWeekdaysField ]` |
| `StaffLoginField` | 2 | `FormField` |
| `StakeBadge` | 2 | `Badge` |
| `StatementLinesTable` | 2 | `RecordsTable{ (4) RecordsCell, RecordsCell{ StatementLineMatchForm } }` |
| `SummaryPoints` | 2 | — |
| `SupplierGroupField` | 2 | `FormField` |
| `TaskAutocompleteModal` | 2 | `Modal{ FormErrorNote, WorkingNote, (n) TaskAutocompleteOption }` |
| `TaskLinkList` | 2 | `TaskKindPill, EmptyState` |
| `TaskListRow` | 2 | `TaskCardHandle{ TaskRowTitle{ TaskCardActions } }, TaskCardFacts, TaskCardFooter, ?isOpen: SubtaskRows` |
| `TeamMemberProfile` | 2 | — |
| `ThemeChooser` | 2 | `ThemeChoiceDot` |
| `TodoDeleteButton` | 2 | `[ ?tracker.isSaving: WorkingSpinner LineIcon ], FormErrorNote` |
| `TodoListPanel` | 2 | `DashboardPanel{ TabStrip, TodosTable }` |
| `TodosTable` | 2 | `RecordsTable{ (4) RecordsCell, RecordsCell{ Badge } }` |
| `TradingBusinessField` | 2 | `FormField` |
| `TypedBoxField` | 2 | `FormField` |
| `ValuationDueBadge` | 2 | `?pill !== null: Badge` |
| `VariationRecordView` | 2 | `VariationHeader, DashboardPanel{ ArchivedLabelledList }, DashboardPanel{ VariationLinesTable }, DashboardPanel{ VariationMessages }, DashboardPanel{ ArchivedLabelledList }` |
| `VariationRegisterView` | 2 | `PageTitle, (n) StatTile, DashboardPanel{ TabStrip, RequestSearchBox, VariationRegisterTable }` |
| `WarmestRouteSection` | 2 | `( (n) LineIcon, LineIcon )` |
| `WarmthPill` | 2 | — |
| `WorkflowMapPanel` | 2 | `DashboardPanel{ LineMap, WorkflowMapLegend }` |
| `AboutStorySection` | 1 | — |
| `AboutTeamSection` | 1 | `(n) TeamMemberProfile` |
| `AbsencePanel` | 1 | `DashboardPanel{ AbsenceTable, ?absence.canRecord: RecordAbsenceForm }` |
| `AbsenceSummaryPanel` | 1 | `DashboardPanel{ RecordsTable{ (5) RecordsCell } }` |
| `AbsenceTable` | 1 | `RecordsTable{ (4) RecordsCell, RecordsCell{ ?canRemove: Button } }` |
| `AcceptOfferButton` | 1 | `Button, FormErrorNote` |
| `AcceptanceCriteriaSection` | 1 | `DashboardPanel{ (n) CriterionRow }, Modal{ SmallCapsField, FormErrorNote, SubmitButton }` |
| `AccountClosureCard` | 1 | `Badge` |
| `AccountClosuresSection` | 1 | `DashboardPanel{ (n) AccountClosureCard }` |
| `AccountEntriesTable` | 1 | `RecordsTable{ (3) RecordsCell, (3) StatementFigureCell, (5) RecordsCell, StatementFigureCell }` |
| `AccountMenuGroup` | 1 | `?!isFirst: NavGroupHeading` |
| `AccountSavePanel` | 1 | `Button` |
| `ActionPlaceFields` | 1 | `[ FormField ?hasProject: FormField ]` |
| `ActionPlan` | 1 | `StakeBadge, Button` |
| `ActivityList` | 1 | `?lines.length === 0: EmptyState` |
| `AddChecklistItemForm` | 1 | `SubmitButton, FormErrorNote` |
| `AddCustomerModal` | 1 | `Modal{ CustomerFields, FormErrorNote, Button }` |
| `AddGoalForm` | 1 | `(2) SmallCapsField, GoalHorizonField, FormErrorNote, SubmitButton` |
| `AddLeadForm` | 1 | `( ?leadKind === leadKinds.person: AddPersonForm \| ( BroughtInBySelect, SubmitButton ) )` |
| `AddLedgerAccountModal` | 1 | `Modal{ (3) FormField, FormErrorNote, Button }` |
| `AddPaperForm` | 1 | `(3) FormField, FormErrorNote, Button` |
| `AddParticipantForm` | 1 | `SubmitButton` |
| `AddPersonForm` | 1 | `SubmitButton` |
| `AddStaffPanel` | 1 | `DashboardPanel{ StaffLoginField, StaffDetailsFields, StaffContactFields, Button }` |
| `AddSupplierModal` | 1 | `Modal{ FormField, SupplierGroupField, FormField, FormErrorNote, Button }` |
| `AddTodoLine` | 1 | `[ Button FormErrorNote ]` |
| `AddWatchedThingForm` | 1 | `(3) FormField, FormErrorNote, SubmitButton` |
| `AdminActionsMenu` | 1 | `ActionsMenu{ (3) AdminMenuAction, ?!user.isAdmin: AdminMenuAction }, SetPasswordModal` |
| `AdminMenuAction` | 1 | `?tracker.isSaving: WorkingSpinner, FormErrorNote` |
| `AdminUserRow` | 1 | `AdminActionsMenu` |
| `AgeBandTotals` | 1 | — |
| `AgedDebtsTable` | 1 | `RecordsTable{ RecordsCell, (n) RecordsCell, (2) RecordsCell }` |
| `AgendaItemBriefing` | 1 | `?ownBrief !== null: OwnBriefSummary, ?briefing.canBrief: BoardBriefForm` |
| `AgendaItemEntry` | 1 | `[ Badge ?item.isAnyOtherBusiness: Badge ], ?item.canRevise: ReviseAgendaItem, ?papers.length > 0: (n) BoardPaperEntry, ?item.canAddPaper: AddPaperForm, AgendaItemBriefing, ItemRoomTalk, ?item.held !== null: HeldPieceCard, ?item.decision !== null: ItemDecision, ItemActions` |
| `AgendaItemFields` | 1 | `FormField, [ FormField ?canRemove: Button ]` |
| `AgentGreetingState` | 1 | `[ ?canPush: SubmitButton SubmitButton ]` |
| `AgentPushDecision` | 1 | `[ (2) SubmitButton ]` |
| `AgentPushList` | 1 | `?pushes.length === 0: EmptyState, ?push.outcome === null: AgentPushDecision` |
| `AgentSkillCadenceForm` | 1 | — |
| `AgentSkillRow` | 1 | `[ Badge CopyTextButton ], ?lastRun !== null: ?lastRun.needsAttention: Badge, AgentSkillCadenceForm` |
| `AgentSkillRunRow` | 1 | `?run.needsAttention: Badge` |
| `AgentSkillRunsPanel` | 1 | `DashboardPanel{ (n) AgentSkillRunRow }` |
| `AgentSkillsPanel` | 1 | `DashboardPanel{ (n) AgentSkillRow }` |
| `AllowancePanel` | 1 | `DashboardPanel{ [ (2) FormField Button ] }` |
| `AppMockup` | 1 | `AppMockupSidebar, AppMockupTiles, AppMockupCashChart, AppMockupDecisions, AppMockupOrders` |
| `AppMockupCashChart` | 1 | — |
| `AppMockupDecisions` | 1 | — |
| `AppMockupOrders` | 1 | — |
| `AppMockupSidebar` | 1 | — |
| `AppMockupTiles` | 1 | — |
| `AppointmentImportForm` | 1 | `?appointments.length > 0: [ FormField SubmitButton ]` |
| `ApproveGoalPlanForm` | 1 | — |
| `ArchitectInstructionsTable` | 1 | `RecordsTable{ (4) RecordsCell, RecordsCell{ InstructionVariationChips }, RecordsCell{ InstructionDocumentLink } }` |
| `ArchitectInstructionsView` | 1 | `PageTitle, DashboardPanel{ ArchitectInstructionsTable }` |
| `ArchiveChatRoomForm` | 1 | `FormErrorNote, Button` |
| `ArchiveHeader` | 1 | `SubmitButton` |
| `ArchiveHoldings` | 1 | — |
| `ArchiveSideBar` | 1 | `(n) ArchiveSideBarFolder` |
| `ArchiveSideBarFolder` | 1 | `NavGroupHeading` |
| `ArchivedAmendmentsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `ArchivedContactsTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `ArchivedFilesPager` | 1 | — |
| `ArchivedFilesTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `ArchivedFolderTrail` | 1 | — |
| `ArchivedFoldersTable` | 1 | `RecordsTable{ RecordsCell }` |
| `ArchivedProjectsTable` | 1 | `RecordsTable{ (5) RecordsCell, RecordsCell{ ValuationDueBadge } }` |
| `ArchivedRowFields` | 1 | — |
| `ArchivedRowsPager` | 1 | — |
| `ArchivedRowsSearch` | 1 | `[ (3) FormField ]` |
| `ArchivedRowsTable` | 1 | `RecordsTable{ RecordsCell, (n) RecordsCell }` |
| `ArchivedSqlFilesTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `ArchivedTablesTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `AskClaudeToFindJobAdverts` | 1 | `CopyTextButton` |
| `AskClaudeToResearch` | 1 | `?clientId === null: FormField, CopyTextButton` |
| `AskClaudeToResearchPerson` | 1 | `CopyTextButton` |
| `AskedForTable` | 1 | `RecordsTable{ (2) RecordsCell }` |
| `AssignMinutesForm` | 1 | `(2) FormField, FormErrorNote, SubmitButton` |
| `AssignProjectForm` | 1 | `FormField, (2) FormField, SubmitButton` |
| `AssignedElsewhereNote` | 1 | — |
| `AssignedToYouNote` | 1 | — |
| `AssigneeFilterChips` | 1 | `(n) CountedFilterChip` |
| `AssigneePills` | 1 | — |
| `AssistantActionChips` | 1 | — |
| `AssistantBubble` | 1 | `AssistantActionChips` |
| `AssistantPhoneMockup` | 1 | `(n) AssistantBubble` |
| `AttachmentPreviewModal` | 1 | `Modal` |
| `AttachmentRow` | 1 | `[ AttachmentThumbnail LineIcon ], ?canPreview: AttachmentPreviewModal, DangerConfirmModal` |
| `AttachmentThumbnail` | 1 | `?isImage: ImageThumbnail` |
| `AuditEventsTable` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ ?event.pathway !== '': Badge }, (2) RecordsCell }` |
| `AuditTrailFilters` | 1 | `[ (2) FormField ]` |
| `AuthenticatorSetUpForm` | 1 | `SecondStepCodeField, SubmitButton` |
| `AutocompleteProjectPanel` | 1 | `DashboardPanel{ (2) (n) AutocompleteRow }` |
| `AutocompleteRegisterFilter` | 1 | — |
| `AutocompleteRow` | 1 | — |
| `AutomaticSendingSwitch` | 1 | `SendingOptionRow{ ?isAdmin && isAutomatic: Button, ?isAdmin && !isAutomatic: Button }, DangerConfirmModal` |
| `AwaitingAccessNotice` | 1 | — |
| `AwaitingApprovalList` | 1 | `?canApprove: ApprovalDecisionForms` |
| `AwaitingApprovalPanel` | 1 | `DashboardPanel{ (2) AwaitingApprovalList }` |
| `BandsDisclosure` | 1 | `DisclosureMarker, BreakdownTable, ?nationalInsurance.length > 0: BreakdownTable` |
| `BankFeedPanel` | 1 | `Badge, FlashMessage, ?canManage: ( StarlingTokenForm, ?standing.isConnected: Button )` |
| `BankLineCostFields` | 1 | `[ FormField CostVatFields CostCodingFields ]` |
| `BankLineDeleteModal` | 1 | `Modal{ BooksPressButton }` |
| `BankLineInvoiceField` | 1 | `FormField` |
| `BankLineMatchCell` | 1 | `( ?line.isMatched: BooksPressButton \| Button ), Button, BankLineMatchModal, BankLineDeleteModal` |
| `BankLineMatchModal` | 1 | `Modal{ ( ?isMoneyIn: BankLineInvoiceField \| BankLineCostFields ), FormErrorNote, Button }` |
| `BankLinesTable` | 1 | `RecordsTable{ (3) RecordsCell, (3) StatementFigureCell, RecordsCell, RecordsCell{ BankLineMatchCell } }` |
| `BankRuleFields` | 1 | `(5) FormField, ?isCost: FormField` |
| `BankRuleModal` | 1 | `Modal{ BankRuleFields, FormErrorNote, Button }` |
| `BankRulesPanel` | 1 | `DashboardPanel{ Button, BooksPressButton }, BankRuleModal` |
| `BankStatementModal` | 1 | `Modal{ (2) FormField, FormErrorNote, Button }` |
| `BatchResearchPrompt` | 1 | `?batchCount > 0: CopyTextButton` |
| `BatonStationNode` | 1 | — |
| `BatonTrack` | 1 | `(n) BatonStationNode` |
| `BeforeFirstUseNote` | 1 | — |
| `BidPackageApproachesTable` | 1 | `RecordsTable, (2) RecordsCell, RecordsCell{ Badge }, (2) RecordsCell` |
| `BidPackageLineGroups` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ ?line.costCode === '': Badge }, RecordsCell }` |
| `BidPackageListTable` | 1 | `RecordsTable, (2) RecordsCell, RecordsCell{ Badge }, (2) RecordsCell` |
| `BidPackageSummary` | 1 | — |
| `BidPackageTenderTable` | 1 | `RecordsTable, RecordsCell{ TenderFirm }, (2) RecordsCell, (2) RecordsCell{ Badge }` |
| `BiggerPictureSection` | 1 | `SectionHeading, [ WhatIfCard LivingCostsCard ]` |
| `BillCisPanel` | 1 | `DashboardPanel{ ?canTake: TakeCisForm }` |
| `BillDetailsCell` | 1 | `Button, BillDetailsModal` |
| `BillDetailsModal` | 1 | `Modal{ BillFields, FormErrorNote, Button }` |
| `BilledAzureCostSection` | 1 | `DashboardPanel{ [ ?hasReading && azureCost.isHalfO…: Badge Badge ] }` |
| `BilledInvoicePanel` | 1 | `DashboardPanel{ Badge, Button, ?canPay: Button, BilledLinesTable }` |
| `BilledInvoicesTable` | 1 | `DashboardPanel{ RecordsTable{ (4) RecordsCell, RecordsCell{ Badge }, RecordsCell } }` |
| `BillingRunModal` | 1 | `Modal{ BooksPressButton }` |
| `BillingScheduleForm` | 1 | `BillingScheduleSettingsFields, BillingScheduleLineRows, FormErrorNote, SubmitButton` |
| `BillingScheduleLineRow` | 1 | `(5) FormField, ?isVatRegistered: FormField, Button` |
| `BillingScheduleLinesTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `BillingScheduleMenu` | 1 | `ActionsMenu` |
| `BillingSchedulePresses` | 1 | `( ?schedule.isPaused: BooksPressButton \| BooksPressButton ), [ Button FormErrorNote ]` |
| `BillingScheduleSection` | 1 | `DashboardPanel{ BillingScheduleMenu, BillingScheduleLinesTable }` |
| `BillingSchedulesTable` | 1 | `RecordsTable{ (7) RecordsCell, RecordsCell{ BillingSchedulePresses } }` |
| `BillsAwaitingApprovalPanel` | 1 | `DashboardPanel{ ?canApprove: ApprovalDecisionForms }` |
| `BillsMissingFromStatementTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `BlueprintHeader` | 1 | `ProjectPageHeader{ SubmitButton, HeaderFacts }` |
| `BoardActionEntry` | 1 | `Badge` |
| `BoardActionForm` | 1 | `FormField, [ (2) FormField ], ActionPlaceFields, Button` |
| `BoardBriefForm` | 1 | `(n) FormField, Button` |
| `BoardContributionEntry` | 1 | — |
| `BoardMeetingsTable` | 1 | `RecordsTable{ MeetingStageBadge }` |
| `BoardPaperEntry` | 1 | — |
| `BooksClosingForm` | 1 | `Button` |
| `BooksCustomersTable` | 1 | `RecordsTable{ (5) RecordsCell, RecordsCell{ CustomerChangeCell } }` |
| `BooksSettingsForm` | 1 | `[ BooksSettingsTextFields (3) FormField ], FormErrorNote, Button` |
| `BooksSettingsTextFields` | 1 | `(8) FormField` |
| `BoqLinesTable` | 1 | `RecordsTable{ (18) RecordsCell }` |
| `BrainCheckKeepForm` | 1 | `FormErrorNote, SubmitButton` |
| `BrainCheckTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ BrainCheckKeepForm } }` |
| `BrandAwaitingTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `BrandCampaignTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `BrandChannelTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `BrandFileAddForm` | 1 | `DashboardPanel{ FormField{ (n) BrandSlotChoices }, (3) FormField, FormErrorNote, Button }` |
| `BrandFileTable` | 1 | `RecordsTable{ (5) RecordsCell, ( ?own !== null: RecordsCell \| ?fallback !== null && fallbackNa…: RecordsCell \| RecordsCell ) }` |
| `BrandKitList` | 1 | `BrandDecisionNote` |
| `BrandLibraryForm` | 1 | `(3) FormField, ?isPermissionGiven: FormField, FormErrorNote, Button` |
| `BrandLibraryTable` | 1 | `RecordsTable{ RecordsCell{ LibraryPreview }, (2) RecordsCell, RecordsCell{ Badge }, RecordsCell }` |
| `BrandSlotChoices` | 1 | — |
| `BrandSwatches` | 1 | `BrandDecisionNote` |
| `BreachCountdown` | 1 | `DashboardPanel{ Badge }` |
| `BreachDecisionPanel` | 1 | `DashboardPanel{ [ (3) FormField Button ] }` |
| `BreachForm` | 1 | `DashboardPanel{ (3) FormField, Button }` |
| `BreachLogTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ Badge } }` |
| `BreachRecordPanel` | 1 | `DashboardPanel{ FormField, Button }` |
| `BreakdownCard` | 1 | `?period === resultPeriods.quarte…: QuarterlyViewNote, BreakdownTable, BandsDisclosure, EstimateExclusions` |
| `BriefApprovalsPanel` | 1 | `DashboardPanel{ RecordsTable{ (2) RecordsCell } }` |
| `BriefDeadlinesPanels` | 1 | `DueSoonPanel, ExpiringSoonPanel` |
| `BriefEmailChoice` | 1 | `Button` |
| `BriefMoneyPanel` | 1 | `DashboardPanel{ [ (3) StatTile ], BriefMoneyTable }` |
| `BriefMoneyTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `BriefPeopleOffPanel` | 1 | `DashboardPanel{ RecordsTable{ RecordsCell } }` |
| `BriefUnreadPanel` | 1 | `DashboardPanel{ RecordsTable{ (2) RecordsCell } }` |
| `BrochuresPanel` | 1 | `DashboardPanel{ EmptyState }` |
| `BudgetLinePresses` | 1 | `[ Button ?line.isApproved: Button BooksPressButton ]` |
| `BugCausesPanel` | 1 | `DashboardPanel{ TabStrip, (n) StatTile }` |
| `BuildModelRow` | 1 | `[ (2) PointsSelect SubmitButton ], FormErrorNote` |
| `BuildModelsPanel` | 1 | `ReviewModelForm, (n) BuildModelRow, BuildModelRow` |
| `BuildingControlCasePanel` | 1 | `DashboardPanel{ Badge, ArchivedLabelledList }` |
| `BuildingControlView` | 1 | `PageTitle, ( ?activeCase === null: DashboardPanel \| ( BuildingControlCasePanel, CaseDocuments, DashboardPanel{ InspectionsTable } ) )` |
| `BuiltForSection` | 1 | `(n) ClientBusinessCard` |
| `BuiltProductCard` | 1 | — |
| `BusinessBrainFileRow` | 1 | — |
| `BusinessBrainFilesPanel` | 1 | `DashboardPanel{ (n) BusinessBrainFileRow }` |
| `BusinessBrainFilesTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ ( ?file.isNamedByPage: Badge \| Badge ) }, (2) RecordsCell }` |
| `BusinessBrainHistoryPanel` | 1 | `DashboardPanel` |
| `BusinessBrainKeepingPanel` | 1 | `DashboardPanel{ ( PageCheckForm, PageRetireForm ) }` |
| `BusinessBrainLinksPanel` | 1 | `DashboardPanel` |
| `BusinessBrainQuestionRecordLinks` | 1 | — |
| `BusinessProfileForm` | 1 | `DashboardPanel{ (8) FormField, Button, FormErrorNote }` |
| `BusinessProfilePublishing` | 1 | `[ Button FormErrorNote ]` |
| `BusinessSearchForm` | 1 | `[ (2) FormField Button ]` |
| `BusinessesFoundTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `BuyMinutesForm` | 1 | `FormField, FormErrorNote, SubmitButton` |
| `CalculatorHero` | 1 | `HeroIllustration` |
| `CalculatorSubNavigation` | 1 | — |
| `CalendarDayCell` | 1 | `(n) CalendarEntryLink` |
| `CalendarGrid` | 1 | `(n) CalendarDayCell` |
| `CalendarNavigation` | 1 | `[ Button{ LineIcon } Button Button{ LineIcon } ]` |
| `CallDetailsList` | 1 | — |
| `CallFailureOverview` | 1 | `(n) StatTile` |
| `CallMeetingPanel` | 1 | `DashboardPanel{ [ (2) FormField ], FormField, (n) AgendaItemFields, [ (2) Button ] }` |
| `CallOutStepForms` | 1 | `?isOpen: ( ?isTheirs: Button \| Button ), Button` |
| `CallsAtAGlance` | 1 | `(n) StatTile` |
| `CampaignAudienceTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `CampaignFigureTiles` | 1 | `[ (6) StatTile ]` |
| `CardContext` | 1 | `?hasBox: AddAnythingBox` |
| `CardDiscussion` | 1 | `(n) DiscussionEntry, ?canPost: ( FormField, Button, FormErrorNote )` |
| `CardEmail` | 1 | `?approach === null: AddAnythingBox, [ ?isWaitingToGo(approach.state): PictureModal TestLabelModal SendTestModal ChangeAddressModal ], EmailFindingKey, ?picture !== null && index === l…: EmailPicture, ?rewritableClose !== null: RewriteCloseModal` |
| `CardFinancials` | 1 | `SummaryPoints` |
| `CardFinding` | 1 | `Button, FindingModal` |
| `CardFindings` | 1 | `CardFinding, EmptyState, WarmestRouteSection` |
| `CardFit` | 1 | `Badge` |
| `CardHistory` | 1 | — |
| `CardLinks` | 1 | `Button, [ FormField Button ]` |
| `CardPeople` | 1 | — |
| `CardPeopleAndNotes` | 1 | `[ ( CardPeople, CardLinks ) CardContext ], ?hasHistory: [ CardHistory ?awaitingReply !== null: ReplyForm ]` |
| `CardSummary` | 1 | `( ?hasSummary: SummaryPoints \| ?isResearched: CopyTextButton )` |
| `CardTitle` | 1 | `?status !== null: Badge` |
| `CaseDocuments` | 1 | `DashboardPanel{ BuildingControlFileRows }` |
| `CaseStudyBusinessSection` | 1 | `CaseStudyOutcomes` |
| `CaseStudyIntroSection` | 1 | — |
| `CaseStudyMethodSection` | 1 | — |
| `CaseStudyOutcomes` | 1 | — |
| `CashflowForecastTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `CashflowItemChangeCell` | 1 | `Button, CashflowItemModal` |
| `CashflowItemCostCentreForm` | 1 | `[ Button FormErrorNote ]` |
| `CashflowItemFields` | 1 | `[ (7) FormField ]` |
| `CashflowItemPlacingForm` | 1 | `[ Button FormErrorNote ]` |
| `CashflowItemsTable` | 1 | `RecordsTable{ (6) RecordsCell, RecordsCell{ CashflowItemPlacingForm }, RecordsCell{ CashflowItemCostCentreForm }, RecordsCell{ CashflowItemChangeCell } }` |
| `CashflowNotes` | 1 | — |
| `CashflowSnapshotsTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `CashflowStatementPanel` | 1 | `(5) CashflowLine, CashflowLine{ UnpaidBillsDetails }, CompletionLines` |
| `ChangeAddressModal` | 1 | `Button, Modal{ FormField, FormErrorNote, [ Button SubmitButton ] }` |
| `ChangeCustomerModal` | 1 | `Modal{ CustomerFields, FormErrorNote, Button, ( ?customer.isArchived: BooksPressButton \| BooksPressButton ) }` |
| `ChaseHoldForm` | 1 | `?hold === null: [ Button FormErrorNote ], Button, FormErrorNote` |
| `ChaseStandingsTable` | 1 | `RecordsTable{ (5) RecordsCell, RecordsCell{ ChaseHoldForm } }` |
| `ChaserCard` | 1 | `[ (2) Button ], FormErrorNote` |
| `ChasesDueTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `ChatAttachControl` | 1 | `[ (2) Button ], ChatChosenFiles{ FormErrorNote }` |
| `ChatCatchUpPanel` | 1 | `?summary !== null: DashboardPanel{ ProseText }` |
| `ChatChosenFiles` | 1 | `Button` |
| `ChatComposer` | 1 | `FormField, ChatAttachControl, FormErrorNote, Button` |
| `ChatDecisionCells` | 1 | `(4) RecordsCell, RecordsCell{ Badge }, RecordsCell` |
| `ChatDecisionCloseForm` | 1 | `FormField, FormErrorNote, Button` |
| `ChatDecisionRaiseForm` | 1 | `?hasWords: ProseText, (2) FormField, FormErrorNote, Button` |
| `ChatDecisionRow` | 1 | `Badge, ?decision.outcome !== null: ProseText, ?isOpen: Button` |
| `ChatDecisionsPanel` | 1 | `DashboardPanel{ (n) ChatDecisionRow }, Modal{ ?closing !== null: ChatDecisionCloseForm }` |
| `ChatDecisionsTable` | 1 | `?hasDecisions: DashboardPanel{ RecordsTable }, ChatDecisionCells, EmptyState` |
| `ChatMessageChoice` | 1 | `Button` |
| `ChatMessageDecisions` | 1 | `?onRaise !== null: Button` |
| `ChatMessageFiles` | 1 | — |
| `ChatMessageItem` | 1 | — |
| `ChatMessageList` | 1 | `(n) ( ?entry.kind === chatFlowKinds.me…: ChatMessageRow \| ChatMoveMarker )` |
| `ChatMessageRow` | 1 | `[ ?selection.isMoving: ChatMessageChoice ( ?hasWords: ProseText, ChatMessageFiles, ChatMessageDecisions ) ]` |
| `ChatMoveControl` | 1 | `[ (2) Button Button ], Modal{ ChatMoveForm }` |
| `ChatMoveForm` | 1 | `FormField, FormErrorNote, Button` |
| `ChatMoveMarker` | 1 | — |
| `ChatRoomCells` | 1 | `(2) RecordsCell, RecordsCell{ ChatUnreadBadge }, RecordsCell{ Button }` |
| `ChatRoomForm` | 1 | `(2) FormField, ?!isGeneral: FormField, FormErrorNote, Button` |
| `ChatRoomList` | 1 | `ChatUnreadBadge, EmptyState` |
| `ChatRoomPanel` | 1 | `DashboardPanel{ ?hasMessages: ChatMoveControl, ChatMessageList, ?!room.isArchived: ChatComposer }, Modal{ ?raisingFrom !== null: ChatDecisionRaiseForm }` |
| `ChatRoomsPanel` | 1 | `Button, DashboardPanel{ RecordsTable{ ChatRoomCells } }, Modal{ ChatRoomForm }, Modal{ ?editedRoom !== null: ( ChatRoomForm, ?!editedRoom.isGeneral: ArchiveChatRoomForm ) }` |
| `ChatWhiteboardCanvas` | 1 | — |
| `ChatWhiteboardEditor` | 1 | `DashboardPanel{ FormField, ?!isArchived: ChatWhiteboardToolbar, ChatWhiteboardCanvas, ?board.textAt !== null: ChatWhiteboardTextField, FormErrorNote, ?!isArchived: [ (2) Button ] }` |
| `ChatWhiteboardForm` | 1 | `FormField, FormErrorNote, Button` |
| `ChatWhiteboardPalette` | 1 | `[ (n) Button ?isWriting: (n) Button ], (n) Button` |
| `ChatWhiteboardTextField` | 1 | `[ FormField (2) Button ]` |
| `ChatWhiteboardToolbar` | 1 | `[ (n) Button Button ], ChatWhiteboardPalette` |
| `ChatWhiteboardsControl` | 1 | `Button, Modal{ ChatWhiteboardsTable, ?!room.isArchived: ChatWhiteboardForm }` |
| `ChatWhiteboardsTable` | 1 | `?hasWhiteboards: RecordsTable, (3) RecordsCell, EmptyState` |
| `ChatbotAnswerReported` | 1 | — |
| `ChatbotQuestionDeleteButton` | 1 | `Button, DangerConfirmModal` |
| `ChatbotQuestionEntry` | 1 | `?question.readings as reading, r…: ChatbotReadingLine, ChatbotAnswerReported, ChatbotQuestionDeleteButton` |
| `ChatbotQuestionsFilterForm` | 1 | `(3) FormField, [ (3) Button ]` |
| `ChatbotReadingLine` | 1 | — |
| `ChatbotRecordDeletionsList` | 1 | — |
| `ChatbotRecordKeepingForm` | 1 | `FormField, FormErrorNote, Button` |
| `ChecklistBasisLine` | 1 | — |
| `ChecklistCallToAction` | 1 | `Button` |
| `ChecklistItemCard` | 1 | `StakeBadge, ItemStatusButtons` |
| `ChecklistItemRow` | 1 | `[ ( ?tracker.isSaving: WorkingSpinner \| ?item.isDone: LineIcon ) LineIcon ?tracker.errorMessage !== null: FormErrorNote ]` |
| `ChecklistPanel` | 1 | `LineIcon, ?items.length > 0: (n) ChecklistItemRow, AddChecklistItemForm, RenameChecklistModal, DangerConfirmModal` |
| `ChecklistQuestionStep` | 1 | `Button` |
| `ChecklistSection` | 1 | `DashboardPanel{ (n) ChecklistPanel }, Modal{ SmallCapsField, FormErrorNote, SubmitButton }` |
| `ChecklistSummary` | 1 | `PageTitle, [ (2) SummaryStat ?deadline !== undefined: SummaryStat ], ChecklistBasisLine, [ (2) Button ]` |
| `ChecklistView` | 1 | `ChecklistSummary, (2) (n) ChecklistItemCard, ?sorted.length > 0: (n) ChecklistItemCard, SourceLine, ActionPlan` |
| `CisContractorForm` | 1 | `[ (3) FormField FormErrorNote Button ]` |
| `CisHmrcPanel` | 1 | `DashboardPanel{ ?isWaitingForHmrc: BooksPressButton, ?canSendToHmrc: SendCisReturnForm }` |
| `CisPaymentsTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `CisReturnLinesTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `CisReturnMonthsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `CisStatementMonthsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `CisSubcontractorForm` | 1 | `[ (4) FormField FormErrorNote Button ]` |
| `CisVerificationPanel` | 1 | `DashboardPanel{ ?isWaitingForHmrc: BooksPressButton, ?canVerifyWithHmrc: VerifySubcontractorForm }` |
| `ClaimStatementView` | 1 | `Badge, (n) StatementSectionPanel, DashboardPanel{ ValuationSummaryList }` |
| `Class2Card` | 1 | `WidgetIcon` |
| `ClientBroughtInByForm` | 1 | `FormField{ BroughtInBySelect }, FieldSaveState` |
| `ClientBusinessCard` | 1 | — |
| `ClientContinuityCopySection` | 1 | `[ (3) FormField ], SubmitButton` |
| `ClientDeletion` | 1 | `DangerConfirmModal` |
| `ClientDocumentRow` | 1 | — |
| `ClientEventLedger` | 1 | `EmptyState` |
| `ClientExportPrompt` | 1 | `DashboardPanel{ CopyTextButton }` |
| `ClientExportSendForm` | 1 | `FormField, Button, FormErrorNote` |
| `ClientExportsSentTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `ClientGroupSection` | 1 | `?children.length > 0: StagePill, ?children.length === 0 && parent…: GroupUnderForm` |
| `ClientHeader` | 1 | `LineIcon, PageTitle, ClientPremises, ClientBroughtInByForm` |
| `ClientObservations` | 1 | `?observations.length > 0: (n) ObservationRow` |
| `ClientPeopleActions` | 1 | `?canImportOfficers: SubmitButton` |
| `ClientPeopleSection` | 1 | `ClientPeopleActions, (n) PersonCard, Modal{ NewContactForm }, Modal{ ClientSetUpForm }, Modal{ ?personBeingEdited !== null: PersonFieldsForm }, Modal{ ?personToApproach !== null: AskClaudeToDraftApproach }` |
| `ClientPremises` | 1 | `?listedPage !== '': ListedWebsite` |
| `ClientProjectList` | 1 | — |
| `ClientProjectsSection` | 1 | `ClientProjectList, Modal{ AssignProjectForm }` |
| `ClientQuotePanel` | 1 | `DashboardPanel{ ?isOpenToThisSigner: QuietActionButton }` |
| `ClientRow` | 1 | `[ ?isWebsitePitch(client.stage, we…: Badge StagePill ClientRowActions ]` |
| `ClientRowActions` | 1 | `ActionsMenu, ClientStageModal, DangerConfirmModal` |
| `ClientSavingsPanels` | 1 | `DashboardPanel{ OfficeTasksTable }, DashboardPanel{ GivesBackList }` |
| `ClientSetUpForm` | 1 | `(2) FormField, SubmitButton` |
| `ClientStageModal` | 1 | `Modal{ (n) StagePill, FormErrorNote, SubmitButton }` |
| `ClientSupportSection` | 1 | `SupportTaskTable` |
| `ClientTable` | 1 | `(n) ClientRow` |
| `ClosingStrip` | 1 | `LineIcon` |
| `ClosureForm` | 1 | `LineChoiceField, (3) FormField, SubmitButton` |
| `ClosureList` | 1 | `SubmitButton` |
| `CompaniesFilters` | 1 | `[ (2) FormField ]` |
| `CompaniesHouseLookResults` | 1 | `( ?companies.length === 0: EmptyState \| ProspectResultTable ), ( ?officers.length === 0: EmptyState \| OfficerResultList )` |
| `CompaniesPanel` | 1 | `TabStrip, CompaniesFilters, DashboardPanel{ TabStrip, FirmsTable }` |
| `CompanyChoiceRow` | 1 | — |
| `CompanyDeadlinesPanel` | 1 | `DashboardPanel{ Button, CompanyDeadlinesTable }` |
| `CompanyJobAdverts` | 1 | `FindJobAdvertsButton, (n) JobAdvertRow` |
| `CompanyMailReceivedTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `CompanyNarrativeFields` | 1 | `(2) FormField` |
| `CompanyPayFields` | 1 | `[ ( FormField, ?choices.directorSalaryError: StatusIcon, ?isUnpayable: StatusIcon ) ( FormField, ?choices.runningCostsError: StatusIcon ) ]` |
| `CompanyPlaceFields` | 1 | `(2) FormField` |
| `CompanyProfileForm` | 1 | `FormErrorNote, FormField, [ FormField CompanyPlaceFields FormField CompanyScaleFields ], CompanyNarrativeFields, SubmitButton` |
| `CompanyScaleFields` | 1 | `(2) FormField` |
| `CompanySearchForm` | 1 | `FormField, Button` |
| `CompanyWorkingDisclosure` | 1 | `DisclosureMarker, BreakdownTable` |
| `ComparisonCard` | 1 | `?comparison.tradingRoutes: SavedTradingRoutes` |
| `ComparisonsSection` | 1 | `SectionHeading, (n) ComparisonCard` |
| `CompletionBar` | 1 | — |
| `CompletionLines` | 1 | `(4) CashflowLine` |
| `ComplianceCompanyCell` | 1 | — |
| `ComplianceRegisterTable` | 1 | `RecordsTable{ RecordsCell{ ComplianceCompanyCell }, (4) RecordsCell, RecordsCell{ Badge } }` |
| `ConcludedCashflowNotice` | 1 | — |
| `ConnectAddressStep` | 1 | `ConnectSection{ CopyTextButton }` |
| `ConnectNoClaudeYet` | 1 | — |
| `ConnectPlanStep` | 1 | `ConnectSection` |
| `ConnectPromptStep` | 1 | `ConnectSection{ CopyTextButton }` |
| `ContentFilmMakingPanel` | 1 | `DashboardPanel` |
| `ContentPieceText` | 1 | — |
| `ContentPlanApprovalChannels` | 1 | — |
| `ContentPlanApprovalPicture` | 1 | `(n) LibraryPreview` |
| `ContentPlanApprovalTable` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ ContentPlanApprovalChannels }, RecordsCell{ ContentPlanApprovalPicture } }` |
| `ContentPlanApproveForm` | 1 | `FormErrorNote, Button` |
| `ContentPlanChannelLinks` | 1 | — |
| `ContentPlanChannelMoves` | 1 | `(n) ?channel.canMove: Button` |
| `ContentPlanChannelStages` | 1 | `(n) ( ContentStageBadge, ?channel.isExtra: Badge )` |
| `ContentPlanCounts` | 1 | `[ (5) StatTile ]` |
| `ContentPlanKindTable` | 1 | `RecordsTable{ (2) RecordsCell }` |
| `ContentPlanMoveModal` | 1 | `Modal{ ?entry !== null: ( (2) FormField, FormErrorNote, [ (2) Button ] ) }` |
| `ContentPlanPictureCell` | 1 | `Badge` |
| `ContentPlanRhythmTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `ContentPlanWeekTable` | 1 | `RecordsTable{ RecordsCell, ?row.post === null: RecordsCell, (2) RecordsCell, ( ?row.dueFor === null: RecordsCell \| RecordsCell{ Badge } ), (4) RecordsCell, ( RecordsCell, RecordsCell{ ContentPlanChannelLinks }, (3) RecordsCell, RecordsCell{ ContentPlanPictureCell }, RecordsCell{ ContentPlanChannelStages }, RecordsCell{ ContentPlanChannelMoves } ) }` |
| `ContentPlanWeekTallies` | 1 | `(n) ( Badge, ?tally.extra !== noneExtra: Badge )` |
| `ContentPostChannelTable` | 1 | `RecordsTable{ ?row.isThisPiece: RecordsCell, Badge, RecordsCell, RecordsCell{ ContentStageBadge }, RecordsCell }` |
| `ContentPostPictures` | 1 | `?badge !== null: Badge, (n) [ LibraryPreview Badge ]` |
| `ContentReviewForm` | 1 | `FormField, FormErrorNote, [ (2) Button ]` |
| `ContentReviewList` | 1 | — |
| `ContentReviewPanel` | 1 | `DashboardPanel{ ?isAwaitingApproval: ContentReviewForm }` |
| `ContentStoryboardTable` | 1 | `RecordsTable{ (8) RecordsCell }` |
| `ContractPackForm` | 1 | `(2) PackChoiceList, (n) FormField, FormErrorNote, Button` |
| `ContractPackSummary` | 1 | `PackCommentList` |
| `ContractPositionAddForm` | 1 | `DashboardPanel{ PositionWordsFields, FormErrorNote, SubmitButton }` |
| `ContractPositionItem` | 1 | `PositionWordsFields, FormErrorNote, SubmitButton, FormErrorNote, SubmitButton` |
| `ContractPositionList` | 1 | `DashboardPanel{ ( ?hasPositions: (n) ContractPositionItem \| ( FormErrorNote, SubmitButton ) ) }` |
| `ContractorsReportFacts` | 1 | — |
| `ContractorsReportsTable` | 1 | `RecordsTable{ (7) RecordsCell }` |
| `ConversationBaton` | 1 | `?stations.length > 0: BatonTrack` |
| `ConversationComposer` | 1 | `FormErrorNote, [ HandOffPicker SubmitButton ]` |
| `ConversationView` | 1 | `PageTitle, DashboardPanel{ (n) ChatMessageItem }` |
| `ConversationsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `CostAllocationsTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `CostCentreCell` | 1 | `[ [ Button FormErrorNote ] ?costCentre.isArchived: BooksPressButton BooksPressButton ]` |
| `CostCentreFilter` | 1 | `[ FormField Button ]` |
| `CostCentresPanel` | 1 | `DashboardPanel{ [ Button FormErrorNote ], RecordsTable{ (2) RecordsCell, RecordsCell{ CostCentreCell } } }` |
| `CostCodeTable` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ ( ?code.isActive: Badge \| Badge ) } }` |
| `CostPaidForm` | 1 | `[ Button FormErrorNote ]` |
| `CostProjectionTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `CostsTable` | 1 | `RecordsTable{ (5) RecordsCell, RecordsCell{ ?cost.paidOn === null: CostPaidForm } }` |
| `CostsToMapTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `CoverAskForm` | 1 | `Button` |
| `CoverageAreaCell` | 1 | `ChevronIcon` |
| `CoverageTable` | 1 | `RecordsTable{ RecordsCell{ CoverageAreaCell }, (4) RecordsCell, RecordsCell{ ?row.ask !== null: CoverAskForm } }` |
| `CreatePatchForm` | 1 | `(2) FormField, SubmitButton, ?suggestion !== null: SuggestedDistricts, SuggestDistrictsForm` |
| `CredentialList` | 1 | `CaptureSourceLink` |
| `CriterionRow` | 1 | `[ ( ?tracker.isSaving: WorkingSpinner \| ?criterion.isMet: LineIcon ) LineIcon ?tracker.errorMessage !== null: FormErrorNote ]` |
| `CriticalRfiList` | 1 | `ClaimList{ (n) ClaimCard, Badge, RequestStatusPill }` |
| `CustomerChangeCell` | 1 | `Button, ChangeCustomerModal` |
| `DangerConfirmForm` | 1 | `FormErrorNote, SubmitButton` |
| `DdbTranscriptsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `DeadlinesEmailCard` | 1 | `WidgetIcon, ?isSent: DeadlinesEmailSent, ?!isSent: ( FormField, FormErrorNote, SubmitButton )` |
| `DeadlinesEmailSent` | 1 | — |
| `DecisionAnswerEntry` | 1 | `DirectorAnswerEntry` |
| `DecisionAnswerForm` | 1 | `FormField, [ (3) Button ]` |
| `DecisionRuleForm` | 1 | `(3) FormField, FormErrorNote, Button` |
| `DeclineForm` | 1 | `FormField, FormErrorNote, SubmitButton` |
| `DefectView` | 1 | `PageTitle, Badge, DashboardPanel{ ArchivedLabelledList }` |
| `DefectsTable` | 1 | `RecordsTable{ (6) RecordsCell, RecordsCell{ Badge } }` |
| `DefectsView` | 1 | `PageTitle, DashboardPanel{ DefectsTable }` |
| `DeleteCostPanel` | 1 | `DashboardPanel{ Button }, DangerConfirmModal` |
| `DeleteLeadDataButton` | 1 | `DangerConfirmModal` |
| `DeleteTaskModal` | 1 | `( ?isTaskDone(task.status): Modal \| DangerConfirmModal{ SmallCapsField } )` |
| `DeletedTaskEntry` | 1 | `PutBackTaskModal` |
| `DeletionCertificate` | 1 | — |
| `DemoActivityRow` | 1 | — |
| `DemoActivitySection` | 1 | `(n) DemoActivityRow, SubmitButton` |
| `DemoBrainSection` | 1 | — |
| `DemoConnectSection` | 1 | `CopyTextButton` |
| `DemoKindChoiceCard` | 1 | `SubmitButton` |
| `DemoLinkedSystemRow` | 1 | — |
| `DemoLinkedSystemsSection` | 1 | `(n) DemoLinkedSystemRow` |
| `DemoMoneySection` | 1 | — |
| `DemoOwnSystemSection` | 1 | — |
| `DemoQuestionsSection` | 1 | — |
| `DemoStartSection` | 1 | `(n) DemoKindChoiceCard, FormOutcomeNote` |
| `DeployHistoryEntry` | 1 | — |
| `DeployHistoryFilterBar` | 1 | `(2) InlineField` |
| `DeployNowButton` | 1 | `[ ButtonState FormErrorNote ]` |
| `DesignRequestAnswerForm` | 1 | `FormField` |
| `DesignRequestRow` | 1 | `?canAnswer && isRequest: DesignRequestAnswerForm` |
| `DesignRequestsPanel` | 1 | `DashboardPanel{ (n) RequestedGoalSection }` |
| `DirectoryView` | 1 | `PageTitle, TabStrip, ?companies !== null: CompaniesPanel, DashboardPanel{ PartiesTable }, ArchiveNotArrived` |
| `DiscoveryCallForm` | 1 | `[ (6) FormField ], FormField, FormErrorNote, SubmitButton` |
| `DiscoveryCallThankYou` | 1 | — |
| `DiscussionEntry` | 1 | — |
| `DisplayNameForm` | 1 | `SmallCapsField, FormErrorNote, SubmitButton` |
| `DocumentDetailsChange` | 1 | `Modal{ (2) FormField, DocumentStandingFields, FormErrorNote, SubmitButton }` |
| `DocumentFileView` | 1 | `PageTitle` |
| `DocumentHoldingList` | 1 | `( ?holding.documents as document (…: ReachableDocumentRow \| EmptyState )` |
| `DocumentInputList` | 1 | — |
| `DocumentNewVersion` | 1 | `Modal{ FormField, FormErrorNote, Button }` |
| `DocumentPagerLinks` | 1 | — |
| `DocumentReaderBar` | 1 | `LineIcon` |
| `DocumentRemoval` | 1 | `DangerConfirmModal` |
| `DocumentReviewItem` | 1 | `(n) ReviewedClauseItem` |
| `DocumentReviewList` | 1 | `(n) DocumentReviewItem` |
| `DocumentSectionList` | 1 | `(n) DocumentRow` |
| `DocumentShelfEmpty` | 1 | — |
| `DocumentSigningList` | 1 | `(n) SigningRequestItem` |
| `DocumentVersionList` | 1 | — |
| `DocumentView` | 1 | `DocumentPagerLinks, PageTitle, DashboardPanel{ ArchivedLabelledList }, RevisionHistory, ExtractedData` |
| `DocumentsTable` | 1 | `DocumentRow, RecordsTable{ (3) RecordsCell, RecordsCell{ Badge }, (2) RecordsCell{ DocumentBadges }, RecordsCell }` |
| `DocumentsView` | 1 | `( PageTitle, ?page.ambiguousCount > 0: Badge ), DashboardPanel{ (n) RegisterSection }` |
| `DomainCloudChosenThing` | 1 | `Button` |
| `DomainCloudKey` | 1 | — |
| `DomainEventFacts` | 1 | — |
| `DomainGroupMembersTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `DomainQuestionsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `DomainRulePlaces` | 1 | — |
| `DomainThingExamplesTable` | 1 | `RecordsTable{ RecordsCell }` |
| `DomainThingFacts` | 1 | — |
| `DomainThingFieldsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `DomainThingLifecycleTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `DomainThingPanels` | 1 | `DashboardPanel{ DomainThingFacts, ?isEvent: DomainEventFacts }, ( ?isGroup: DashboardPanel{ DomainGroupMembersTable } \| ?hasLifecycle: DashboardPanel{ DomainThingLifecycleTable } ), DashboardPanel{ DomainThingExamplesTable }, DashboardPanel{ DomainThingFieldsTable }, DashboardPanel{ DomainRulesTable }, DashboardPanel{ DomainThingStationsTable }, DashboardPanel{ DomainThingSourcesTable }` |
| `DomainThingSourcesTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `DomainThingStationsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `DomainThingsPane` | 1 | `DashboardPanel{ DomainThingsTable }, ?openedThing !== undefined && th…: DomainThingPanels` |
| `DomainThingsTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `DomainWordNames` | 1 | — |
| `DomainWordsTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ DomainWordNames }, (3) RecordsCell }` |
| `DoneTaskFilter` | 1 | — |
| `EarningTypeIcon` | 1 | — |
| `EarningTypeTiles` | 1 | `EarningTypeIcon` |
| `EarningsForm` | 1 | `EarningTypeTiles, ?form.isEmployed: BigAmountField, ?form.isSelfEmployed: SelfEmploymentFields, TaxRegionField, MoreAccurateOptions` |
| `EditGoalForm` | 1 | `(2) SmallCapsField, [ SmallCapsField GoalHorizonField PriorityField ], FormErrorNote, SubmitButton` |
| `EditStaffPanel` | 1 | `DashboardPanel{ ?hasNoLogin: StaffLoginField, StaffDetailsFields, StaffContactFields, Button }` |
| `EmailAttachmentsList` | 1 | — |
| `EmailFindingKey` | 1 | — |
| `EmailPasswordForm` | 1 | `(2) SmallCapsField, FormErrorNote, SubmitButton` |
| `EmailPicture` | 1 | — |
| `EmergencyContactCard` | 1 | — |
| `EmergencyContactList` | 1 | `?contacts.length === 0: EmptyState, ?contacts.length > 0: (n) EmergencyContactCard` |
| `EmptyTakeHome` | 1 | — |
| `ErrorKeyPanel` | 1 | `DashboardPanel{ ?isOwner: ( FormErrorNote, Button ) }` |
| `EstimateExclusions` | 1 | `DisclosureMarker` |
| `EstimateHouseModel` | 1 | — |
| `EstimateSectionTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `EstimateView` | 1 | `[ PageTitle Badge ], [ ( DashboardPanel{ EstimateSectionTable }, DashboardPanel ) ( (2) DashboardPanel{ ArchivedLabelledList }, ?estimate.houseModel !== '': DashboardPanel{ EstimateHouseModel } ) ]` |
| `EveryPoundSection` | 1 | `SectionHeading{ LineIcon }, [ BreakdownCard YearComparisonCard TradingRoutesCard ], ?isPayingHigherRates(estimate): HighIncomeNotice` |
| `ExpenseExamples` | 1 | `DisclosureMarker` |
| `ExpenseRows` | 1 | `MoneyField` |
| `ExpenseSection` | 1 | `ExpenseRows` |
| `ExpensesHandOn` | 1 | `Button` |
| `ExpensesResult` | 1 | `( ?claim.mileage > 0: RefundRow, RefundRow ), ?claim.tradingAllowanceSaving !=…: TradingAllowanceRow, ExpensesHandOn` |
| `ExpensesTradePicker` | 1 | `FormField` |
| `ExtensionOfTimeList` | 1 | `ClaimList{ ClaimCard{ ?fromNoticeReference !== null: Badge, Badge } }` |
| `ExtractedData` | 1 | `DashboardPanel{ ExtractionSections }` |
| `ExtractionDimensions` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `ExtractionNotes` | 1 | — |
| `ExtractionSections` | 1 | `ExtractionDimensions, ExtractionNotes, ExtractionShapes` |
| `ExtractionShapes` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `FailureKindsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `FigureBasisList` | 1 | `(n) Badge` |
| `FigureSources` | 1 | `LineIcon` |
| `FilePayFiguresForm` | 1 | `(n) PersonPayFields, FormField, Button` |
| `FileStatementForm` | 1 | `FormField, (n) StatementLineFields, [ ?canAddRow: Button Button ], FormErrorNote` |
| `FiledEmailCells` | 1 | `(4) RecordsCell, RecordsCell{ [ ?email.tagId === null: Button Button ] }` |
| `FiledVatReturnsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `FinalisePeriodForm` | 1 | `[ (2) FormField Button ]` |
| `FinancialsFigureCell` | 1 | `RecordsCell` |
| `FinancialsFootnote` | 1 | — |
| `FinancialsTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ ?line.isPackage: Badge, ?line.isLocked: Badge }, (n) FinancialsFigureCell, (2) RecordsCell, (n) FinancialsFigureCell }` |
| `FinancialsTables` | 1 | `(2) DashboardPanel{ FinancialsTable }` |
| `FindJobAdvertsButton` | 1 | `Modal{ AskClaudeToFindJobAdverts }` |
| `FindingModal` | 1 | `Modal{ (2) FormField, FormErrorNote, SubmitButton }` |
| `FirmContactsTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `FirmDocumentItem` | 1 | `[ DocumentFile Badge ]` |
| `FirmDocumentsList` | 1 | `(n) FirmDocumentItem` |
| `FirmSection` | 1 | `DashboardPanel` |
| `FirmStepper` | 1 | `[ ?previousHref === null: LineIcon LineIcon ?nextHref === null: LineIcon LineIcon ]` |
| `FirmView` | 1 | `PageTitle, FirmSection{ ArchivedLabelledList }, FirmSection{ (n) Badge }, FirmSection{ FirmContactsTable }, FirmSection{ ?cisVerification.length > 0: ArchivedLabelledList }, FirmSection{ ?current.length > 0: FirmDocumentsList, ?replaced.length > 0: ReplacedDocumentsList }` |
| `FirmsTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ Badge }, RecordsCell{ (n) Badge }, (2) RecordsCell, RecordsCell{ Badge } }` |
| `FirstTermsAcceptanceForm` | 1 | `(2) FormField, Button` |
| `FirstTermsLinkField` | 1 | `FormField` |
| `FollowUpModal` | 1 | `Button, Modal{ FormField, FormErrorNote, [ Button SubmitButton ] }` |
| `FollowUpRow` | 1 | — |
| `FollowUps` | 1 | `?canWrite: FollowUpModal, ?canFollowUp && waiting !== null: ( Button, FormErrorNote )` |
| `FollowUpsPanel` | 1 | `DashboardPanel{ (n) FollowUpRow }` |
| `FormAnswerList` | 1 | `?line.table !== null && line.has…: FormAnswerTableView, ?line.hasFiles: FormFileList` |
| `FormAnswerTableView` | 1 | `RecordsTable{ (n) RecordsCell }` |
| `FormFoldersTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `FormLinksTable` | 1 | `RecordsTable{ (7) RecordsCell, RecordsCell{ Badge } }` |
| `FormPacksTable` | 1 | `RecordsTable{ (7) RecordsCell, RecordsCell{ Badge } }` |
| `FormSubmissionView` | 1 | `DashboardPanel{ ArchivedLabelledList }, ?lines.length > 0: DashboardPanel{ FormAnswerList }, ?otherFiles.length > 0: DashboardPanel{ FormFileList }` |
| `FormSubmissionsTable` | 1 | `RecordsTable{ (5) RecordsCell, RecordsCell{ Badge } }` |
| `FormsFoldersView` | 1 | `FormsSectionTabs, DashboardPanel{ FormFoldersTable }` |
| `FormsReceivedView` | 1 | `FormsSectionTabs, DashboardPanel{ TabStrip, FormSubmissionsTable }` |
| `FormsSentView` | 1 | `FormsSectionTabs, DashboardPanel{ FormPacksTable }, DashboardPanel{ FormLinksTable }` |
| `FoundRecordsTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `FrameDrawer` | 1 | `LineIcon` |
| `FrameMenu` | 1 | `AccountMenu` |
| `FrameNavFolder` | 1 | `LineIcon, ChevronIcon, ?isOpen: ( (n) FrameNavLink, ?hasTools: ( NavGroupHeading, (n) FrameNavLink ) )` |
| `FramePickerList` | 1 | — |
| `FramePickers` | 1 | `FramePicker, FormErrorNote` |
| `FrameSideBar` | 1 | `BrandWordmark, ?hasOrganisationsToPick(picks): FramePickers, (n) ( ?section.folder === null: (n) FrameNavLink \| FrameNavFolder ), FrameSignedIn` |
| `FrameSignedIn` | 1 | — |
| `FrameStepCount` | 1 | — |
| `FrameStepNumber` | 1 | — |
| `FrameTopBar` | 1 | `[ MobileMenuButton ?outboxSentCount !== null: OutboxMailIcon NotificationsBell FrameMenu NavigationProgressLine ]` |
| `FreeHelpPanel` | 1 | — |
| `GoalAutocompletePanel` | 1 | `DashboardPanel{ SubmitButton, FormErrorNote }` |
| `GoalDetailHeader` | 1 | `WorkspaceHeader{ GoalStatusPill, HeaderFacts }` |
| `GoalList` | 1 | `( ?goalSummaries as goalSummary, g…: GoalRow \| EmptyState )` |
| `GoalMeasurePanel` | 1 | `DashboardPanel{ ProseText }` |
| `GoalRow` | 1 | `[ [ PriorityControls PriorityNumberButton ] ( ?!isOpen: GoalStatusPill, ?shouldShowCompletion: ProgressTrack ) ]` |
| `GoalSelectOptions` | 1 | — |
| `GoalStatusFilter` | 1 | — |
| `GoalTaskList` | 1 | `DashboardPanel{ TaskLinkList }` |
| `GoogleSearchMenu` | 1 | — |
| `GoogleSignInButton` | 1 | — |
| `GrossStatusForm` | 1 | `ChoiceChips{ ?!isSoleTrader: FormField, MoneyField, ChoiceChips }` |
| `GrossStatusGuide` | 1 | `SourceLine` |
| `GrossStatusResult` | 1 | `( GrossTestRows, RefundRow, ?check.shortBy !== null: RefundRow, RefundRow ), ?isLimitedCompany: SourceLine` |
| `GrossTestRows` | 1 | — |
| `HandConnectionForm` | 1 | `[ (3) FormField Button ]` |
| `HandOffPicker` | 1 | `(2) FormField` |
| `HeaderFact` | 1 | `LineIcon` |
| `HeldPieceCard` | 1 | `[ (2) Button ]` |
| `HeldRepliesModal` | 1 | `Button, Modal{ ?fromPeople.length === 0: EmptyState, (2) (n) HeldReplyRow }` |
| `HeldReplyRow` | 1 | `[ FormField Button ]` |
| `HelplineCard` | 1 | `PhoneLink, SourceLine` |
| `HeroIllustration` | 1 | — |
| `HeroMockup` | 1 | `AppMockup, AssistantPhoneMockup` |
| `HeroPromiseRow` | 1 | `LineIcon, ?hasBadge: SignalBadge` |
| `HeroSection` | 1 | `DiscoveryCallButton, (n) HeroPromiseRow, HeroMockup` |
| `HighIncomeNotice` | 1 | — |
| `HmrcVatBalances` | 1 | `DashboardPanel{ ReadVatBalancesForm, VatLiabilitiesTable, VatPaymentsTable }` |
| `HmrcVatStanding` | 1 | `( ?connection === null: Button \| HmrcPressForm )` |
| `HolidayPanel` | 1 | `DashboardPanel{ LeaveRequestsTable, ?leave.canAsk: RequestLeaveForm }` |
| `HomePointItem` | 1 | `LineIcon` |
| `HomePointsSection` | 1 | `(n) HomePointItem` |
| `HowItWorksSection` | 1 | `SectionHeading, PlainEnglishExplanations, FigureSources` |
| `HsAuditSectionTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ ?item.isAction: Badge }, (8) RecordsCell }` |
| `HsAuditView` | 1 | `PageTitle, [ (2) Badge ], DashboardPanel{ (2) ArchivedLabelledList }, (n) DashboardPanel, HsAuditSectionTable` |
| `HsAuditsTable` | 1 | `RecordsTable{ (6) RecordsCell, (2) RecordsCell{ Badge } }` |
| `HsRecordsTable` | 1 | `RecordsTable{ ?showsKind: RecordsCell, (2) RecordsCell, RecordsCell{ Badge }, (2) RecordsCell, RecordsCell{ ?record.hasPhoto: Badge }, RecordsCell }` |
| `HsView` | 1 | `PageTitle, DashboardPanel{ TabStrip, ( ?pane === HsPanes.actions: HsRecordsTable \| ?pane === HsPanes.register: HsRecordsTable \| HsAuditsTable ) }` |
| `IdeaCategoryChips` | 1 | — |
| `IdeaDialogBoxes` | 1 | `Modal{ IdeaForm }, Modal{ MoveProjectForm }, ?idea !== null: Modal, IdeaForm, Modal{ PromoteIdeaForm }, DangerConfirmModal` |
| `IdeaForm` | 1 | `FormField, IdeaCategoryField, FormField, FormErrorNote, Button` |
| `IdeaRankButtons` | 1 | `Button{ LineIcon }` |
| `IdeasPageHeader` | 1 | `WorkspaceHeader{ (2) Button }` |
| `IdeasTable` | 1 | `RecordsTable{ RecordsCell{ IdeaRankButtons }, RecordsCell{ ?wasProject(idea): Badge }, RecordsCell{ Badge }, (2) RecordsCell, RecordsCell{ [ (2) Button ?!wasProject(idea): Button ] } }` |
| `ImageThumbnail` | 1 | — |
| `InspectionPhotoTile` | 1 | — |
| `InspectionPhotos` | 1 | `DashboardPanel{ (n) InspectionPhotoTile }` |
| `InspectionView` | 1 | `PageTitle, Badge, DashboardPanel{ ArchivedLabelledList }, InspectionPhotos, DashboardPanel{ BuildingControlFileRows }` |
| `InspectionsTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ Badge }, (3) RecordsCell }` |
| `InstructionDocumentLink` | 1 | — |
| `InstructionVariationChips` | 1 | — |
| `InternalItemCells` | 1 | `RecordsCell{ PriorityField }, RecordsCell{ InternalItemTitle }, RecordsCell{ OwnerPicker }, RecordsCell{ StatusSelect }, RecordsCell{ DueDateField }, RecordsCell` |
| `InternalItemTitle` | 1 | `[ ChevronIcon PriorityMarkToggle ]` |
| `InternalStatusBoard` | 1 | `[ (n) Badge ?column.items as item (item.id): StatusBoardCard ]` |
| `InternalTodoRows` | 1 | `RecordsCell, RecordsCell{ [ TodoTickTitle TodoDeleteButton ] }, RecordsCell{ TodoOwnerSelect }, RecordsCell{ StatusSelect }, RecordsCell{ DueDateField }, RecordsCell, AddTodoLine` |
| `InternalWorkBoard` | 1 | `TabStrip, DashboardPanel{ BacklogFilterBar, ( ?isTableShown: InternalWorkTable \| ?chosenView.key === internalWork…: InternalStatusBoard \| InternalWorkCalendar ) }` |
| `InternalWorkCalendar` | 1 | `CalendarNavigation{ CalendarGrid }, UndatedEntries` |
| `InternalWorkGroupHeader` | 1 | `[ ChevronIcon Button ]` |
| `InternalWorkGroupTable` | 1 | `InternalWorkGroupHeader{ ?!isFolded: RecordsTable, InternalItemCells{ ?openItemIds.has(item.id): InternalTodoRows } }` |
| `InternalWorkTable` | 1 | `(n) InternalWorkGroupTable` |
| `InventoryTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `InviteMemberForm` | 1 | `SmallCapsField, FormErrorNote, SubmitButton` |
| `InvitePersonForm` | 1 | `SmallCapsField, FormErrorNote, SubmitButton` |
| `InvoiceApprovalSection` | 1 | `?isAwaiting && canApprove: ApprovalDecisionForms` |
| `InvoiceCostsPanel` | 1 | `DashboardPanel` |
| `InvoiceDateChangesTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `InvoiceDateHistoryPanel` | 1 | `DashboardPanel{ ?canChangeDate \|\| redateMessage …: ( FlashMessage, ?canChangeDate: InvoiceRedateForm ), InvoiceDateChangesTable }` |
| `InvoiceDetailsForm` | 1 | `(3) InvoiceTextField, ?isVatRegistered: InvoiceTextField, (2) InvoiceTextField, (4) InvoiceTextField` |
| `InvoiceDocument` | 1 | `[ InvoiceDocumentParty InvoiceDocumentFacts ], InvoiceDocumentParty, BilledLinesTable, InvoiceDocumentFacts, ?isSayingHowToPay(document): InvoiceDocumentPayment` |
| `InvoiceDocumentPayment` | 1 | `InvoiceDocumentFacts` |
| `InvoiceGapsLine` | 1 | — |
| `InvoiceLineEditor` | 1 | `FormField, ChoiceChips{ MoneyField }` |
| `InvoiceLinesPanel` | 1 | `(n) InvoiceLineEditor, Button` |
| `InvoicePaper` | 1 | `InvoicePaperHeader, (2) BreakdownTable` |
| `InvoicePaperHeader` | 1 | — |
| `InvoicePaymentForm` | 1 | `[ (2) FormField ], FormErrorNote, Button` |
| `InvoicePressesPanel` | 1 | `DashboardPanel{ FlashMessage, ?standing !== null: InvoiceApprovalSection, ?presses.canIssue && isCleared: BooksPressButton, ?presses.canSend: InvoiceSendForm, ?presses.canRecordPayment: InvoicePaymentForm, ?presses.canVoid: Button, ?presses.canChange \|\| presses.ca…: InvoiceRecordPresses }, DangerConfirmModal` |
| `InvoiceQuoteSourcePanel` | 1 | `DashboardPanel` |
| `InvoiceRecordPresses` | 1 | `[ ?presses.canChange: Button ?presses.canDelete: Button ], DangerConfirmModal` |
| `InvoiceRedateForm` | 1 | `FormField, FormErrorNote, Button` |
| `InvoiceSendForm` | 1 | `FormField, FormErrorNote, Button` |
| `InvoiceStatusCell` | 1 | `Badge` |
| `InvoiceTermsPanel` | 1 | `(2) ChoiceChips, SourceLine` |
| `InvoiceTextField` | 1 | `FormField` |
| `InvoicesTable` | 1 | `RecordsTable{ (6) RecordsCell, RecordsCell{ Badge }, RecordsCell }` |
| `ItemActions` | 1 | `?entries.length > 0 \|\| actions.c…: ( ?entries.length > 0: (n) BoardActionEntry, ?actions.canRaiseAgain: Button ), ?actions.canRecord: BoardActionForm` |
| `ItemDecision` | 1 | `Badge, ?answers.length > 0: (n) DecisionAnswerEntry, ?decision.canAnswer: DecisionAnswerForm` |
| `ItemRoomTalk` | 1 | `?badge !== null: Badge, ?said.length > 0: (n) BoardContributionEntry` |
| `ItemStatusButtons` | 1 | — |
| `JobAdvertRow` | 1 | — |
| `JournalLineRows` | 1 | `(2) Button` |
| `JournalModal` | 1 | `Modal{ [ (2) FormField ], JournalLineRows, FormErrorNote, Button }` |
| `JourneyLegend` | 1 | `(n) JourneyLegendSample` |
| `JourneyLegendSample` | 1 | — |
| `JourneyMapPanel` | 1 | `DashboardPanel{ LineMap, JourneyLegend }` |
| `JourneySiteMap` | 1 | `( ?lineMap === null \|\| chosenRole …: EmptyState \| JourneyMapPanel ), ViewPanel, DashboardPanel{ JourneyViewsTable }` |
| `JourneyViewsTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ ViewJourneyMarks }, RecordsCell{ ViewReachedFrom } }` |
| `KeptWriting` | 1 | — |
| `KeyDateRow` | 1 | — |
| `KeyDatesList` | 1 | `(2) KeyDateRow` |
| `KitVersionRow` | 1 | `LineIcon, KitVersionBadge` |
| `LadClaimList` | 1 | `ClaimList{ (n) ClaimCard, Badge }` |
| `LanguagePicker` | 1 | — |
| `LeadConversationForm` | 1 | `(6) FormField, SubmitButton` |
| `LeadConversationRead` | 1 | — |
| `LeadConversationTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `LeadConversationsSection` | 1 | `LeadConversationTable, Modal{ LeadConversationForm }, Modal{ ?conversationBeingRead !== null: LeadConversationRead }` |
| `LeadEstimatesTable` | 1 | `RecordsTable{ (5) RecordsCell, RecordsCell{ Badge } }` |
| `LeadFirstTermsSection` | 1 | `?isShown: DashboardPanel, ?address !== null: FirstTermsLinkField, ?canMakeLink: MakeFirstTermsLinkButton` |
| `LeadNoSection` | 1 | `?isShown: DashboardPanel, ?shownCertificate !== null: DeletionCertificate, ?canDelete: DeleteLeadDataButton, ?isChoosing: RecordLeadNoForm` |
| `LeadProposalsTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `LeadQuoteLinesTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `LeadQuoteTotals` | 1 | — |
| `LeadSearchBox` | 1 | — |
| `LeadStageLadder` | 1 | — |
| `LeadTimeline` | 1 | `?timeline as activity (activity.…: LeadTimelineEntry` |
| `LeadTimelineEntry` | 1 | — |
| `LeadView` | 1 | `[ PageTitle Badge ], [ ( DashboardPanel{ ArchivedLabelledList }, ?lead.notes.trim() !== '': DashboardPanel{ ArchivedLabelledList }, DashboardPanel{ LeadEstimatesTable }, DashboardPanel{ LeadProposalsTable }, DashboardPanel{ LeadTimeline } ) DashboardPanel{ LeadStageLadder } ]` |
| `LeadsTable` | 1 | `RecordsTable{ (5) RecordsCell, RecordsCell{ Badge }, (3) RecordsCell }` |
| `LeadsView` | 1 | `PageTitle, ( ?hasArrived: ( FigureTiles, DashboardPanel{ TabStrip, LeadSearchBox, LeadsTable } ) \| DashboardPanel{ EmptyState } )` |
| `LeaveRequestsTable` | 1 | `RecordsTable{ (4) RecordsCell, RecordsCell{ LeaveRequestMoves } }` |
| `LeaveSettingsPanel` | 1 | `DashboardPanel{ [ (5) FormField Button ] }` |
| `LeaveWaitingPanel` | 1 | `DashboardPanel{ RecordsTable{ (4) RecordsCell, RecordsCell{ LeaveRequestMoves } } }` |
| `LedgerAccountCell` | 1 | `[ Button ?account.isArchived: BooksPressButton ?!account.isSystem: BooksPressButton ], Modal{ FormField, FormErrorNote, Button }` |
| `LedgerAccountsPanel` | 1 | `DashboardPanel{ Button, RecordsTable{ (4) RecordsCell, RecordsCell{ LedgerAccountCell } } }, AddLedgerAccountModal` |
| `LedgerPostingPanel` | 1 | `DashboardPanel{ [ (3) Button ] }, JournalModal, (2) MonthEndEntryModal` |
| `LegendSample` | 1 | — |
| `LibraryMatchRow` | 1 | — |
| `LifecycleBadgeChip` | 1 | — |
| `LifecycleStepItem` | 1 | `[ ?branchAddress !== null: (2) LineIcon ?step.runUrl !== '': LineIcon ]` |
| `LineMapLineName` | 1 | — |
| `LineMapStation` | 1 | `StationMark` |
| `LineMapTracks` | 1 | — |
| `LineUpControls` | 1 | `[ ?isLinedUp: Button Button ]` |
| `LinkPageLinkList` | 1 | `(n) LineIcon, LineIcon, EmptyState` |
| `LinkPageProfile` | 1 | `BrandWordmark, PageTitle` |
| `ListedWebsite` | 1 | — |
| `LivingCostsCard` | 1 | `WidgetIcon, FormField` |
| `LoanAccountChangeForm` | 1 | `LoanAccountFields, FormErrorNote, Button, ( ?loan.isClosed: BooksPressButton \| BooksPressButton )` |
| `LoanBudgetFields` | 1 | `(7) FormField` |
| `LoanBudgetLinesTable` | 1 | `RecordsTable{ (6) RecordsCell, RecordsCell{ BudgetLinePresses } }, ?chosenLine !== null: ( BudgetLineModal, LoanSpendModal )` |
| `LoanBudgetPresses` | 1 | `[ (3) Button ], LoanBudgetModal, LoanDrawModal, BudgetLineModal` |
| `LoanDrawModal` | 1 | `Modal{ (2) FormField, FormErrorNote, Button }` |
| `LoanSpendModal` | 1 | `Modal{ (3) FormField, FormErrorNote, Button }` |
| `LoanStatementModal` | 1 | `Modal{ LoanStatementTable, LoanAccountChangeForm }` |
| `LoanStatementTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ ?row.isOverdrawn: Badge }, (3) StatementFigureCell }` |
| `LoansTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `LostSecondStepForm` | 1 | `SubmitButton` |
| `MailHandleForm` | 1 | `FormField, Button, FormErrorNote` |
| `MailHandlePanel` | 1 | `DashboardPanel{ ?canManage: MailHandleForm, ?isStaff: MailHandleForm }` |
| `MailboxNameForm` | 1 | `DashboardPanel{ FormField, Button, FormErrorNote }` |
| `MailshotHistoryTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `MailshotPanel` | 1 | `DashboardPanel{ MailshotHistoryTable }` |
| `MakeFirstTermsLinkButton` | 1 | `QuietActionButton` |
| `MakingTaxDigitalCard` | 1 | `WidgetIcon, ?isInScope: QuarterlyDeadlines` |
| `MakingTaxDigitalForm` | 1 | `(2) MoneyField, ChoiceChips` |
| `MakingTaxDigitalResult` | 1 | `RefundRow, ?check.verdict !== makingTaxDigi…: RefundRow, SourceLine` |
| `ManualAcknowledgementsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `ManualMasterView` | 1 | `PageTitle, ?hasArrived: ( TabStrip, ?families.length === 0: DashboardPanel{ EmptyState }, (n) DashboardPanel, ManualModulesTable ), ?!hasArrived: ArchiveNotArrived` |
| `ManualModuleReading` | 1 | `DashboardPanel{ Badge, ProseText }` |
| `ManualModuleView` | 1 | `PageTitle, Badge, DashboardPanel{ ArchivedLabelledList }, DashboardPanel{ ProseText }, ?isBeingRevised(module): DashboardPanel{ ProseText }, DashboardPanel{ ManualVersionsTable }, DashboardPanel{ ManualAcknowledgementsTable }` |
| `ManualModulesTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ Badge }, (6) RecordsCell }` |
| `ManualRoleView` | 1 | `PageTitle, TabStrip, ?families.length === 0: DashboardPanel{ EmptyState }, (n) ManualModuleReading, ?!hasArrived: ArchiveNotArrived` |
| `ManualVersionsTable` | 1 | `RecordsTable{ (7) RecordsCell }` |
| `MapChangesTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `MapConfirmForm` | 1 | `FormErrorNote, SubmitButton` |
| `MapConfirmationPanel` | 1 | `DashboardPanel{ ?canConfirmMap(tally): MapConfirmForm }` |
| `MapCostForm` | 1 | `(n) MapCostRow, Button, FormErrorNote` |
| `MapCostRow` | 1 | `(2) FormField` |
| `MapProductsTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `MapQuestionsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `MarginTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `MarkAllReadForm` | 1 | `SubmitButton` |
| `MarkDeadlineDoneForm` | 1 | `Button` |
| `MarkVatReturnFiledForm` | 1 | `Button, FormErrorNote` |
| `MarketingView` | 1 | `MailshotPanel, BrochuresPanel, ( ?page.taggedProjects as project …: DashboardPanel{ TaggedContentTable } \| DashboardPanel{ EmptyState } )` |
| `MeetingAgendaPanel` | 1 | `DashboardPanel{ (n) AgendaItemEntry, ?withdrawnTitles.length > 0: WithdrawnAgendaItems }` |
| `MeetingClosePanel` | 1 | `DashboardPanel{ Button }` |
| `MeetingDayOptions` | 1 | — |
| `MeetingFactsPanel` | 1 | `DashboardPanel{ DecisionRuleForm }` |
| `MeetingMinutesPanel` | 1 | `DashboardPanel{ ?minutes.latestVersion !== null: Badge, CopyTextButton, WriteMinutesForm, ?minutes.canAnswer && minutes.la…: MinutesAnswerForm, (n) MinutesVersionEntry }` |
| `MeetingSummary` | 1 | — |
| `MessageRow` | 1 | `?handOff !== null: LineIcon, ProseText` |
| `MileageAndHomeFields` | 1 | `[ (2) FormField ], ?form.vehicleType !== vehicleTyp…: PeriodAmountField` |
| `MilesField` | 1 | `FormField, SourceLine` |
| `MinuteEntriesTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `MinutesAnswerEntry` | 1 | `DirectorAnswerEntry` |
| `MinutesAnswerForm` | 1 | `FormField, [ (2) Button ]` |
| `MinutesVersionEntry` | 1 | `?answers.length > 0: (n) MinutesAnswerEntry` |
| `MissedDeadlinePanel` | 1 | `(2) SourceLine` |
| `MissingDetailsPanel` | 1 | `DashboardPanel` |
| `MobileNavDrawer` | 1 | `LineIcon, (n) MobileNavGroup, PortalLink, ThemeChooser` |
| `MobileNavGroup` | 1 | `NavGroupHeading` |
| `MobileTakeHomeBar` | 1 | — |
| `ModalHeader` | 1 | `Button{ LineIcon }` |
| `MonthEndCostFields` | 1 | `(3) FormField` |
| `MonthEndEntryModal` | 1 | `Modal{ ( ?isPrepayment: (3) FormField \| (2) FormField ), MonthEndCostFields, FormErrorNote, Button }` |
| `MonthPicker` | 1 | — |
| `MoreAccurateOptions` | 1 | `DisclosureMarker, PensionField, StudentLoanFields, ?form.isEmployed: PeriodAmountField, ?form.isSelfEmployed: MileageAndHomeFields` |
| `MoreSendingOptions` | 1 | `?goingToday > 0: SendTopNow, ?readyCount > roomToday: SendOverLimit, SendingPaceSetting, AutomaticSendingSwitch` |
| `MoveProjectForm` | 1 | `FormField, IdeaCategoryField, FormErrorNote, Button` |
| `MyBoardTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ Badge }, (2) RecordsCell }` |
| `NameDirectorForm` | 1 | `FormField, FormErrorNote, SubmitButton` |
| `NewBillingScheduleForm` | 1 | `BillingCustomerField, BillingScheduleSettingsFields, BillingScheduleLineRows, FormErrorNote, Button` |
| `NewContactForm` | 1 | `(4) FormField, SubmitButton` |
| `NewInternalTaskForm` | 1 | `NewTaskFormShell{ SmallCapsField, NewTaskDetailsField, TaskOwnerField, NewTaskDueDateField, TaskGoalAndKindFields, ?sequenceChoices.length > 0: TaskSequenceField }` |
| `NewOrganisationForm` | 1 | `OrganisationDetailsFields, FormErrorNote, SubmitButton` |
| `NewProjectForm` | 1 | `(3) SmallCapsField, OrganisationSelect, FormErrorNote, SubmitButton` |
| `NewTaskFormFooter` | 1 | `FormErrorNote, ( ?similarTasks.length > 0: SimilarTasksNotice \| SubmitButton )` |
| `NewTaskStoryFields` | 1 | — |
| `NewsStoriesPanel` | 1 | `DashboardPanel{ RecordsTable{ NewsStoryCells } }, Modal{ ?storyToRaise !== null: RaiseNewsStoryForm }` |
| `NewsStoryCells` | 1 | `(4) RecordsCell, RecordsCell{ [ NewsStoryMarkForm Button ] }` |
| `NewsStoryMarkForm` | 1 | `Button` |
| `NewsWatchListPanel` | 1 | `?canKeep: Button, DashboardPanel{ RecordsTable{ WatchedThingCells } }, ?canKeep && suggestions.length >…: DashboardPanel{ WatchListSuggestionsForm }, Modal{ AddWatchedThingForm }` |
| `NewsletterFooterSignUp` | 1 | `NewsletterSignUpForm` |
| `NextKeyDateCard` | 1 | — |
| `NoLeadQuote` | 1 | `EmptyState, CopyTextButton` |
| `NotAllowedPanel` | 1 | `SourceLine` |
| `Notice` | 1 | `[ StatusIcon LineIcon ]` |
| `NoticeOfDelayList` | 1 | `ClaimList{ (n) ClaimCard, Badge }` |
| `NoticeTray` | 1 | `(n) Notice` |
| `NotificationRow` | 1 | `SubmitButton` |
| `NotificationsBell` | 1 | `LineIcon` |
| `ObservationRow` | 1 | — |
| `OfferStepsSection` | 1 | `(n) OfferStepCard, DiscoveryCallButton` |
| `OfferTermsSection` | 1 | `DiscoveryCallButton` |
| `OfficerResultList` | 1 | `SubmitButton` |
| `OpenLoanAccountModal` | 1 | `Modal{ LoanAccountFields, FormField, FormErrorNote, Button }` |
| `OpenPayPeriodForm` | 1 | `[ (3) FormField Button ]` |
| `OpeningForm` | 1 | `(n) CompanyChoiceRow, (2) FormField, Button` |
| `OptionalClauseCard` | 1 | `DocumentProse` |
| `OptionalClauseList` | 1 | `?clauses.length > 0: (n) OptionalClauseCard` |
| `OrderListingsPanel` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ OrderStatusBadges }, RecordsCell }` |
| `OrganisationBadge` | 1 | — |
| `OrganisationBillingPanel` | 1 | `Button, ( ?billing.schedules as schedule (…: BillingScheduleSection \| EmptyState ), ?billing.azureCost !== null: BilledAzureCostSection, ?serviceEnding !== null && hasSe…: ServiceEndConfirmationsSection, BilledInvoicesTable, ?openForm !== null: Modal{ BillingScheduleForm }` |
| `OrganisationConnectorPanel` | 1 | `DashboardPanel{ CopyTextButton }` |
| `OrganisationConnectorsFound` | 1 | `DashboardPanel{ RecordsTable{ (2) RecordsCell } }` |
| `OrganisationDataPanel` | 1 | `Button, ?canDownload: Button, DashboardPanel, DashboardPanel{ RecordsTable{ OrganisationExportCells } }` |
| `OrganisationDetailInput` | 1 | `FormField` |
| `OrganisationDetailList` | 1 | — |
| `OrganisationDetailsForm` | 1 | `OrganisationDetailsFields, FormErrorNote, SubmitButton` |
| `OrganisationDetailsPanel` | 1 | `?canManage: Button, [ (n) DashboardPanel{ OrganisationDetailList } OrganisationVatPanel OrganisationConnectorPanel OrganisationConnectorsFound ], Modal{ OrganisationDetailsForm }` |
| `OrganisationDirectorCells` | 1 | `RecordsCell{ PersonLine }, RecordsCell, ?canName: RecordsCell{ ?director.accountId !== null: Button }` |
| `OrganisationDirectorsPanel` | 1 | `?canNameAnother: Button, DashboardPanel{ RecordsTable{ OrganisationDirectorCells } }, Modal{ NameDirectorForm }` |
| `OrganisationExportCells` | 1 | `RecordsCell, RecordsCell{ PersonLine }, RecordsCell` |
| `OrganisationMemberCells` | 1 | `RecordsCell{ PersonLine }, RecordsCell{ Badge }, RecordsCell, ?canManage: RecordsCell{ Button }, Button` |
| `OrganisationModuleCells` | 1 | `RecordsCell, RecordsCell{ Badge }, ?canSwitch: RecordsCell{ Button }` |
| `OrganisationModulesPanel` | 1 | `DashboardPanel{ RecordsTable{ OrganisationModuleCells } }` |
| `OrganisationOverviewTabs` | 1 | `TabStrip, ( ?shownTab === organisationOvervi…: OrganisationPeoplePanel \| ?shownTab === organisationOvervi…: OrganisationDetailsPanel \| ?shownTab === organisationOvervi…: OrganisationModulesPanel \| ?shownTab === organisationOvervi…: OrganisationDirectorsPanel \| ?shownTab === organisationOvervi…: OrganisationBillingPanel \| ?shownTab === organisationOvervi…: ReceptionistMinutesPanel \| ?shownTab === organisationOvervi…: OrganisationDataPanel )` |
| `OrganisationPeoplePanel` | 1 | `?canManage: Button, DashboardPanel{ RecordsTable{ OrganisationMemberCells } }, ?accountClosures.length > 0: AccountClosuresSection, Modal{ InviteMemberForm }, ?memberAwaitingRemoval !== null: DangerConfirmModal` |
| `OrganisationPicker` | 1 | `[ FormField Button ]` |
| `OrganisationRegister` | 1 | `(n) OrganisationRow` |
| `OrganisationRow` | 1 | — |
| `OrganisationVatForm` | 1 | `?isVatRegistered: FormField, FormField, FormErrorNote, SubmitButton` |
| `OrganisationVatPanel` | 1 | `DashboardPanel{ ?canManage: Button }, Modal{ OrganisationVatForm }` |
| `OrganisationsPageHeader` | 1 | `WorkspaceHeader` |
| `OutOfDateForm` | 1 | `DashboardPanel{ RecordsTable{ (5) RecordsCell }, ?rows.length > 0: Button }` |
| `OutboxMailIcon` | 1 | `LineIcon` |
| `OverspendBuyBackCard` | 1 | `(2) CashflowLine` |
| `OverviewCutTable` | 1 | `RecordsTable{ RecordsCell, ?hasTrade: RecordsCell, (2) RecordsCell }` |
| `OverviewTotals` | 1 | `[ (3) StatTile ]` |
| `OverviewWorkersTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `OwnBriefSummary` | 1 | — |
| `OwnClaudePanel` | 1 | `DashboardPanel{ [ Badge ?ownClaude.isAskingFirst: Badge ], ?ownClaude.canChange: ( [ (2) SeatSettingForm ], SteerNoteForm ), SteerNotesList }` |
| `PackChoiceList` | 1 | — |
| `PackCommentForm` | 1 | `FormErrorNote, (2) FormField, Button` |
| `PackCountersignPanel` | 1 | `PackSignerFields, Button, FormErrorNote` |
| `PackSendingPanel` | 1 | `Button, FormErrorNote` |
| `PackSignForm` | 1 | `FormErrorNote, PackSignerFields, Button` |
| `PackagesSection` | 1 | `DashboardPanel{ PackagesTable, ?isUnpackagedShown: UnpackagedScopePanels }` |
| `PackagesTable` | 1 | `RecordsTable{ RecordsCell{ ?row.isLocked: Badge }, (7) RecordsCell }` |
| `PageCheckForm` | 1 | `FormField, FormErrorNote, SubmitButton` |
| `PageRetireForm` | 1 | `FormField, FormErrorNote, SubmitButton` |
| `PageSkeleton` | 1 | — |
| `PanelTabs` | 1 | `TabStrip` |
| `ParitySummary` | 1 | — |
| `ParticipantChip` | 1 | `LineIcon` |
| `PartyContactBook` | 1 | `RecordsTable{ RecordsCell{ ?contact.isPrimary: Badge }, (2) RecordsCell }` |
| `PayAccountField` | 1 | `FormField` |
| `PayAccountsForm` | 1 | `[ (n) PayAccountField Button ]` |
| `PayPeriodsTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `PayPostingsPanel` | 1 | `DashboardPanel{ ?canPost: Button }` |
| `PayReportPanel` | 1 | `DashboardPanel{ FormField, Button, FormErrorNote }` |
| `PayRunApprovalPanel` | 1 | `DashboardPanel{ ?canPress: BooksPressButton }` |
| `PayRunDayForm` | 1 | `[ FormField Button ]` |
| `PayRunDraftForm` | 1 | `(n) PayeeTickRow, FormErrorNote, Button` |
| `PayRunLinesTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `PayRunsTable` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ Badge }, RecordsCell, RecordsCell{ ?run.status === drawnUpRun: BooksPressButton } }` |
| `PayVersionPanel` | 1 | `DashboardPanel{ (2) PayFiguresTable, ?isWaiting: Button }` |
| `PayablesTable` | 1 | `RecordsTable{ RecordsCell{ ?payable.isOverdue: Badge }, (4) RecordsCell, RecordsCell{ Badge } }` |
| `PayeeTickRow` | 1 | — |
| `PaymentCertificatesTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ ?certificate.isOverpaymentRecove…: Badge }, (2) RecordsCell }` |
| `PaymentTimeline` | 1 | — |
| `PaymentsOnAccountCard` | 1 | `WidgetIcon` |
| `PayslipFileForm` | 1 | `FormField, Button, FormErrorNote` |
| `PayslipFilePanel` | 1 | `DashboardPanel{ ?canKeep: PayslipFileForm }` |
| `PayslipsTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `PensionField` | 1 | `FormField` |
| `PeopleInTheLoopTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `PersonAddAnything` | 1 | `AddAnythingBox` |
| `PersonCard` | 1 | `?canInvite: SubmitButton, PersonFacts, PersonLinkList, PersonNoteTimeline` |
| `PersonChangesPanel` | 1 | `DashboardPanel{ ChangesTable }` |
| `PersonCompanyCard` | 1 | `StagePill, ?company.parentName === '': GroupUnderForm` |
| `PersonCompanyList` | 1 | `(n) PersonCompanyCard` |
| `PersonEventLedger` | 1 | — |
| `PersonHeader` | 1 | `LineIcon, PageTitle, PersonFacts` |
| `PersonHistorySection` | 1 | `PersonEventLedger` |
| `PersonLinkChip` | 1 | `LineIcon` |
| `PersonLinksSection` | 1 | `PersonLinkList` |
| `PersonNetwork` | 1 | `NetworkSection, HandConnectionForm` |
| `PersonNetworkData` | 1 | `DangerConfirmModal` |
| `PersonPayFields` | 1 | `(n) FormField` |
| `PersonProfileFacts` | 1 | `?hasProfile: ProfileSummary, ?career.length > 0: PositionList, ?education.length + qualificatio…: ( PositionList, CredentialList ), ?skills.length > 0: CredentialList` |
| `PersonProfileFields` | 1 | `(5) FormField` |
| `PersonRow` | 1 | `[ PersonInitials ?canRemove: LineIcon ]` |
| `PhoneLineDetails` | 1 | `?closures.length > 0: ClosureList, PutThroughList` |
| `PhoneLineForm` | 1 | `(6) FormField, SubmitButton` |
| `PickMoreProspectsForm` | 1 | `Button` |
| `PickedFirmDirectorsTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ ?held === null: Button } }` |
| `PickedFromNote` | 1 | — |
| `PictureModal` | 1 | `Button, Modal{ (3) FormField, FormErrorNote, [ Button SubmitButton ], ?picture !== null: TakeOutPictureForm }` |
| `PipelineCardView` | 1 | — |
| `PipelineColumnView` | 1 | `?column.cards as card (card.lead…: PipelineCardView` |
| `PipelineFilters` | 1 | `?isFitShown \|\| isCashShown: ?isFitShown: (n) CountedFilterChip, ?isCashShown: (n) CountedFilterChip` |
| `PipelineFirmList` | 1 | — |
| `PipelineHeader` | 1 | `[ PageTitle SalesSearchBox HeldRepliesModal TestResultsModal PickMoreProspectsForm ]` |
| `PipelineOutcomeView` | 1 | — |
| `PipelineReadingPanel` | 1 | `( ?card === null: EmptyState \| ( [ CardTitle ?stepping !== null: FirmStepper ], ?ranking !== null: RankControls, ?card.summary !== null: CardFit, FirmCardView ) ), ?ranking !== null: LineUpControls, FirmActions` |
| `PipelineView` | 1 | `PageTitle, FigureTiles, (n) PipelineColumnView, (n) PipelineOutcomeView, DashboardPanel{ EmptyState }` |
| `PitchStepTabs` | 1 | `TabStrip` |
| `PlainEnglishExplanations` | 1 | `DisclosureMarker` |
| `PointsSelect` | 1 | `InlineField` |
| `PoliciesTable` | 1 | `RecordsTable{ (3) RecordsCell, (2) RecordsCell{ Badge }, (2) RecordsCell, ?policy.policyId === openedId: PolicySignOffList }` |
| `PoliciesView` | 1 | `PageTitle, ?hasArrived: DashboardPanel{ PoliciesTable }, ?!hasArrived: ArchiveNotArrived` |
| `PolicySignOffList` | 1 | — |
| `PortalClaudeAbilities` | 1 | `DashboardPanel` |
| `PortalClaudePlanRow` | 1 | — |
| `PortalClaudePlanSteps` | 1 | `DashboardPanel{ (n) PortalClaudePlanRow }` |
| `PortalConnectorAddress` | 1 | `DashboardPanel{ CopyTextButton }` |
| `PortalEnvironmentLink` | 1 | `?environmentUrl !== '': LineIcon` |
| `PortalFrame` | 1 | `FrameSideBar, ?isDrawerOpen: FrameDrawer, FrameTopBar{ ?openProject !== null: ProjectSwitcher }` |
| `PortalGoalList` | 1 | `DashboardPanel{ ?goals.length > 0: (n) PortalGoalRow }` |
| `PortalHeader` | 1 | `[ BrandWordmark ?isSignedIn: SubmitButton ?!isSignedIn: SignInLink ]` |
| `PortalInviteForm` | 1 | `DashboardPanel{ (3) SmallCapsField, FormErrorNote, SubmitButton }` |
| `PortalNoClaudeYet` | 1 | `DashboardPanel` |
| `PortalOnePrompt` | 1 | `DashboardPanel{ CopyTextButton }` |
| `PortalPackDocumentList` | 1 | `EmptyState` |
| `PortalPeopleList` | 1 | `DashboardPanel{ (n) PortalPersonRow }` |
| `PortalPersonActions` | 1 | `SubmitButton, FormErrorNote, DangerConfirmModal` |
| `PortalPersonRow` | 1 | `?canManage: PortalPersonActions` |
| `PortalProjectList` | 1 | `DashboardPanel{ ?projects.length > 0: (n) PortalProjectRow }` |
| `PortalProjectRow` | 1 | `[ PortalEnvironmentLink ProjectStatusBadge ], (n) PortalGoalRow` |
| `PortalProvidersForm` | 1 | `(5) FormField, SubmitButton` |
| `PortalProvidersList` | 1 | `( ?portals.length === 0: EmptyState \| ?portal.hasLapsed: Badge )` |
| `PortalRequestForm` | 1 | `DashboardPanel{ (3) SmallCapsField, FormErrorNote, SubmitButton }` |
| `PortalRequestList` | 1 | `DashboardPanel{ ?requests.length > 0: (n) PortalRequestRow }` |
| `PortalRequestReplyForm` | 1 | `FormErrorNote, SubmitButton` |
| `PortalRequestRow` | 1 | `?!request.isDone: PortalRequestReplyForm` |
| `PortalScreenCard` | 1 | — |
| `PortalScreensSection` | 1 | `(n) PortalScreenCard` |
| `PortalStationReview` | 1 | `( ?stationKey === null: MapConfirmationPanel \| StationReviewPanel )` |
| `PortalTaskList` | 1 | `DashboardPanel{ ?tasks.length > 0: (n) PortalTaskRow }` |
| `PortalTaskRow` | 1 | — |
| `PortalVisitorCard` | 1 | `PersonInitials` |
| `PositionList` | 1 | `CaptureSourceLink` |
| `PostSkillSwapAdForm` | 1 | `DashboardPanel{ ( TradingBusinessField, (2) FormField, Button, FormErrorNote ) }` |
| `PotentialVariationsCard` | 1 | `(2) CashflowLine` |
| `PreOnboardingAnswersList` | 1 | — |
| `PreOnboardingReplyPanel` | 1 | `DashboardPanel{ Badge, ?hasAnswers: PreOnboardingAnswersList }` |
| `PreOnboardingSection` | 1 | `?hasReplied: (n) PreOnboardingReplyPanel` |
| `PrintedReportSection` | 1 | `(n) ReportLines, ReportLines` |
| `PrivacyNoticePreview` | 1 | `DashboardPanel{ ?document !== null: Button, Button, DocumentProse }` |
| `PrivacyRecordKindsForm` | 1 | `DashboardPanel{ (2) FormField, Button }` |
| `ProductBrandTable` | 1 | `RecordsTable{ (2) RecordsCell }` |
| `ProductStationStateLine` | 1 | — |
| `ProductStationsTable` | 1 | `RecordsTable{ (4) RecordsCell, RecordsCell{ ProductStationStateLine } }` |
| `ProductWorkflowMapView` | 1 | `( ?stations.length === 0 \|\| shownL…: EmptyState \| ( WorkflowMapPanel, DashboardPanel{ ProductStationsTable }, DashboardPanel{ MapWorkflowsTable } ) )` |
| `ProfileSummary` | 1 | `?about !== null: ProseText, ?facts.profileCaptureId !== null: CaptureSourceLink` |
| `ProfitFigureCell` | 1 | `RecordsCell` |
| `ProfitProjectCell` | 1 | `RecordsCell{ Badge }` |
| `ProfitSummaryTable` | 1 | `RecordsCell, (n) ProfitFigureCell, RecordsTable{ ProfitProjectCell, (n) ProfitFigureCell }` |
| `ProfitSummaryTiles` | 1 | `(n) StatTile` |
| `ProgrammeBannerNote` | 1 | — |
| `ProgrammeBaselinesList` | 1 | `?baselines.length > 0: ?baseline.programmeBaselineId ==…: Badge` |
| `ProgrammeClaimsView` | 1 | `DashboardPanel{ NoticeOfDelayList }, DashboardPanel{ ExtensionOfTimeList }, DashboardPanel{ LadClaimList }` |
| `ProgrammeExtensionRows` | 1 | `(n) ProgrammeExtensionRowView` |
| `ProgrammeGantt` | 1 | `ProgrammeRulerHeader, (n) ProgrammeTaskRowView, ProgrammeVariationRows, ProgrammeExtensionRows` |
| `ProgrammeGanttView` | 1 | `?banner !== null: ProgrammeBannerNote, DashboardPanel{ ?taskRows.length > 0: ProgrammeGantt }, DashboardPanel{ ProgrammeBaselinesList }` |
| `ProgrammeRulerHeader` | 1 | — |
| `ProgrammeVariationRows` | 1 | `(n) ProgrammeVariationRowView` |
| `ProgrammeView` | 1 | `PageTitle, ProgrammeViewTabs, ?view === ProgrammeViews.program…: ProgrammeGanttView, ?view === ProgrammeViews.claims: ProgrammeClaimsView, ?view === ProgrammeViews.critica…: DashboardPanel{ CriticalRfiList }` |
| `ProgrammeViewTabs` | 1 | `TabStrip` |
| `ProgressPhotoStrip` | 1 | — |
| `ProgressReportsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `ProgressUpdateCard` | 1 | `ProgressPhotoStrip` |
| `ProjectActionsMenu` | 1 | `ActionsMenu` |
| `ProjectBoard` | 1 | `ProjectsTabs, ( ?shownTab === priorityTasksTab: WaitingOnYouList \| ( ProjectFilterBar, ( ProjectTable, ProjectPagination ) ) )` |
| `ProjectContractPane` | 1 | `ArchivedFieldsPane, ArchivedAmendmentsTable` |
| `ProjectCorrespondencePane` | 1 | `ArchivedContactsTable` |
| `ProjectDashboard` | 1 | `ProjectPulseStrip, PanelTabs, InternalWorkBoard, [ (2) GoalListPanel ProjectPeoplePanel ]` |
| `ProjectDatabaseFields` | 1 | `[ SmallCapsField ?hasDatabase: SmallCapsField ], ?isAzureSql: [ (3) SmallCapsField ]` |
| `ProjectDeployFields` | 1 | `[ (3) SmallCapsField ]` |
| `ProjectDetailHeader` | 1 | `ProjectPageHeader{ ( ?isInternalProject: InternalProjectBadge \| KitVersionBadge ), ProjectHeaderMenu{ HeaderFacts } }, Modal{ EditProjectForm }` |
| `ProjectDetailsPane` | 1 | `ArchivedLabelledList` |
| `ProjectEditModals` | 1 | `Modal{ EditProjectForm }, DangerConfirmModal` |
| `ProjectErrorsTable` | 1 | `RecordsTable{ (4) RecordsCell, RecordsCell{ Badge }, RecordsCell }` |
| `ProjectFilterBar` | 1 | — |
| `ProjectHeaderMenu` | 1 | `ActionsMenu` |
| `ProjectNameLink` | 1 | `?project.isInternal: InternalProjectBadge` |
| `ProjectNewTaskModal` | 1 | `Modal{ ( ?isInternalSide: NewInternalTaskForm \| NewTaskForm ) }` |
| `ProjectOrganisationCell` | 1 | `OrganisationBadge` |
| `ProjectOwnerCell` | 1 | — |
| `ProjectPositionField` | 1 | `PriorityField` |
| `ProjectPriorityCell` | 1 | `[ PriorityControls PriorityNumberButton ]` |
| `ProjectPulseStrip` | 1 | `[ (4) StatTile ]` |
| `ProjectRetentionPane` | 1 | `ValuationDueBadge, ArchivedFieldsPane` |
| `ProjectRow` | 1 | `ProjectTaskTally, ProjectPriorityCell{ ProjectNameLink, ProjectStatusBadge, ProjectOwnerCell, ProjectOrganisationCell, KitVersionBadge, ProjectStatusBadge, ?project.taskCount > 0: CompletionBar, ?project.isYours: ProjectActionsMenu }` |
| `ProjectStatePanel` | 1 | `DashboardPanel` |
| `ProjectSwitcher` | 1 | `FramePicker` |
| `ProjectTable` | 1 | `ProjectTableHeader, ( ?rows as row (row.id): ProjectRow \| EmptyState )` |
| `ProjectTableHeader` | 1 | — |
| `ProjectTaskTally` | 1 | `AssignedToYouNote` |
| `ProjectTypeField` | 1 | `SmallCapsField` |
| `ProjectsPageHeader` | 1 | `WorkspaceHeader` |
| `ProjectsTabs` | 1 | `TabStrip` |
| `PromoCaptionHeadline` | 1 | — |
| `PromoCaptions` | 1 | `(n) PromoCaptionHeadline` |
| `PromoChapterBar` | 1 | — |
| `PromoControls` | 1 | `LineIcon, PromoChapterBar{ LineIcon }` |
| `PromoEndCard` | 1 | `DiscoveryCallButton, LineIcon` |
| `PromoIntro` | 1 | `DiscoveryCallButton` |
| `PromoOverlay` | 1 | `PromoCaptions, ?!isReady: BrandSpinner, ?isWatching: ?clock.hasEnded: PromoEndCard, LineIcon, PromoControls` |
| `PromoPlayer` | 1 | `PromoOverlay` |
| `PromoteIdeaForm` | 1 | `FormErrorNote, Button` |
| `ProspectSearchForm` | 1 | `(2) FormField, SubmitButton` |
| `ProspectSeedFields` | 1 | — |
| `PurchaseOrderLetterhead` | 1 | — |
| `PurchaseOrderLines` | 1 | `?lines.length > 0: RecordsTable, (14) RecordsCell` |
| `PurchaseOrderParties` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `PurchaseOrderScope` | 1 | `PurchaseOrderTerms` |
| `PurchaseOrderSignatures` | 1 | — |
| `PurchaseOrderTerms` | 1 | — |
| `PutBackTaskModal` | 1 | `DangerConfirmModal` |
| `PutThroughForm` | 1 | `LineChoiceField, (3) FormField, SubmitButton` |
| `PutThroughList` | 1 | `?people.length === 0: EmptyState, SubmitButton` |
| `QuarterlyDeadlines` | 1 | — |
| `QuarterlyViewNote` | 1 | — |
| `QuoteBillingSection` | 1 | `?isBooksOn: QuoteRaiseForm` |
| `QuoteForm` | 1 | `[ (4) FormField ], (n) QuoteLineRow, Button, FormField, FormErrorNote, Button` |
| `QuoteLineRow` | 1 | `[ (9) FormField ?isVatRegistered: FormField FormField Button ]` |
| `QuoteRaiseForm` | 1 | `?isAccountNeeded: FormField, FormErrorNote, Button` |
| `QuoteSendForm` | 1 | `[ (3) FormField ], FormErrorNote, Button` |
| `QuoteSendingPanel` | 1 | `DashboardPanel{ Badge, FlashMessage, ?canSend: QuoteSendForm }` |
| `RaiseChangeButton` | 1 | `RaiseChangeModal` |
| `RaiseChangeModal` | 1 | `Modal{ NewTaskForm }` |
| `RaiseNewsStoryForm` | 1 | `(2) FormField, FormErrorNote, SubmitButton` |
| `RankControls` | 1 | `[ Button (2) Button{ ArrowIcon } Button ]` |
| `RateTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `ReachableDocuments` | 1 | `?holdings.length > 0: (n) DocumentHoldingList` |
| `ReadVatBalancesForm` | 1 | `HmrcPressForm` |
| `ReadinessList` | 1 | — |
| `ReadingOrderMoves` | 1 | `[ Button (2) Button{ ArrowIcon } ]` |
| `ReadingOrderTable` | 1 | `RecordsTable{ (6) RecordsCell, RecordsCell{ ReadingOrderMoves } }` |
| `ReadyRankingList` | 1 | `ReadyRankingRow{ TabStrip, ?isTicking: TickedLineUpBar }` |
| `ReadyRankingRow` | 1 | — |
| `RecentCallsTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `ReceptionistMinutesPanel` | 1 | `?canBuy \|\| canAssign: ?canBuy && hasPrice: Button, ?canAssign: Button, DashboardPanel, DashboardPanel{ MinuteEntriesTable }, ?canBuy && hasPrice: Modal{ BuyMinutesForm }, ?canAssign: Modal{ AssignMinutesForm }` |
| `ReconciliationMovesTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `RecordAbsenceForm` | 1 | `[ (4) FormField Button ]` |
| `RecordApproverForm` | 1 | `[ Button FormErrorNote ]` |
| `RecordApproversTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ ?canChoose && !approver.isFixed: RecordApproverForm }, RecordsCell }` |
| `RecordChaseForm` | 1 | `ChaseInvoiceTicks, [ (2) FormField ], FormField, [ (3) FormField ], Button, FormErrorNote` |
| `RecordCostForm` | 1 | `[ (3) FormField CostVatFields CostCodingFields BillFields ], FormErrorNote, Button` |
| `RecordLeadNoForm` | 1 | `(2) FormField, SubmitButton` |
| `RecordServiceCostModal` | 1 | `Modal{ ServiceChoiceFields, (3) FormField, FormErrorNote, Button }` |
| `RecordsTableHead` | 1 | `LineIcon` |
| `RecordsTableSkeleton` | 1 | — |
| `RefundCheckForm` | 1 | `MoneyField, ChoiceChips{ ?device.isUsingExactDeducted: MoneyField, MoneyField }` |
| `RefundResult` | 1 | `( ?estimate.tiedUpByUnregisteredRa…: RefundRow, (2) RefundRow, ?isOwed: RefundRow ), RefundWorkings` |
| `RefundWorkings` | 1 | `BreakdownTable, SourceLine` |
| `RegisterItemsTable` | 1 | `RecordsTable{ (7) RecordsCell }` |
| `RegisterQuotesTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `RegisterSection` | 1 | `DocumentsTable` |
| `RegisterStageTabs` | 1 | `TabStrip` |
| `ReminderChoice` | 1 | `( ?hasAskedForReminders: Button \| Button )` |
| `RenameChecklistModal` | 1 | `Modal{ SmallCapsField, FormErrorNote, SubmitButton }` |
| `RenewalForm` | 1 | `DashboardPanel{ [ FormField (2) RegisterChoiceSelect Button ] }` |
| `ReplacedDocumentsList` | 1 | `DocumentFile` |
| `ReplyForm` | 1 | `(3) FormField, Button` |
| `ReportLines` | 1 | — |
| `ReportListTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `RequestHeader` | 1 | `[ RequestStatusPill ?request.impliesVariation: Badge ?request.isCriticalPath: Badge ], PageTitle` |
| `RequestLeaveForm` | 1 | `[ (4) FormField Button ]` |
| `RequestOfficialForm` | 1 | `?formItems.length > 0: RecordsTable, (5) RecordsCell` |
| `RequestRegisterTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ [ ?request.isCriticalPath: Badge ?request.isMerged: Badge ] }, (5) RecordsCell, RecordsCell{ RequestStatusPill } }` |
| `RequestResponse` | 1 | `?responseText !== '': DashboardPanel` |
| `RequestThread` | 1 | — |
| `RequestedGoalSection` | 1 | `?canAnswer: ApproveGoalPlanForm, DesignRequestRow` |
| `ResearchTools` | 1 | `[ GoogleSearchMenu ?isResearching: CopyTextButton CopyTextButton ]` |
| `ResolveErrorForm` | 1 | `Button, FormErrorNote` |
| `ResolveSupportTaskForm` | 1 | `FormErrorNote, SubmitButton` |
| `ResultPeriodToggle` | 1 | — |
| `ReviewForm` | 1 | `DashboardPanel{ (2) FormField, Button, FormErrorNote }` |
| `ReviewModelForm` | 1 | `FormErrorNote, [ FormField SubmitButton SavedAt ]` |
| `ReviewedCallsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `ReviewedClauseItem` | 1 | — |
| `ReviseAgendaItem` | 1 | `RewordAgendaItemForm, FormErrorNote, Button` |
| `RevisionHistory` | 1 | `DashboardPanel{ (n) RevisionItem }` |
| `RevisionItem` | 1 | `(2) DocumentBadges` |
| `RewordAgendaItemForm` | 1 | `(2) FormField, FormErrorNote, Button` |
| `RewriteCloseModal` | 1 | `Button, Modal{ (2) FormField, FormErrorNote, [ Button SubmitButton ] }` |
| `RfisAcrossProjectsTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ ?rfi.impliesVariation: Badge }, (5) RecordsCell, RecordsCell{ RequestStatusPill } }` |
| `RightToWorkCheckCell` | 1 | — |
| `RightToWorkTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ RightToWorkCheckCell }, (2) RecordsCell{ Badge } }` |
| `RingingForm` | 1 | `FormField, [ (2) FormField ], (3) FormField, [ (2) FormField ], SubmitButton` |
| `SalesLeaderboardTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `SalesScoreboardTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `SalesSkillHistory` | 1 | `(n) SalesSkillVersionRow` |
| `SalesSkillPanel` | 1 | `DashboardPanel{ FormField, SubmitButton, SalesSkillHistory }` |
| `SalesSkillVersionRow` | 1 | `SubmitButton` |
| `SavedAt` | 1 | — |
| `SavedTradingRoutes` | 1 | — |
| `ScreenTools` | 1 | — |
| `SeatSettingForm` | 1 | `Button` |
| `SecondStepChoice` | 1 | `(2) SubmitButton` |
| `SecondStepCodeForm` | 1 | `SecondStepCodeField, SubmitButton, ?isEmailed: SubmitButton` |
| `SecondStepPanel` | 1 | `SubmitButton` |
| `SeenForm` | 1 | `Button, FormErrorNote` |
| `SegmentLegend` | 1 | — |
| `SelfAssessmentBillCard` | 1 | `WidgetIcon, ?plan: PaymentTimeline, BreakdownTable` |
| `SelfAssessmentSection` | 1 | `SectionHeading, [ SelfAssessmentBillCard ?paymentsOnAccount: PaymentsOnAccountCard MakingTaxDigitalCard Class2Card ]` |
| `SelfConnectedPanel` | 1 | `DashboardPanel{ (n) SelfConnectedRow }` |
| `SelfConnectedRow` | 1 | `[ (2) SubmitButton ]` |
| `SelfEmploymentFields` | 1 | `( ?form.earningType === earningTyp…: BigAmountField \| PeriodAmountField ), PeriodAmountField, ExpenseExamples, ToggleSwitch{ ?isCisSubcontractor: PeriodAmountField }` |
| `SendCisReturnForm` | 1 | `Button, FormErrorNote` |
| `SendForSignature` | 1 | `Modal{ SignerFields, (3) FormField, FormErrorNote, SubmitButton }` |
| `SendOnFields` | 1 | `(2) FormField` |
| `SendOverLimit` | 1 | `SendingOptionRow{ Button }, DangerConfirmModal` |
| `SendTestModal` | 1 | `Button, Modal{ FormField, FormErrorNote, [ Button SubmitButton ] }` |
| `SendTopNow` | 1 | `SendingOptionRow{ Button }, DangerConfirmModal` |
| `SendVatReturnForm` | 1 | `HmrcPressForm` |
| `SendingFigure` | 1 | — |
| `SendingPaceSetting` | 1 | `SendingOptionRow{ [ FormField Button ] }` |
| `SendingStrip` | 1 | `[ [ (2) SendingFigure SendingFigure{ SendingFigure } ] ?roomToLineUp > 0: Button Button ], ?isShowingOptions: MoreSendingOptions` |
| `SentFileList` | 1 | `?pageFiles.hasFiles: (n) SentFileRow` |
| `SentFileRow` | 1 | `?isOnItsWay \|\| hasFailed: LineIcon` |
| `SequenceStepNode` | 1 | `TaskReferenceLink{ ?look.isTicked: LineIcon }, TaskReferenceLink` |
| `SequenceTrack` | 1 | `(n) SequenceStepNode` |
| `ServiceCostMonthForm` | 1 | `[ FormField Button ]` |
| `ServiceCostsTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ Button }, (2) RecordsCell }` |
| `ServiceEndConfirmationCard` | 1 | `Badge, ?confirmation.email !== null && …: ServiceEndEmailPreview, ?isSent: ServiceEndExitSteps, ?isReadyToSend(confirmation): SubmitButton, ?isHeld: SubmitButton` |
| `ServiceEndConfirmationsSection` | 1 | `DashboardPanel{ SubmitButton, (n) ServiceEndConfirmationCard }` |
| `ServiceEndExitStepRow` | 1 | `( ?taken.email !== null && taken.r…: ServiceEndEmailPreview \| [ ?row.needsDetail: FormField SubmitButton ] )` |
| `ServiceEndExitSteps` | 1 | `(n) ServiceEndExitStepRow` |
| `SetPasswordModal` | 1 | `Modal{ SmallCapsField, FormErrorNote, SubmitButton }` |
| `SetServicePayerModal` | 1 | `Modal{ ServiceChoiceFields, FormErrorNote, Button }` |
| `SetUpStep` | 1 | — |
| `SharedFaultField` | 1 | — |
| `SignInLink` | 1 | — |
| `SignOffsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `SignatureForm` | 1 | `(3) FormField, FormErrorNote, SubmitButton` |
| `SignedFileView` | 1 | — |
| `SignerFields` | 1 | — |
| `SignerLine` | 1 | `?isTheirTurn: SubmitButton, FormErrorNote` |
| `SigningRequestItem` | 1 | `?isOpen: SubmitButton, FormErrorNote, (n) SignerLine` |
| `SimilarTasksNotice` | 1 | — |
| `SiteFooter` | 1 | `[ NewsletterFooterSignUp BrandWordmark ]` |
| `SiteHeader` | 1 | `[ BrandWordmark [ PortalLink DiscoveryCallButton AccountMenu ] MobileMenuButton ], ?isMobileMenuOpen: MobileNavDrawer` |
| `SiteInstructionsTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ ?instruction.needsWrittenConfirm…: Badge }, (3) RecordsCell }` |
| `SiteInstructionsView` | 1 | `PageTitle, DashboardPanel{ SiteInstructionsTable }` |
| `SiteNotesTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `SitePhotoCard` | 1 | `Badge` |
| `SitePhotoGrid` | 1 | `?photos.length > 0: (n) SitePhotoCard` |
| `SiteRegisterTable` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ ?!attendance.hasSignedOut: Badge } }` |
| `SiteWorkersTable` | 1 | `RecordsTable{ RecordsCell{ ?worker.isTakenOff: Badge } }` |
| `Skeleton` | 1 | — |
| `SkillAreaList` | 1 | — |
| `SkillSwapAdsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `SkillSwapOfferForm` | 1 | `DashboardPanel{ TradingBusinessField, FormField, Button, FormErrorNote }` |
| `SkillSwapOffersTable` | 1 | `RecordsTable{ (3) RecordsCell, ?canAccept: RecordsCell{ AcceptOfferButton } }` |
| `SkipFirmButton` | 1 | `Button, Modal{ FormField, FormErrorNote, [ (2) Button ] }` |
| `StaffDocumentForm` | 1 | `(3) FormField, Button, FormErrorNote` |
| `StaffDocumentsPanel` | 1 | `DashboardPanel{ RecordsTable{ (3) RecordsCell }, ?canAdd: StaffDocumentForm }` |
| `StaffHistoryTable` | 1 | `DashboardPanel{ RecordsTable{ (3) RecordsCell } }` |
| `StaffRegisterTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `StageChips` | 1 | — |
| `StageDots` | 1 | — |
| `StagedTaskRow` | 1 | `?task.pullRequestUrl !== '': LineIcon` |
| `StagedTasksPanel` | 1 | `HeaderFacts, DashboardPanel{ (n) StagedTaskRow }` |
| `StarlingTokenForm` | 1 | `FormField, FormErrorNote, Button` |
| `StatementBalancesPanel` | 1 | `DashboardPanel` |
| `StatementCard` | 1 | `BreakdownTable` |
| `StatementForm` | 1 | `(2) FormField, (3) MoneyField, Button` |
| `StatementGapCard` | 1 | `Button` |
| `StatementLineDescription` | 1 | — |
| `StatementLineFields` | 1 | — |
| `StatementLineMatchForm` | 1 | `[ Button FormErrorNote ]` |
| `StatementLog` | 1 | `StatementGapCard, ?logged as entry (entry.index): StatementCard` |
| `StatementSectionPanel` | 1 | `DashboardPanel{ StatementLinesTable }` |
| `StatementTotalsPanel` | 1 | `BreakdownTable, (2) Button` |
| `StatementsNextDue` | 1 | — |
| `StatementsTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `StationColumn` | 1 | — |
| `StationDomainColumn` | 1 | — |
| `StationFlowItem` | 1 | — |
| `StationMark` | 1 | — |
| `StationPanel` | 1 | `DashboardPanel{ [ (2) StationColumn{ (n) StationFlowItem } StationColumn{ StationPlaceLine } StationColumn{ StationDomainColumn } ] }` |
| `StationPlaceLine` | 1 | — |
| `StationReviewForm` | 1 | `?isNotRight: FormField, FormErrorNote, SubmitButton` |
| `StationReviewPanel` | 1 | `DashboardPanel{ StationReviewForm }` |
| `StatusBoardCard` | 1 | `?task.dueDate !== null: TaskDueDate, [ (n) PersonInitials StatusSelect ]` |
| `SteerNoteForm` | 1 | `FormField, Button` |
| `SteerNotesList` | 1 | — |
| `StoryboardFilmClip` | 1 | — |
| `StoryboardFilmControls` | 1 | `LineIcon` |
| `StoryboardFilmFrame` | 1 | `?shot !== null: ( ?shot.clip !== null: StoryboardFilmClip, StoryboardFilmWords )` |
| `StoryboardFilmMusic` | 1 | — |
| `StoryboardFilmPlayer` | 1 | `StoryboardFilmFrame, StoryboardFilmControls, ?film.musicUrl !== null: StoryboardFilmMusic` |
| `StoryboardFilmWords` | 1 | — |
| `StrategyCard` | 1 | `Badge, StrategyCardFigures` |
| `StrategyCardFigures` | 1 | — |
| `StrategyFunnelSteps` | 1 | — |
| `StrategyFunnelTiles` | 1 | `[ (6) StatTile ]` |
| `StrategyHeader` | 1 | `[ PageTitle Badge ]` |
| `StrategyLeadsTable` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ Badge }, (2) RecordsCell }` |
| `StrategyView` | 1 | `StrategyHeader, StrategyFunnelTiles, [ ( ?strategy.researchFindings.trim(…: DashboardPanel{ KeptWriting }, DashboardPanel{ KeptWriting } ) ( DashboardPanel{ ArchivedLabelledList }, DashboardPanel{ StrategyFunnelSteps } ) ], DashboardPanel{ StrategyLeadsTable }` |
| `StripeEventsToCheckTable` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ Badge }, RecordsCell, RecordsCell{ Button } }` |
| `StudentLoanFields` | 1 | `FormField` |
| `SubtaskList` | 1 | `DashboardPanel{ TaskLinkList }` |
| `SubtaskRows` | 1 | `(n) TaskListRow` |
| `SuggestDistrictsForm` | 1 | `(2) FormField` |
| `SuggestedDistrictTick` | 1 | — |
| `SuggestedDistricts` | 1 | `(n) SuggestedDistrictTick` |
| `SummariseReadyPrompt` | 1 | `?batch.length > 0: CopyTextButton` |
| `SummaryStat` | 1 | — |
| `SupplierBillsTable` | 1 | `RecordsTable{ (7) RecordsCell, RecordsCell{ BillDetailsCell } }` |
| `SupplierSettingsForm` | 1 | `[ SupplierGroupField FormField FormErrorNote Button ]` |
| `SuppliersTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `SupportTaskFacts` | 1 | `?task.resolution !== '': ProseText` |
| `SupportTaskTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `TagEmailForm` | 1 | `?taggableEmails.length > 0: (n) TagEmailRow` |
| `TagEmailRow` | 1 | `[ Button ?tracker.errorMessage !== null: FormErrorNote ]` |
| `TaggedContentTable` | 1 | `RecordsTable{ (2) RecordsCell }` |
| `TakeCisForm` | 1 | `[ FormField FormErrorNote Button ]` |
| `TakeHomeActions` | 1 | `[ (2) LineIcon ]` |
| `TakeHomeCard` | 1 | `ResultPeriodToggle, ?!isLoss: ( TakeHomeDonut, SegmentLegend ), TakeHomeNote` |
| `TakeHomeDonut` | 1 | — |
| `TakeHomeEstimatePanel` | 1 | `TakeHomePanel{ ?estimate: TakeHomeCard, TakeHomeActions, EmptyTakeHome }` |
| `TakeHomeNote` | 1 | `StatusIcon` |
| `TakeHomePageHead` | 1 | `PageMeta` |
| `TakeHomePanel` | 1 | — |
| `TakeOutPictureForm` | 1 | `FormErrorNote, Button` |
| `TapCardForm` | 1 | `?isStepping: TapCardSteps, (n) TapCardScreen, TypedBoxField, ?!hasMeeting: MeetingTimeChoice, (2) Button` |
| `TapCardScreen` | 1 | `(n) TapChoiceRow, ?typedBox !== null: TypedBoxField` |
| `TapCardSteps` | 1 | `[ (2) Button ]` |
| `TapChoiceRow` | 1 | — |
| `TaskAside` | 1 | `TaskFactsPanel, TaskComplexityPanel, TaskBranchPanel, LifecyclePanel, ConversationParticipantsPanel` |
| `TaskAttachmentsSection` | 1 | `DashboardPanel{ (n) AttachmentRow, ?errorMessage !== null: FormErrorNote }` |
| `TaskAutocompleteFact` | 1 | `TaskAutocompleteModal` |
| `TaskAutocompleteOption` | 1 | — |
| `TaskBranchForm` | 1 | `FormErrorNote, SubmitButton` |
| `TaskBranchLinks` | 1 | `( ?branchAddress === null: LineIcon \| (2) LineIcon ), ?task.pullRequestUrl !== '': LineIcon` |
| `TaskBranchPanel` | 1 | `DashboardPanel{ TaskBranchLinks, ?isEditing: TaskBranchForm }` |
| `TaskCardActions` | 1 | `[ TaskStatusChip ActionsMenu ]` |
| `TaskCardFact` | 1 | — |
| `TaskCardFacts` | 1 | `TaskCardFact{ ?hasAssignees: AssigneePills }, ?standing !== null: TaskCardFact{ TaskSequenceNote }, ?turn !== null && !isDone: TaskCardFact{ TaskTurnNote }` |
| `TaskCardFooter` | 1 | `[ TaskKindTags ?lifecycle !== null: LifecycleBadgeChip TaskProgressMeter [ ?task.dueDate !== null: TaskDueDate TaskRaisedDate ] ]` |
| `TaskCardHandle` | 1 | `[ PriorityControls PriorityNumberButton ]` |
| `TaskComplexityCount` | 1 | `FormField` |
| `TaskComplexityPanel` | 1 | `DashboardPanel{ [ (3) TaskComplexityCount ], FormErrorNote, SubmitButton }` |
| `TaskDepartmentField` | 1 | `SmallCapsField` |
| `TaskDetailHeader` | 1 | `WorkspaceHeader{ TaskKindPill }` |
| `TaskEditForm` | 1 | `(2) SmallCapsField, TaskStatusAndDueFields, TaskPlanningFields, TaskSequenceField, PriorityField, TaskGoalAndKindFields, TaskDepartmentField, TaskMoveFields, UserStoryFields, TeamPickerFieldset, FormErrorNote, SubmitButton` |
| `TaskFactsPanel` | 1 | `DashboardPanel{ PriorityMarkToggle, ?task.dueDate !== null: TaskDueDate, ?canSeeAutocomplete: TaskAutocompleteFact }` |
| `TaskFoldButton` | 1 | `?subtaskCount > 0: ChevronIcon` |
| `TaskGoalChoiceForm` | 1 | — |
| `TaskGoalModal` | 1 | `Modal{ FormErrorNote, WorkingNote, (n) TaskGoalChoiceForm }` |
| `TaskGroupHeader` | 1 | `[ ChevronIcon ?goal !== null: LineIcon ]` |
| `TaskGroupList` | 1 | `(n) TaskListRow` |
| `TaskGroupSection` | 1 | `TaskGroupHeader{ ?isOpen: TaskGroupList }` |
| `TaskGroupSections` | 1 | `(n) TaskGroupSection` |
| `TaskKindTags` | 1 | `TaskKindPill` |
| `TaskMoveFields` | 1 | `SmallCapsField, SmallCapsField` |
| `TaskOwnerField` | 1 | `SmallCapsField` |
| `TaskPageModals` | 1 | `Modal{ TaskEditForm }, Modal{ NewTaskForm }, DeleteTaskModal` |
| `TaskPlanningFields` | 1 | `[ (2) SmallCapsField ]` |
| `TaskProgressMeter` | 1 | — |
| `TaskRaisedDate` | 1 | — |
| `TaskRowModals` | 1 | `?statusTask !== null: TaskStatusModal, ?goalTask !== null: TaskGoalModal, ?priorityTask !== null: PriorityModal, ?storyPointsTask !== null: TaskStoryPointsModal, ?autocompleteTask !== null: TaskAutocompleteModal` |
| `TaskRowTitle` | 1 | `[ TaskFoldButton PriorityMarkToggle ]` |
| `TaskSequenceNote` | 1 | `TaskReferenceLink{ LineIcon }` |
| `TaskSequencePanel` | 1 | `DashboardPanel{ SequenceTrack }` |
| `TaskSheet` | 1 | `?target !== null && href !== null: Sheet, ( ?taskData === null: BrandSpinner \| TaskPage )` |
| `TaskStatusAndDueFields` | 1 | `[ (2) SmallCapsField ]` |
| `TaskStatusChip` | 1 | — |
| `TaskStatusModal` | 1 | `Modal{ FormErrorNote, WorkingNote, (n) TaskStatusOption }` |
| `TaskStatusOption` | 1 | — |
| `TaskStoryPanel` | 1 | `DashboardPanel{ ?isSupportTask: SupportTaskFacts, ?task.details !== '': ProseText }` |
| `TaskStoryPointsModal` | 1 | `Modal{ FormErrorNote, WorkingNote, (n) TaskStoryPointsOption }` |
| `TaskStoryPointsOption` | 1 | — |
| `TaskTodosPanel` | 1 | `?todos.length > 0: DashboardPanel, TodoStatusForm, TodoDeleteButton` |
| `TaskTreePanel` | 1 | `DashboardPanel{ BacklogFilterBar, TaskGroupSections }, ?longTermGroups.length > 0: DashboardPanel{ TaskGroupSections }` |
| `TaskTurnNote` | 1 | — |
| `TaskUploadZone` | 1 | — |
| `TaskWaitingNote` | 1 | `?waitedFor !== null: TaskReferenceLink` |
| `TaskWorkLeftNote` | 1 | — |
| `TaxFormsTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `TaxRegionField` | 1 | `FormField` |
| `TaxRegistrationsForm` | 1 | `DashboardPanel{ (2) FormField, Button }` |
| `TaxYearSelect` | 1 | `InlineField` |
| `TeamCalendarTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `TeamMailboxForm` | 1 | `LineChoiceField, (2) FormField, SubmitButton` |
| `TeamPickerFieldset` | 1 | — |
| `TeamSection` | 1 | `(n) TeamMemberProfile` |
| `TeamWorkFilterBar` | 1 | `(n) CountedFilterChip` |
| `TeamWorkTable` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ OwnerPicker }, RecordsCell{ Badge }, RecordsCell }` |
| `TellPayslipsPanel` | 1 | `DashboardPanel{ ?isApproved: Button }` |
| `TenderFirm` | 1 | `?entry.isProspect: Badge, ?entry.email === '': Badge` |
| `TestLabelModal` | 1 | `?isLabelled(testLabel): Badge, Button, Modal{ (2) FormField, FormErrorNote, [ Button SubmitButton ] }` |
| `TestResultsModal` | 1 | `Button, Modal{ TestResultsTable }` |
| `TestResultsTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `ThemeChoiceDot` | 1 | — |
| `TickedLineUpBar` | 1 | `?hasTicked: ( SendOnFields, Button ), Button, ?!isAllTicked: Button` |
| `TimesheetOnPhone` | 1 | `?timesheet.isUncoded: Badge, Badge` |
| `TimesheetsTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ [ ?timesheet.isFiledLate: Badge ?timesheet.isEnteredByOffice: Badge TimesheetOnPhone ] }, RecordsCell{ ?timesheet.isUncoded: Badge }, (2) RecordsCell, RecordsCell{ Badge } }` |
| `TodoActivityList` | 1 | — |
| `TodoOwnerSelect` | 1 | `FieldSaveState` |
| `TodoStatusForm` | 1 | `FieldSaveState` |
| `TodoTasksList` | 1 | — |
| `TodoTickTitle` | 1 | `[ ?isDone: LineIcon FieldSaveState ]` |
| `TodoView` | 1 | `PageTitle, Badge, DashboardPanel{ (2) ArchivedLabelledList }, DashboardPanel{ TodoTasksList }, DashboardPanel{ TodoActivityList }, DashboardPanel{ TodosTable }` |
| `ToggleSwitch` | 1 | — |
| `TradeReadyFooter` | 1 | — |
| `TradeReadyHeader` | 1 | `LanguagePicker, TabStrip` |
| `TradingAllowanceRow` | 1 | `RefundRow, SourceLine` |
| `TradingRouteNotes` | 1 | `LineIcon, DisclosureMarker` |
| `TradingRouteTiles` | 1 | — |
| `TradingRoutesCard` | 1 | `TradingRouteTiles, CompanyPayFields, ?company: CompanyWorkingDisclosure, TradingRouteNotes` |
| `TrainingRecordsTable` | 1 | `RecordsTable{ (6) RecordsCell, RecordsCell{ Badge }, RecordsCell }` |
| `TransferOwnershipForm` | 1 | `SmallCapsField, FormErrorNote, SubmitButton` |
| `TrustFactForm` | 1 | `(5) FormField, SubmitButton` |
| `TrustFactList` | 1 | `( ?facts.length === 0: EmptyState \| ?fact.hasLapsed: Badge )` |
| `UnallocatedBillsTable` | 1 | `RecordsTable{ (12) RecordsCell }` |
| `UndatedEntries` | 1 | `Badge, ?entries as entry (entry.id): CalendarEntryLink` |
| `UnjoinedProjectsPanel` | 1 | `?projects.length > 0: DashboardPanel{ RecordsTable }, (3) RecordsCell, RecordsCell{ ProjectStatusBadge }, RecordsCell{ Button }` |
| `UnpackagedScopePanels` | 1 | — |
| `UnpaidBillsDetails` | 1 | `UnpaidLinesTable, ?hasUnallocated: UnallocatedBillsTable` |
| `UnpaidLinesTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ ?line.isSplit: Badge }, (16) RecordsCell }` |
| `UsefulInformationNotes` | 1 | `( ?notes.length === 0: DashboardPanel{ EmptyState } \| (n) DashboardPanel )` |
| `UserStoryFields` | 1 | `?isUserStory: [ (3) FormField ]` |
| `UtrLetterExample` | 1 | — |
| `ValuationInvoicesPanel` | 1 | `DashboardPanel{ ValuationInvoicesTable }` |
| `ValuationInvoicesTable` | 1 | `RecordsTable{ RecordsCell{ ?invoice.isManual: Badge }, (2) RecordsCell, RecordsCell{ InvoiceStatusCell }, (3) RecordsCell }` |
| `ValuationSummaryList` | 1 | — |
| `VariationHeader` | 1 | `VariationStatusPill, PageTitle` |
| `VariationLinesTable` | 1 | `RecordsTable{ (10) RecordsCell }` |
| `VariationMessages` | 1 | — |
| `VariationRegisterTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ VariationRequestLink }, RecordsCell{ VariationStatusPill }, (3) RecordsCell }` |
| `VariationRequestLink` | 1 | — |
| `VatBoxesTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `VatLiabilitiesTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `VatObligationsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `VatPaymentsTable` | 1 | `RecordsTable{ (2) RecordsCell }` |
| `VerifySubcontractorForm` | 1 | `[ (4) FormField ?isPartnership: (2) FormField FormErrorNote Button ]` |
| `VideoDetailsChange` | 1 | `Modal{ (2) FormField, FormErrorNote, SubmitButton }` |
| `VideoLibrary` | 1 | `( ?sections.length === 0: VideoLibraryEmpty \| ( ?watching !== null: VideoTheatre, (n) VideoLine ) )` |
| `VideoLibraryEmpty` | 1 | — |
| `VideoLibraryTabs` | 1 | `TabStrip` |
| `VideoLine` | 1 | `(n) VideoStop` |
| `VideoPoster` | 1 | — |
| `VideoRoute` | 1 | `(n) VideoRouteStop` |
| `VideoRouteStop` | 1 | — |
| `VideoStop` | 1 | `VideoPoster` |
| `VideoTheatre` | 1 | `VideoDetailsChange, VideoRoute` |
| `ViewJourneyMarks` | 1 | `( ?journeys.length === 0: Badge \| (n) JourneySwatch )` |
| `ViewJourneys` | 1 | `(n) JourneySwatch` |
| `ViewPanel` | 1 | `DashboardPanel{ RaiseChangeButton, Wireframe, ViewJourneys, ?mcpMap !== null: ScreenTools }` |
| `ViewReachedFrom` | 1 | — |
| `WaitingGroupSection` | 1 | `(n) WaitingPanelTable` |
| `WaitingOnYouList` | 1 | `(n) WaitingTaskRow` |
| `WaitingPanelTable` | 1 | `DashboardPanel{ RecordsTable{ (3) RecordsCell, ?panel.canMarkSeen: RecordsCell{ SeenForm } }, ?canSeeEverything: SeenForm }` |
| `WaitingTaskRow` | 1 | — |
| `WatchListSuggestionLine` | 1 | — |
| `WatchListSuggestionsForm` | 1 | `(n) WatchListSuggestionLine, FormErrorNote, SubmitButton` |
| `WatchedThingCells` | 1 | `(4) RecordsCell, ?canKeep: RecordsCell{ Button }` |
| `WaysBackInPanel` | 1 | `SubmitButton` |
| `WeekEntriesTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `WeekPlannerTable` | 1 | `RecordsTable{ RecordsCell{ (n) Badge }, RecordsCell, (n) RecordsCell{ Badge }, (3) RecordsCell }` |
| `WeekPlannerTotals` | 1 | `[ (3) StatTile ]` |
| `WeeklyCashflowAccuracyPanel` | 1 | `DashboardPanel{ TabStrip, WeeklyCashflowAccuracyTable }` |
| `WeeklyCashflowAccuracyTable` | 1 | `RecordsTable{ (8) RecordsCell }` |
| `WeeklyCashflowAsAtPicker` | 1 | `FormField` |
| `WeeklyCashflowGridTable` | 1 | `RecordsTable{ RecordsCell, (n) RecordsCell }` |
| `WhatIfCard` | 1 | `WidgetIcon` |
| `WhatWeDoSection` | 1 | `(n) OfferStepCard, [ DiscoveryCallButton BrandWordmark ]` |
| `WhatWeHaveBuiltSection` | 1 | `(n) BuiltProductCard` |
| `Wireframe` | 1 | `WireframeNode` |
| `WireframeNode` | 1 | `?depth <= deepestDrawn: (n) ( ?isContainer: (n) Self \| WireframeShape )` |
| `WireframeShape` | 1 | — |
| `WithdrawnAgendaItems` | 1 | — |
| `WorkOrderGroupCells` | 1 | `(7) RecordsCell` |
| `WorkOrderGroupsTable` | 1 | `RecordsTable{ WorkOrderGroupCells{ ?openKeys.has(group.key): WorkOrderLinesTable, WorkOrderGroupsTotal } }` |
| `WorkOrderGroupsTotal` | 1 | `(7) RecordsCell` |
| `WorkOrderLinesTable` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ ?listing !== undefined: OrderStatusBadges }, (2) RecordsCell }` |
| `WorkOrdersSummary` | 1 | — |
| `WorkerRegistryTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ ?worker.isSoleTrader: Badge }, (2) RecordsCell, RecordsCell{ Badge } }` |
| `WorkflowMapLegend` | 1 | `(n) LegendSample` |
| `WorkflowMapTablePane` | 1 | `MapWorkflowsTable, MapChangesTable, MapProductsTable, PeopleInTheLoopTable, MapQuestionsTable, DashboardPanel` |
| `WorkingWeekdaysField` | 1 | — |
| `WorkstationActionsTable` | 1 | `RecordsTable{ (4) RecordsCell, RecordsCell{ Badge }, RecordsCell }` |
| `WriteChaserForm` | 1 | `ChaseInvoiceTicks, (4) FormField, Button, FormErrorNote` |
| `WriteMinutesForm` | 1 | `FormField, FormErrorNote, Button` |
| `YearComparisonCard` | 1 | — |
| `+error` | 0 | `PageTitle, ?!isNotFound: FormErrorNote` |
| `+layout` | 0 | `?slowNavigation.isShowingSkeleton: PageSkeleton, ?isFramed: PortalFrame, ?!isFramed && !isArchive: ( NavigationProgressLine, ?isPortal: PortalHeader, ?!isPortal: SiteHeader, SiteFooter ), NoticeTray` |
| `+page` | 0 | `PageMeta, HeroSection, (2) HomePointsSection, WhatWeDoSection, BuiltForSection, TeamSection, DiscoveryCallSection` |
| `ProgrammeExtensionRow` | 0 | `RequestStatusPill, ProgrammeTodayLine` |
| `ProgrammeTaskRow` | 0 | `[ ?hasSlipped: Badge (n) Badge ], ?dependencies.length > 0: (n) Badge, ProgrammeTodayLine, (n) ProgrammePushBar` |
| `ProgrammeVariationRow` | 0 | `VariationStatusPill, ProgrammeTodayLine, (n) ProgrammePushBar` |
