# Site definition

Written on 2026-12-12 from the views themselves — by the widget identification or the code quality check, never by hand, so it is never stale. Each route is what a user sees there, in the widget notation; each component of the site is defined the same way.

**135 routes, 1040 components of the site, 14 catalogue widgets.** 923 widget usages and 0 pieces of markup written by hand where a widget should be, in 0 views; 0 content widgets draw their own box.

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
ClientHeader=( LineIcon, PageTitle, ClientPremises=( ?listedPage !== '': ListedWebsite ), ClientBroughtInByForm=( FormField{ BroughtInBySelect }, FieldSaveState=( [ ?tracker.isSaving: WorkingSpinner ?tracker.isSaved: SavedTick ], FormErrorNote ) ) ), LeadTabs=( TabStrip ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ?data.organisationId === null: OpenLeadOrganisationButton=( QuietActionButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ), FormErrorNote=( ?message !== null: StatusIcon ) ) ), CompanyJobAdverts=( FindJobAdvertsButton=( Modal{ AskClaudeToFindJobAdverts=( CopyTextButton ) } ), (n) JobAdvertRow ), CompanyProfileForm=( FormErrorNote=( ?message !== null: StatusIcon ), FormField, [ FormField CompanyPlaceFields=( (2) FormField ) FormField CompanyScaleFields=( (2) FormField ) ], CompanyNarrativeFields=( (2) FormField ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), ClientPeopleSection=( ClientPeopleActions=( ?canImportOfficers: SubmitButton=( ButtonState ) ), (n) PersonCard=( ?canInvite: SubmitButton=( ButtonState ), PersonFacts=( WarmthPill ), PersonLinkList=( [ (n) PersonLinkChip EmptyState ], SubmitButton ), PersonNoteTimeline=( ProseText, SubmitButton ) ), Modal{ NewContactForm=( (4) FormField, SubmitButton=( ButtonState ) ) }, Modal{ ClientSetUpForm=( (2) FormField, SubmitButton=( ButtonState ) ) }, Modal{ ?personBeingEdited !== null: PersonFieldsForm=( FormErrorNote=( ?message !== null: StatusIcon ), [ FormField ?contactId !== null: FormField (2) FormField PersonProfileFields=( (5) FormField ) ], SubmitButton=( ButtonState ) ) }, Modal{ ?personToApproach !== null: AskClaudeToDraftApproach=( CopyTextButton ) } ), NetworkSection=( ?connection.captureId !== null: CaptureSourceLink, ?route !== undefined: WarmestRouteSection=( ( (n) LineIcon, LineIcon ) ) ), CapturesSection, LeadConversationsSection=( LeadConversationTable=( RecordsTable{ (6) RecordsCell } ), Modal{ LeadConversationForm=( (6) FormField, SubmitButton=( ButtonState ) ) }, Modal{ ?conversationBeingRead !== null: LeadConversationRead } ), PreOnboardingSection=( ?hasReplied: (n) PreOnboardingReplyPanel=( DashboardPanel{ Badge, ?invitation.answeredAt !== null: PreOnboardingAnswersList } ) ), LeadFirstTermsSection=( ?isShown: DashboardPanel, ?address !== null: FirstTermsLinkField=( FormField ), ?canMakeLink: MakeFirstTermsLinkButton=( QuietActionButton=( ButtonState, FormErrorNote ) ) ), FiledEmailsSection=( RecordsTable{ FiledEmailCells=( (4) RecordsCell, RecordsCell{ Button } ) } ), ClientGroupSection=( ?children.length > 0: StagePill, ?children.length === 0 && parent…: GroupUnderForm=( SubmitButton=( ButtonState ) ) ), ClientProjectsSection=( ClientProjectList, Modal{ AssignProjectForm=( FormField, (2) FormField, SubmitButton=( ButtonState ) ) } ), ClientContinuityCopySection=( [ (3) FormField ], SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), ClientSupportSection=( SupportTaskTable=( RecordsTable{ (4) RecordsCell } ) ), ClientObservations=( ?observations.length > 0: (n) ObservationRow ), ClientEventLedger=( EmptyState ), ClientDeletion=( DangerConfirmModal=( DangerConfirmForm=( FormErrorNote, SubmitButton ) ) )
```

### `/[register=salesRegister]/[clientId]/brain`
`src/routes/[register=salesRegister]/[clientId]/brain/+page.svelte`

```
LeadWorkspaceHeader=( WorkspaceHeader{ LeadTabs=( TabStrip ) } ), ( ?organisationId === null || brai…: NoLeadOrganisation=( EmptyState, [ OpenLeadOrganisationButton=( QuietActionButton=( ButtonState, FormErrorNote ) ) CopyTextButton ] ) | BusinessBrainBody=( TabStrip, DashboardPanel{ ( ?shownTab === businessBrainTabKe…: ( BusinessBrainDrawn=( BrainConstellation=( ?hasNeurons: ConstellationOverlays ) ), BusinessBrainQuestionRecordLinks ) | ?shownTab === businessBrainTabKe…: BusinessBrainFilesTable=( RecordsTable{ RecordsCell, RecordsCell{ ( ?file.isNamedByPage: Badge | Badge ) }, (2) RecordsCell } ) | ?shownTab === businessBrainTabKe…: BusinessBrainPagesTable=( RecordsTable{ (3) RecordsCell } ) ) } ) )
```

### `/[register=salesRegister]/[clientId]/brand-kit`
`src/routes/[register=salesRegister]/[clientId]/brand-kit/+page.svelte`

```
LeadWorkspaceHeader=( WorkspaceHeader{ LeadTabs=( TabStrip ) } ), ( ?kit === null: NoLeadOrganisation=( EmptyState, [ OpenLeadOrganisationButton=( QuietActionButton=( ButtonState, FormErrorNote ) ) CopyTextButton ] ) | BrandKitPanels=( DashboardPanel{ BrandSwatches=( BrandDecisionNote ) }, (2) DashboardPanel{ BrandKitList=( BrandDecisionNote ) }, DashboardPanel{ BrandChannelTable=( RecordsTable{ (5) RecordsCell } ) }, (4) DashboardPanel{ BrandKitList=( BrandDecisionNote ) } ) )
```

### `/[register=salesRegister]/[clientId]/domain`
`src/routes/[register=salesRegister]/[clientId]/domain/+page.svelte`

```
LeadWorkspaceHeader=( WorkspaceHeader{ LeadTabs=( TabStrip ) } ), ( ?organisation === null || readin…: NoLeadOrganisation=( EmptyState, [ OpenLeadOrganisationButton=( QuietActionButton=( ButtonState, FormErrorNote ) ) CopyTextButton ] ) | OrganisationDomainBody=( ( ?!isBrainOpen: EmptyState | ?domain === null: EmptyState ), TabStrip, ( ?shownTab === domainTabKeys.map: DomainMapPane=( DomainExplorer=( DomainDiagramKey, DomainMap, ( ?chosenEntity === undefined: EmptyState | EntityPanel ) ), DashboardPanel{ DomainAreasTable=( RecordsTable{ (3) RecordsCell } ) }, DashboardPanel{ DomainAreaRelationshipsTable=( RecordsTable{ (4) RecordsCell } ) } ) | ?shownTab === domainTabKeys.thin…: DomainThingsPane=( DashboardPanel{ DomainThingsTable=( RecordsTable{ (5) RecordsCell } ) }, ?openedThing !== undefined && th…: DomainThingPanels=( DashboardPanel{ DomainThingFacts, ?isEvent: DomainEventFacts }, ( ?isGroup: DashboardPanel{ DomainGroupMembersTable } | ?hasLifecycle: DashboardPanel{ DomainThingLifecycleTable } ), DashboardPanel{ DomainThingExamplesTable }, DashboardPanel{ DomainThingFieldsTable }, DashboardPanel{ DomainRulesTable }, DashboardPanel{ DomainThingStationsTable }, DashboardPanel{ DomainThingSourcesTable } ) ) | ?shownTab === domainTabKeys.rules: DashboardPanel{ DomainRulesTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ DomainRulePlaces }, RecordsCell } ) } | ?shownTab === domainTabKeys.ques…: DashboardPanel{ DomainQuestionsTable=( RecordsTable{ (4) RecordsCell } ) } | DashboardPanel{ DomainWordsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ DomainWordNames }, (3) RecordsCell } ) } ) ) )
```

### `/[register=salesRegister]/[clientId]/quote`
`src/routes/[register=salesRegister]/[clientId]/quote/+page.svelte`

```
PrintOnPaper{ LeadWorkspaceHeader=( WorkspaceHeader{ LeadTabs=( TabStrip ) } ){ ?quote !== null: Button }, ( ?quote === null: NoLeadQuote=( EmptyState, CopyTextButton ) | LeadQuoteVersions ), DashboardPanel{ LeadQuoteDocument=( LeadQuoteLinesTable=( RecordsTable{ (4) RecordsCell } ), LeadQuoteTotals ) } }
```

### `/[register=salesRegister]/[clientId]/workflow-map`
`src/routes/[register=salesRegister]/[clientId]/workflow-map/+page.svelte`

```
LeadWorkspaceHeader=( WorkspaceHeader{ LeadTabs=( TabStrip ) } ), ( ?!hasOrganisation: NoLeadOrganisation=( EmptyState, [ OpenLeadOrganisationButton=( QuietActionButton=( ButtonState, FormErrorNote ) ) CopyTextButton ] ) | ?maps === null || openingStage =…: EmptyState | WorkflowMapView=( ?tabs !== null: TabStrip, ( ?shownStage !== null && shownLin…: ( WorkflowMapPanel=( DashboardPanel{ LineMap, WorkflowMapLegend=( (n) LegendSample ) } ), ?details !== null: StationPanel=( DashboardPanel{ [ (2) StationColumn{ (n) StationFlowItem } StationColumn{ StationPlaceLine } StationColumn{ StationDomainColumn } ] } ) ) | WorkflowMapTablePane=( MapChangesTable=( RecordsTable{ (5) RecordsCell } ), MapProductsTable=( RecordsTable{ (4) RecordsCell } ), PeopleInTheLoopTable=( RecordsTable{ (4) RecordsCell } ), MapQuestionsTable=( RecordsTable{ (4) RecordsCell } ), DashboardPanel ) ) ) )
```

### `/about`
`src/routes/about/+page.svelte`

```
PageMeta, AboutStorySection, AboutTeamSection=( (n) TeamMemberProfile ), DiscoveryCallSection=( DiscoveryCallButton=( ?hasCalendarIcon: LineIcon, LineIcon ) )
```

### `/account`
`src/routes/account/+page.svelte`

```
[ PageTitle SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ], FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), Modal{ DisplayNameForm=( SmallCapsField=( FormField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) }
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
PageTitle, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), BuildModelsPanel=( ReviewModelForm=( FormErrorNote=( ?message !== null: StatusIcon ), [ FormField SubmitButton=( ButtonState ) SavedAt ] ), (n) BuildModelRow=( [ (2) PointsSelect=( InlineField ) SubmitButton=( ButtonState ) ], FormErrorNote=( ?message !== null: StatusIcon ) ), BuildModelRow=( [ (2) PointsSelect=( InlineField ) SubmitButton=( ButtonState ) ], FormErrorNote=( ?message !== null: StatusIcon ) ) ), (n) AdminUserRow=( AdminActionsMenu=( ActionsMenu{ (3) AdminMenuAction=( ?tracker.isSaving: WorkingSpinner, FormErrorNote ), ?!user.isAdmin: AdminMenuAction=( ?tracker.isSaving: WorkingSpinner, FormErrorNote ) }, SetPasswordModal=( Modal{ SmallCapsField, FormErrorNote, SubmitButton } ) ) )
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

### `/admin/stripe-payments`
`src/routes/admin/stripe-payments/+page.svelte`

```
PageTitle, DashboardPanel{ StripeEventsToCheckTable=( RecordsTable{ (3) RecordsCell, RecordsCell{ Badge }, RecordsCell, RecordsCell{ Button } } ) }
```

### `/admin/trust-facts`
`src/routes/admin/trust-facts/+page.svelte`

```
PageTitle, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), DashboardPanel{ TrustFactList=( ( ?facts.length === 0: EmptyState | ?fact.hasLapsed: Badge ) ) }, DashboardPanel{ TrustFactForm=( (5) FormField, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) }
```

### `/approach/meet/[token]`
`src/routes/approach/meet/[token]/+page.svelte`

```
PageTitle, ( FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), (n) PreOnboardingQuestionFields=( (n) AnswerFieldInput=( FormField ) ), MeetingTimeChoice=( FormField{ (n) MeetingDayOptions } ), Button )
```

### `/approach/stop/[token]`
`src/routes/approach/stop/[token]/+page.svelte`

```
PageTitle, Button
```

### `/auth/confirm`
`src/routes/auth/confirm/+page.svelte`

```
PageTitle
```

### `/case-study`
`src/routes/case-study/+page.svelte`

```
PageMeta, CaseStudyIntroSection, (n) CaseStudyBusinessSection=( CaseStudyOutcomes ), PortalScreensSection=( (n) PortalScreenCard ), CaseStudyMethodSection, DiscoveryCallSection=( DiscoveryCallButton=( ?hasCalendarIcon: LineIcon, LineIcon ) )
```

### `/clients`
`src/routes/clients/+page.svelte`

```
SalesRegisterPage=( WorkspaceHeader, SalesSearchBox=( SubmitButton=( ButtonState ) ), RegisterStageTabs=( TabStrip ), ?reading.isPitchOnly: PitchStepTabs=( TabStrip ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ( ?clients.length === 0: EmptyState | ClientTable=( (n) ClientRow=( [ ?isWebsitePitch(client.stage, we…: Badge StagePill ClientRowActions ] ) ) ) )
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
LineIcon, PageTitle, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ?card !== null: DashboardPanel{ FirmCardView=( ResearchTools=( [ GoogleSearchMenu ?isResearching: CopyTextButton CopyTextButton ] ), TabStrip, ( ?selectedKey === cardTabKeys.ema…: CardEmail=( ?approach === null: AddAnythingBox=( (2) FormField, Button, FormErrorNote ), ChangeAddressModal=( Button, Modal{ FormField, FormErrorNote, [ Button SubmitButton ] } ) ) | ?selectedKey === cardTabKeys.dis…: CardDiscussion=( (n) DiscussionEntry, ?canPost: ( FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) ) ) | ?selectedKey === cardTabKeys.fin…: CardFinancials=( SummaryPoints ) | ?selectedKey === cardTabKeys.sum…: CardSummary=( ( ?hasSummary: SummaryPoints | ?isResearched: CopyTextButton ) ) | ?selectedKey === cardTabKeys.ref…: CardFindings=( CardFinding=( Button, FindingModal ), EmptyState, WarmestRouteSection=( ( (n) LineIcon, LineIcon ) ) ) | ?selectedKey === cardTabKeys.cha…: ChangesTable=( RecordsTable{ (3) RecordsCell } ) | CardPeopleAndNotes=( [ ( CardPeople, CardLinks=( Button, [ FormField Button ] ) ) CardContext=( ?hasBox: AddAnythingBox ) ], ?hasHistory: [ CardHistory ?awaitingReply !== null: ReplyForm=( (3) FormField, Button ) ] ) ) ) }, FirmActions=( [ ?isReady: Button ?canSkip: SkipFirmButton=( Button, Modal{ FormField, FormErrorNote=( ?message !== null: StatusIcon ), [ (2) Button ] } ) ] ), DashboardPanel{ PickedFirmDirectorsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ ?held === null: Button } } ) }
```

### `/clients/pipeline`
`src/routes/clients/pipeline/+page.svelte`

```
[ PageTitle SalesSearchBox=( SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) PickMoreProspectsForm=( Button ) ], FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), DashboardPanel{ ?narrowing !== null: PickedFromNote, StageChips, ?isReadyStage: SendingStrip=( [ [ SendingFigure SendingFigure{ SendingFigure } ] ?roomToLineUp > 0: Button Button ], ?isShowingOptions: MoreSendingOptions=( ?goingToday > 0: SendTopNow=( SendingOptionRow{ Button }, DangerConfirmModal ), ?readyCount > roomToday: SendOverLimit=( SendingOptionRow{ Button }, DangerConfirmModal ), AutomaticSendingSwitch=( SendingOptionRow{ ?isAdmin && isAutomatic: Button, ?isAdmin && !isAutomatic: Button }, DangerConfirmModal ) ) ), SummariseReadyPrompt=( ?batch.length > 0: CopyTextButton ), ?isResearchingStage: BatchResearchPrompt=( ?batchCount > 0: CopyTextButton ), ?isReadyStage || isResearchingSt…: PipelineFilters=( ?isFitShown || isCashShown: ?isFitShown: (n) CountedFilterChip, ?isCashShown: (n) CountedFilterChip ), ( ?stageRows.length === 0: EmptyState | ?rows.length === 0: EmptyState | ( ( ?isRankedList: ReadyRankingList=( ReadyRankingRow{ TabStrip, ?isTicking: TickedLineUpBar=( ?hasTicked: Button, Button, ?!isAllTicked: Button ) } ) | PipelineFirmList ), PipelineReadingPanel=( ( ?card === null: EmptyState | ( [ CardTitle=( ?status !== null: Badge ) ?stepping !== null: FirmStepper=( [ ?previousHref === null: LineIcon LineIcon ?nextHref === null: LineIcon LineIcon ] ) ], ?ranking !== null: RankControls=( [ Button (2) Button{ ArrowIcon=( LineIcon ) } Button ] ), ?card.summary !== null: CardFit=( Badge ), FirmCardView=( ResearchTools=( [ GoogleSearchMenu ?isResearching: CopyTextButton CopyTextButton ] ), TabStrip, ( ?selectedKey === cardTabKeys.ema…: CardEmail=( ?approach === null: AddAnythingBox, ChangeAddressModal ) | ?selectedKey === cardTabKeys.dis…: CardDiscussion=( (n) DiscussionEntry, ?canPost: ( FormField, Button, FormErrorNote ) ) | ?selectedKey === cardTabKeys.fin…: CardFinancials=( SummaryPoints ) | ?selectedKey === cardTabKeys.sum…: CardSummary=( ( ?hasSummary: SummaryPoints | ?isResearched: CopyTextButton ) ) | ?selectedKey === cardTabKeys.ref…: CardFindings=( CardFinding, EmptyState, WarmestRouteSection ) | ?selectedKey === cardTabKeys.cha…: ChangesTable=( RecordsTable{ (3) RecordsCell } ) | CardPeopleAndNotes=( [ ( CardPeople, CardLinks ) CardContext ], ?hasHistory: [ CardHistory ?awaitingReply !== null: ReplyForm ] ) ) ) ) ), ?ranking !== null: LineUpControls=( [ ?isLinedUp: Button Button ] ), FirmActions=( [ ?isReady: Button ?canSkip: SkipFirmButton=( Button, Modal{ FormField, FormErrorNote, [ (2) Button ] } ) ] ) ) ) ) }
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

### `/leads`
`src/routes/leads/+page.svelte`

```
SalesRegisterPage=( WorkspaceHeader, SalesSearchBox=( SubmitButton=( ButtonState ) ), RegisterStageTabs=( TabStrip ), ?reading.isPitchOnly: PitchStepTabs=( TabStrip ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ( ?clients.length === 0: EmptyState | ClientTable=( (n) ClientRow=( [ ?isWebsitePitch(client.stage, we…: Badge StagePill ClientRowActions ] ) ) ) ){ ?followUpsDue.length > 0: FollowUpsPanel=( DashboardPanel{ (n) FollowUpRow } ), AddLeadForm=( ( ?leadKind === leadKinds.person: AddPersonForm=( SubmitButton=( ButtonState ) ) | ( BroughtInBySelect, SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) ) ) }
```

### `/links`
`src/routes/links/+page.svelte`

```
PageMeta, LinkPageProfile=( BrandWordmark, PageTitle ), LinkPageLinkList=( (n) LineIcon, LineIcon, EmptyState )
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
[ PageTitle ?hasUnread: MarkAllReadForm=( SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) ], (n) NotificationRow=( SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) )
```

### `/oauth/authorize`
`src/routes/oauth/authorize/+page.svelte`

```
PageTitle, [ (2) SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ]
```

### `/organisations`
`src/routes/organisations/+page.svelte`

```
OrganisationsPageHeader=( WorkspaceHeader ){ FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ( ?organisations.length === 0: EmptyState | OrganisationRegister=( (n) OrganisationRow ) ), Modal{ NewOrganisationForm=( OrganisationDetailsFields=( FormField, (n) OrganisationDetailInput=( FormField ) ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) } }
```

### `/organisations/[organisationId=uuid]`
`src/routes/organisations/[organisationId=uuid]/+page.svelte`

```
WorkspaceHeader, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), OrganisationOverviewTabs=( TabStrip, ( ?shownTab === organisationOvervi…: OrganisationPeoplePanel=( ?canManage: Button, DashboardPanel{ RecordsTable{ OrganisationMemberCells=( RecordsCell{ PersonLine }, RecordsCell{ Badge }, RecordsCell, ?canManage: RecordsCell{ Button }, Button ) } }, ?accountClosures.length > 0: AccountClosuresSection=( DashboardPanel{ (n) AccountClosureCard } ), Modal{ InviteMemberForm=( SmallCapsField, FormErrorNote, SubmitButton ) }, ?memberAwaitingRemoval !== null: DangerConfirmModal=( DangerConfirmForm ) ) | ?shownTab === organisationOvervi…: OrganisationDetailsPanel=( ?canManage: Button, [ (n) DashboardPanel{ OrganisationDetailList } OrganisationConnectorPanel=( DashboardPanel{ CopyTextButton } ) ], Modal{ OrganisationDetailsForm=( OrganisationDetailsFields, FormErrorNote, SubmitButton ) } ) | ?shownTab === organisationOvervi…: OrganisationModulesPanel=( DashboardPanel{ RecordsTable{ OrganisationModuleCells=( RecordsCell, RecordsCell{ Badge }, ?canSwitch: RecordsCell{ Button } ) } } ) | ?shownTab === organisationOvervi…: OrganisationDirectorsPanel=( ?canNameAnother: Button, DashboardPanel{ RecordsTable{ OrganisationDirectorCells=( RecordsCell{ PersonLine }, RecordsCell, ?canName: RecordsCell{ ?director.accountId !== null: Button } ) } }, Modal{ NameDirectorForm=( FormField, FormErrorNote, SubmitButton ) } ) | ?shownTab === organisationOvervi…: OrganisationBillingPanel=( Button, ( ?billing.schedules as schedule (…: BillingScheduleSection=( DashboardPanel{ BillingScheduleMenu, BillingScheduleLinesTable } ) | EmptyState ), ?billing.azureCost !== null: BilledAzureCostSection=( DashboardPanel{ [ ?hasReading && azureCost.isHalfO…: Badge Badge ] } ), ?serviceEnding !== null && hasSe…: ServiceEndConfirmationsSection=( DashboardPanel{ SubmitButton, (n) ServiceEndConfirmationCard } ), BilledInvoicesTable=( DashboardPanel{ RecordsTable{ (4) RecordsCell, RecordsCell{ Badge }, RecordsCell } } ), ?openForm !== null: Modal{ BillingScheduleForm=( BillingScheduleSettingsFields, BillingScheduleLineRows, FormErrorNote, SubmitButton ) } ) | ?shownTab === organisationOvervi…: OrganisationDataPanel=( Button, DashboardPanel, DashboardPanel{ RecordsTable{ OrganisationExportCells=( RecordsCell, RecordsCell{ PersonLine }, RecordsCell ) } } ) ) ), DangerConfirmModal=( DangerConfirmForm=( FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) )
```

### `/organisations/[organisationId=uuid]/boardroom`
`src/routes/organisations/[organisationId=uuid]/boardroom/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ BoardMeetingsTable=( RecordsTable{ MeetingStageBadge=( Badge ) } ) }, CallMeetingPanel=( DashboardPanel{ [ (2) FormField ], FormField, (n) AgendaItemFields=( FormField, [ FormField ?canRemove: Button ] ), [ (2) Button ] } )
```

### `/organisations/[organisationId=uuid]/boardroom/[meetingId]`
`src/routes/organisations/[organisationId=uuid]/boardroom/[meetingId]/+page.svelte`

```
WorkspaceHeader{ MeetingStageBadge=( Badge ) }, ?minutes.isClosed: MeetingMinutesPanel=( DashboardPanel{ ?minutes.latestVersion !== null: Badge, CopyTextButton, ?minutes.canAnswer && minutes.la…: MinutesAnswerForm=( FormField, [ (2) Button ] ), (n) MinutesVersionEntry=( ?answers.length > 0: (n) MinutesAnswerEntry=( DirectorAnswerEntry ) ) } ), MeetingAgendaPanel=( DashboardPanel{ (n) AgendaItemEntry=( [ Badge ?item.isAnyOtherBusiness: Badge ], ?papers.length > 0: (n) BoardPaperEntry, AgendaItemBriefing=( ?ownBrief !== null: OwnBriefSummary, ?briefing.canBrief: BoardBriefForm ), ItemRoomTalk=( ?badge !== null: Badge, ?said.length > 0: (n) BoardContributionEntry ), ?item.held !== null: HeldPieceCard=( [ (2) Button ] ), ?item.decision !== null: ItemDecision=( Badge, ?answers.length > 0: (n) DecisionAnswerEntry, ?decision.canAnswer: DecisionAnswerForm ), ItemActions=( ?entries.length > 0 || actions.c…: ( ?entries.length > 0: (n) BoardActionEntry, ?actions.canRaiseAgain: Button ), ?actions.canRecord: BoardActionForm ) ), ?withdrawnTitles.length > 0: WithdrawnAgendaItems } ), ?close.canClose: MeetingClosePanel=( DashboardPanel{ Button } ), ?meeting.ownClaude !== null: OwnClaudePanel=( DashboardPanel{ [ Badge ?ownClaude.isAskingFirst: Badge ], ?ownClaude.canChange: ( [ (2) SeatSettingForm=( Button ) ], SteerNoteForm=( FormField, Button ) ), SteerNotesList } ), MeetingFactsPanel=( DashboardPanel )
```

### `/organisations/[organisationId=uuid]/books`
`src/routes/organisations/[organisationId=uuid]/books/+page.svelte`

```
WorkspaceHeader, ?tabs.length > 0: TabStrip, BooksPeriodForm=( Button ), BooksClosingForm=( Button ), FinalisePeriodForm=( [ (2) FormField Button ] ), DashboardPanel{ ?shownStatement !== undefined: StatementTable=( RecordsTable{ RecordsCell, StatementFigureCell=( RecordsCell ) } ) }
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
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ ChaseStandingsTable=( RecordsTable{ (5) RecordsCell, RecordsCell{ ChaseHoldForm=( ?hold === null: [ Button FormErrorNote=( ?message !== null: StatusIcon ) ], Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } } ) }, DashboardPanel{ ChaserList=( ?hasChasers: (n) ChaserCard=( [ (2) Button ], FormErrorNote=( ?message !== null: StatusIcon ) ) ) }, ?hasDebts: ( DashboardPanel{ WriteChaserForm=( ChaseInvoiceTicks, (4) FormField, Button, FormErrorNote=( ?message !== null: StatusIcon ) ) }, DashboardPanel{ RecordChaseForm=( ChaseInvoiceTicks, [ (2) FormField ], FormField, [ (3) FormField ], Button, FormErrorNote=( ?message !== null: StatusIcon ) ) } ), DashboardPanel{ ChasesTable=( RecordsTable{ RecordsCell, ?customerNameOf !== null: RecordsCell, (7) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/approvals`
`src/routes/organisations/[organisationId=uuid]/books/approvals/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), AwaitingApprovalPanel=( DashboardPanel{ (2) AwaitingApprovalList=( ?canApprove: ApprovalDecisionForms=( BooksPressButton, FormField, FormErrorNote, Button ) ) } ), DashboardPanel{ RecordApproversTable=( RecordsTable{ RecordsCell, RecordsCell{ ?canChoose && !approver.isFixed: RecordApproverForm=( [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) }, RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/bank`
`src/routes/organisations/[organisationId=uuid]/books/bank/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ BankFeedPanel=( Badge, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), ?canManage: ( StarlingTokenForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ), ?standing.isConnected: Button ) ) }, TabStrip, DashboardPanel{ BankLinesTable=( RecordsTable{ (3) RecordsCell, (3) StatementFigureCell=( RecordsCell ), RecordsCell, RecordsCell{ ?!line.isMatched: BankLineMatchCell=( Button, BankLineMatchModal=( Modal{ ( ?isMoneyIn: BankLineInvoiceField | BankLineCostFields ), FormErrorNote, Button } ) ) } } ) }
```

### `/organisations/[organisationId=uuid]/books/cashflow`
`src/routes/organisations/[organisationId=uuid]/books/cashflow/+page.svelte`

```
WorkspaceHeader{ Button }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ CostCentreFilter=( [ FormField Button ] ), CashflowWeeksTable=( RecordsTable{ RecordsCell, (n) RecordsCell, (3) RecordsCell } ) }, DashboardPanel{ ForecastAgainstActualTable=( RecordsTable{ (6) RecordsCell } ) }, DashboardPanel{ CashflowForecastTable=( RecordsTable{ (5) RecordsCell } ) }, DashboardPanel{ CostProjectionTable=( RecordsTable{ (6) RecordsCell } ) }, DashboardPanel{ CashflowItemsTable=( RecordsTable{ (6) RecordsCell, RecordsCell{ CashflowItemPlacingForm=( [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) }, RecordsCell{ CashflowItemChangeCell=( Button, CashflowItemModal=( Modal{ CashflowItemFields, FormErrorNote, Button } ) ) } } ) }, (n) DashboardPanel, LoanBudgetLinesTable=( RecordsTable{ (6) RecordsCell } ), CashflowItemModal=( Modal{ CashflowItemFields=( [ (7) FormField ] ), FormErrorNote=( ?message !== null: StatusIcon ), Button } )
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

### `/organisations/[organisationId=uuid]/books/chases`
`src/routes/organisations/[organisationId=uuid]/books/chases/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ ChasesDueTable=( RecordsTable{ (4) RecordsCell } ) }, DashboardPanel{ ChaserList=( ?hasChasers: (n) ChaserCard=( [ (2) Button ], FormErrorNote=( ?message !== null: StatusIcon ) ) ) }, DashboardPanel{ ChasesTable=( RecordsTable{ RecordsCell, ?customerNameOf !== null: RecordsCell, (7) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/costs`
`src/routes/organisations/[organisationId=uuid]/books/costs/+page.svelte`

```
WorkspaceHeader{ (2) Button }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), TabStrip, DashboardPanel{ CostsTable=( RecordsTable{ (5) RecordsCell, RecordsCell{ ?cost.paidOn === null: CostPaidForm=( [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) } } ) }
```

### `/organisations/[organisationId=uuid]/books/costs/[expenseId=uuid]`
`src/routes/organisations/[organisationId=uuid]/books/costs/[expenseId=uuid]/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ CostAllocationsTable=( RecordsTable{ (3) RecordsCell } ) }, DashboardPanel{ MapCostForm=( (n) MapCostRow=( (2) FormField ), Button, FormErrorNote=( ?message !== null: StatusIcon ) ) }
```

### `/organisations/[organisationId=uuid]/books/costs/mapping`
`src/routes/organisations/[organisationId=uuid]/books/costs/mapping/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ CostsToMapTable=( RecordsTable{ (6) RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/books/costs/new`
`src/routes/organisations/[organisationId=uuid]/books/costs/new/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ RecordCostForm=( [ (3) FormField CostCodingFields=( (3) FormField ) BillFields=( (3) FormField ) ], FormErrorNote=( ?message !== null: StatusIcon ), Button ) }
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
WorkspaceHeader{ (3) Button }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), TabStrip, DashboardPanel{ ( ?isInvoiceTab(selectedTab): InvoicesTable=( RecordsTable{ (6) RecordsCell, RecordsCell{ Badge }, RecordsCell } ) | ?selectedTab === SetApartTabs.cu…: BooksCustomersTable=( RecordsTable{ (5) RecordsCell } ) | BillingSchedulesTable=( RecordsTable{ (7) RecordsCell, RecordsCell{ BillingSchedulePresses=( ( ?schedule.isPaused: BooksPressButton=( Button, FormErrorNote ) | BooksPressButton=( Button, FormErrorNote ) ), [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) } } ) ) }, AddCustomerModal=( Modal{ (4) FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } )
```

### `/organisations/[organisationId=uuid]/books/invoices/[invoiceId]`
`src/routes/organisations/[organisationId=uuid]/books/invoices/[invoiceId]/+page.svelte`

```
InvoiceDocumentPage=( PrintOnPaper{ WorkspaceHeader{ Badge, (2) Button }, DashboardPanel{ InvoiceDocument=( [ InvoiceDocumentParty=( InvoiceDocumentFacts ) InvoiceDocumentFacts ], InvoiceDocumentParty=( InvoiceDocumentFacts ), BilledLinesTable=( RecordsTable{ (8) RecordsCell } ), InvoiceDocumentFacts, ?isSayingHowToPay(document): InvoiceDocumentPayment=( InvoiceDocumentFacts ) ) } } ){ ?hasPresses || pressMessage !== …: InvoicePressesPanel=( DashboardPanel{ FlashMessage=( ?message !== undefined && messag…: StatusIcon ), ?standing !== null: InvoiceApprovalSection=( ?isAwaiting && canApprove: ApprovalDecisionForms=( BooksPressButton, FormField, FormErrorNote, Button ) ), ?presses.canIssue && isCleared: BooksPressButton=( Button, FormErrorNote=( ?message !== null: StatusIcon ) ), ?presses.canSend: InvoiceSendForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ), ?presses.canRecordPayment: InvoicePaymentForm=( [ (2) FormField ], FormErrorNote=( ?message !== null: StatusIcon ), Button ), ?presses.canVoid: Button }, DangerConfirmModal=( DangerConfirmForm=( FormErrorNote, SubmitButton ) ) ), InvoiceCostsPanel=( DashboardPanel ), InvoiceDateHistoryPanel=( DashboardPanel{ ?canChangeDate || redateMessage …: ( FlashMessage=( ?message !== undefined && messag…: StatusIcon ), ?canChangeDate: InvoiceRedateForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) ), InvoiceDateChangesTable=( RecordsTable{ (4) RecordsCell } ) } ) }
```

### `/organisations/[organisationId=uuid]/books/invoices/new`
`src/routes/organisations/[organisationId=uuid]/books/invoices/new/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ DraftInvoiceForm=( [ BillingCustomerField=( FormField ) (4) FormField ], BillingScheduleLineRows=( (n) BillingScheduleLineRow=( [ (5) FormField Button ] ), Button ), FormErrorNote=( ?message !== null: StatusIcon ), Button ) }
```

### `/organisations/[organisationId=uuid]/books/invoices/new-schedule`
`src/routes/organisations/[organisationId=uuid]/books/invoices/new-schedule/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ NewBillingScheduleForm=( BillingCustomerField=( FormField ), BillingScheduleSettingsFields=( [ (7) FormField ] ), BillingScheduleLineRows=( (n) BillingScheduleLineRow=( [ (5) FormField Button ] ), Button ), FormErrorNote=( ?message !== null: StatusIcon ), Button ) }
```

### `/organisations/[organisationId=uuid]/books/loans`
`src/routes/organisations/[organisationId=uuid]/books/loans/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ LoansTable=( RecordsTable{ (4) RecordsCell } ) }, ?openedLoan !== null: LoanStatementModal=( Modal{ LoanStatementTable=( RecordsTable{ RecordsCell, RecordsCell{ ?row.isOverdrawn: Badge }, (3) StatementFigureCell=( RecordsCell ) } ) } )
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

### `/organisations/[organisationId=uuid]/books/suppliers`
`src/routes/organisations/[organisationId=uuid]/books/suppliers/+page.svelte`

```
WorkspaceHeader{ Button }, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ SuppliersTable=( RecordsTable{ (5) RecordsCell } ) }, AddSupplierModal=( Modal{ FormField, SupplierGroupField=( FormField ), FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button } )
```

### `/organisations/[organisationId=uuid]/books/suppliers/[supplierId=uuid]`
`src/routes/organisations/[organisationId=uuid]/books/suppliers/[supplierId=uuid]/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DashboardPanel{ SupplierBillsTable=( RecordsTable{ (7) RecordsCell, RecordsCell{ BillDetailsCell=( Button, BillDetailsModal=( Modal{ BillFields, FormErrorNote, Button } ) ) } } ) }, DashboardPanel{ StatementsTable=( RecordsTable{ (3) RecordsCell } ) }, DashboardPanel{ FileStatementForm=( FormField, (n) StatementLineFields, [ ?canAddRow: Button Button ], FormErrorNote=( ?message !== null: StatusIcon ) ) }, DashboardPanel{ SupplierSettingsForm=( [ SupplierGroupField=( FormField ) FormField FormErrorNote=( ?message !== null: StatusIcon ) Button ] ) }
```

### `/organisations/[organisationId=uuid]/books/suppliers/[supplierId=uuid]/statements/[statementId=uuid]`
`src/routes/organisations/[organisationId=uuid]/books/suppliers/[supplierId=uuid]/statements/[statementId=uuid]/+page.svelte`

```
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), StatementBalancesPanel=( DashboardPanel ), DashboardPanel{ StatementLinesTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ StatementLineMatchForm=( [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) } } ) }, DashboardPanel{ BillsMissingFromStatementTable=( RecordsTable{ (4) RecordsCell } ) }, (2) DashboardPanel{ StatementLinesTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ StatementLineMatchForm=( [ Button FormErrorNote=( ?message !== null: StatusIcon ) ] ) } } ) }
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

### `/organisations/[organisationId=uuid]/business-brain`
`src/routes/organisations/[organisationId=uuid]/business-brain/+page.svelte`

```
WorkspaceHeader, BusinessBrainBody=( TabStrip, DashboardPanel{ ( ?shownTab === businessBrainTabKe…: ( BusinessBrainDrawn=( BrainConstellation=( ?hasNeurons: ConstellationOverlays ) ), BusinessBrainQuestionRecordLinks ) | ?shownTab === businessBrainTabKe…: BusinessBrainFilesTable=( RecordsTable{ RecordsCell, RecordsCell{ ( ?file.isNamedByPage: Badge | Badge ) }, (2) RecordsCell } ) | ?shownTab === businessBrainTabKe…: BusinessBrainPagesTable=( RecordsTable{ (3) RecordsCell } ) ) } )
```

### `/organisations/[organisationId=uuid]/business-brain/chatbots/[chatbotId=uuid]/questions`
`src/routes/organisations/[organisationId=uuid]/business-brain/chatbots/[chatbotId=uuid]/questions/+page.svelte`

```
WorkspaceHeader, DashboardPanel{ ChatbotQuestionsFilterForm=( (3) FormField, [ (3) Button ] ), (n) ChatbotQuestionEntry=( ?question.readings as reading, r…: ChatbotReadingLine, ChatbotAnswerReported, ChatbotQuestionDeleteButton=( Button, DangerConfirmModal=( DangerConfirmForm ) ) ) }, DashboardPanel{ ChatbotRecordKeepingForm=( FormField, FormErrorNote=( ?message !== null: StatusIcon ), Button ) }, DashboardPanel{ ChatbotRecordDeletionsList }
```

### `/organisations/[organisationId=uuid]/business-brain/pages/[pageId=uuid]`
`src/routes/organisations/[organisationId=uuid]/business-brain/pages/[pageId=uuid]/+page.svelte`

```
WorkspaceHeader{ Badge }, BusinessBrainPageText=( DashboardPanel{ ProseText } ), BusinessBrainSourcePanel=( DashboardPanel ), BusinessBrainFilesPanel=( DashboardPanel{ (n) BusinessBrainFileRow } ), BusinessBrainHistoryPanel=( DashboardPanel ), BusinessBrainLinksPanel=( DashboardPanel )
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
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), DueSoonPanel=( ?deadlines.length > 0: DashboardPanel{ CompanyDeadlinesTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ ?!deadline.isDone: MarkDeadlineDoneForm=( Button ) } } ) } ), CompanyDeadlinesPanel=( DashboardPanel{ Button, CompanyDeadlinesTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ ?!deadline.isDone: MarkDeadlineDoneForm=( Button ) } } ) } ), TaxRegistrationsForm=( DashboardPanel{ (2) FormField, Button } )
```

### `/organisations/[organisationId=uuid]/documents`
`src/routes/organisations/[organisationId=uuid]/documents/+page.svelte`

```
WorkspaceHeader, DocumentShelf=( ( ?shelves.length === 0: DocumentShelfEmpty | (n) DocumentSectionList=( (n) DocumentRow=( [ DocumentNewVersion DocumentDetailsChange DocumentRemoval ] ) ) ) ), DocumentAddForm=( DashboardPanel{ (4) FormField, DocumentStandingFields=( (2) FormField ), FormErrorNote=( ?message !== null: StatusIcon ), Button } ), ReachableDocuments=( ?holdings.length > 0: (n) DocumentHoldingList=( ( ?holding.documents as document (…: ReachableDocumentRow | EmptyState ) ) ), ?contractTemplates.length > 0: ClientDocumentList=( ( ?entries as entry (entry.slug): ClientDocumentRow | EmptyState ) )
```

### `/organisations/[organisationId=uuid]/documents/[documentId=uuid]`
`src/routes/organisations/[organisationId=uuid]/documents/[documentId=uuid]/+page.svelte`

```
WorkspaceHeader, DocumentReading=( DocumentReaderBar=( LineIcon ), ( ?documentHtml !== null: DocumentProse | ?viewUrl !== null: DocumentFileView=( PageTitle ) ), [ DashboardPanel{ DocumentVersionList } DashboardPanel{ DocumentInputList } ] )
```

### `/organisations/[organisationId=uuid]/domain`
`src/routes/organisations/[organisationId=uuid]/domain/+page.svelte`

```
WorkspaceHeader, OrganisationDomainBody=( ( ?!isBrainOpen: EmptyState | ?domain === null: EmptyState ), TabStrip, ( ?shownTab === domainTabKeys.map: DomainMapPane=( DomainExplorer=( DomainDiagramKey, DomainMap, ( ?chosenEntity === undefined: EmptyState | EntityPanel ) ), DashboardPanel{ DomainAreasTable=( RecordsTable{ (3) RecordsCell } ) }, DashboardPanel{ DomainAreaRelationshipsTable=( RecordsTable{ (4) RecordsCell } ) } ) | ?shownTab === domainTabKeys.thin…: DomainThingsPane=( DashboardPanel{ DomainThingsTable=( RecordsTable{ (5) RecordsCell } ) }, ?openedThing !== undefined && th…: DomainThingPanels=( DashboardPanel{ DomainThingFacts, ?isEvent: DomainEventFacts }, ( ?isGroup: DashboardPanel{ DomainGroupMembersTable } | ?hasLifecycle: DashboardPanel{ DomainThingLifecycleTable } ), DashboardPanel{ DomainThingExamplesTable }, DashboardPanel{ DomainThingFieldsTable }, DashboardPanel{ DomainRulesTable }, DashboardPanel{ DomainThingStationsTable }, DashboardPanel{ DomainThingSourcesTable } ) ) | ?shownTab === domainTabKeys.rules: DashboardPanel{ DomainRulesTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ DomainRulePlaces }, RecordsCell } ) } | ?shownTab === domainTabKeys.ques…: DashboardPanel{ DomainQuestionsTable=( RecordsTable{ (4) RecordsCell } ) } | DashboardPanel{ DomainWordsTable=( RecordsTable{ (2) RecordsCell, RecordsCell{ DomainWordNames }, (3) RecordsCell } ) } ) )
```

### `/organisations/[organisationId=uuid]/news`
`src/routes/organisations/[organisationId=uuid]/news/+page.svelte`

```
WorkspaceHeader, NewsPageBody=( TabStrip, ( ?isOnWatchList: NewsWatchListPanel=( ?canKeep: Button, DashboardPanel{ RecordsTable{ WatchedThingCells=( (4) RecordsCell, ?canKeep: RecordsCell{ Button } ) } }, ?canKeep && suggestions.length >…: DashboardPanel{ WatchListSuggestionsForm=( (n) WatchListSuggestionLine, FormErrorNote, SubmitButton ) }, Modal{ AddWatchedThingForm=( (3) FormField, FormErrorNote, SubmitButton ) } ) | NewsStoriesPanel=( DashboardPanel{ RecordsTable{ NewsStoryCells=( (4) RecordsCell, RecordsCell{ [ NewsStoryMarkForm Button ] } ) } }, Modal{ ?storyToRaise !== null: RaiseNewsStoryForm=( (2) FormField, FormErrorNote, SubmitButton ) } ) ) )
```

### `/organisations/[organisationId=uuid]/task-management`
`src/routes/organisations/[organisationId=uuid]/task-management/+page.svelte`

```
WorkspaceHeader, TabStrip, TeamWorkFilterBar=( (n) CountedFilterChip ), DashboardPanel{ TeamWorkTable=( RecordsTable{ (3) RecordsCell, RecordsCell{ OwnerPicker=( (n) PersonInitials, FormErrorNote=( ?message !== null: StatusIcon ), Button ) }, RecordsCell{ Badge }, RecordsCell } ) }
```

### `/organisations/[organisationId=uuid]/workflow-map`
`src/routes/organisations/[organisationId=uuid]/workflow-map/+page.svelte`

```
WorkspaceHeader, ( ?maps === null: EmptyState | ?openingStage === null || statio…: EmptyState | WorkflowMapView=( ?tabs !== null: TabStrip, ( ?shownStage !== null && shownLin…: ( WorkflowMapPanel=( DashboardPanel{ LineMap, WorkflowMapLegend=( (n) LegendSample ) } ), ?details !== null: StationPanel=( DashboardPanel{ [ (2) StationColumn{ (n) StationFlowItem } StationColumn{ StationPlaceLine } StationColumn{ StationDomainColumn } ] } ) ) | WorkflowMapTablePane=( MapChangesTable=( RecordsTable{ (5) RecordsCell } ), MapProductsTable=( RecordsTable{ (4) RecordsCell } ), PeopleInTheLoopTable=( RecordsTable{ (4) RecordsCell } ), MapQuestionsTable=( RecordsTable{ (4) RecordsCell } ), DashboardPanel ) ) ) )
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
WorkspaceHeader, FlashMessage=( ?message !== undefined && messag…: StatusIcon ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ?invoices.length === 0: EmptyState, (n) BilledInvoicePanel=( DashboardPanel{ Badge, Button, ?canPay: Button, BilledLinesTable=( RecordsTable{ (8) RecordsCell } ) } )
```

### `/portal/billing/invoices/[invoiceId]`
`src/routes/portal/billing/invoices/[invoiceId]/+page.svelte`

```
InvoiceDocumentPage=( PrintOnPaper{ WorkspaceHeader{ Badge, (2) Button }, DashboardPanel{ InvoiceDocument=( [ InvoiceDocumentParty=( InvoiceDocumentFacts ) InvoiceDocumentFacts ], InvoiceDocumentParty=( InvoiceDocumentFacts ), BilledLinesTable=( RecordsTable{ (8) RecordsCell } ), InvoiceDocumentFacts, ?isSayingHowToPay(document): InvoiceDocumentPayment=( InvoiceDocumentFacts ) ) } } )
```

### `/portal/connect`
`src/routes/portal/connect/+page.svelte`

```
WorkspaceHeader, PortalConnectorAddress=( DashboardPanel{ CopyTextButton } ), PortalClaudeAbilities=( DashboardPanel ), PortalClaudePlanSteps=( DashboardPanel{ (n) PortalClaudePlanRow } ), PortalOnePrompt=( DashboardPanel{ CopyTextButton } )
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
WorkspaceHeader, ( ?reading === null || openingStag…: EmptyState | WorkflowMapView=( ?tabs !== null: TabStrip, ( ?shownStage !== null && shownLin…: ( WorkflowMapPanel=( DashboardPanel{ LineMap, WorkflowMapLegend=( (n) LegendSample ) } ), ?details !== null: StationPanel=( DashboardPanel{ [ (2) StationColumn{ (n) StationFlowItem } StationColumn{ StationPlaceLine } StationColumn{ StationDomainColumn } ] } ) ) | WorkflowMapTablePane=( MapChangesTable=( RecordsTable{ (5) RecordsCell } ), MapProductsTable=( RecordsTable{ (4) RecordsCell } ), PeopleInTheLoopTable=( RecordsTable{ (4) RecordsCell } ), MapQuestionsTable=( RecordsTable{ (4) RecordsCell } ), DashboardPanel ) ) ) ), PortalStationReview=( ( ?stationKey === null: MapConfirmationPanel=( DashboardPanel{ ?canConfirmMap(tally): MapConfirmForm=( FormErrorNote, SubmitButton ) } ) | StationReviewPanel=( DashboardPanel{ StationReviewForm=( ?isNotRight: FormField, FormErrorNote, SubmitButton ) } ) ) )
```

### `/privacy`
`src/routes/privacy/+page.svelte`

```
LegalArticle=( LegalSections )
```

### `/projects`
`src/routes/projects/+page.svelte`

```
ProjectsPageHeader=( WorkspaceHeader ){ FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), CompanyFilterChips, ProjectBoard=( ProjectsTabs=( TabStrip ), ( ?shownTab === priorityTasksTab: WaitingOnYouList=( (n) WaitingTaskRow ) | ( ProjectFilterBar=( FinishedProjectsToggle ), ( ProjectTable=( ProjectTableHeader, ( ?rows as row (row.id): ProjectRow=( ProjectTaskTally, ProjectPriorityCell{ ProjectNameLink, ProjectStatusBadge, ProjectOwnerCell, ProjectOrganisationCell, KitVersionBadge, ProjectStatusBadge, ?project.taskCount > 0: CompletionBar, ?project.isYours: ProjectActionsMenu } ) | EmptyState ) ), ProjectPagination=( ?pageCount > 1: LineIcon, LineIcon ) ) ) ) ), Modal{ NewProjectForm=( (3) SmallCapsField=( FormField ), OrganisationSelect=( ?organisations.length > 0: SmallCapsField=( FormField ) ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) }, ?selectedProject !== null: ProjectEditModals=( Modal{ EditProjectForm=( (2) SmallCapsField=( FormField ), [ SmallCapsField=( FormField ) ProjectPositionField=( PriorityField ) ], OrganisationSelect=( ?organisations.length > 0: SmallCapsField ), (2) SmallCapsField=( FormField ), [ (3) SmallCapsField=( FormField ) ], ProjectDatabaseFields=( [ SmallCapsField ?hasDatabase: SmallCapsField ], ?isAzureSql: [ (3) SmallCapsField ] ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) }, DangerConfirmModal=( DangerConfirmForm=( FormErrorNote, SubmitButton ) ) ), PriorityModal=( Modal{ PriorityField=( [ PriorityControls=( ArrowIcon, ?tracker.isSaving: WorkingSpinner ) FieldSaveState=( [ ?tracker.isSaving: WorkingSpinner ?tracker.isSaved: SavedTick ], FormErrorNote ) ] ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) } ) }
```

### `/projects/[projectId]`
`src/routes/projects/[projectId]/+page.svelte`

```
ProjectDetailHeader=( ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ){ ( ?isInternalProject: InternalProjectBadge=( Badge ) | KitVersionBadge=( ?standing !== kitStandings.noRep…: Badge ) ), ProjectHeaderMenu=( ActionsMenu ){ HeaderFacts=( ?facts.length > 0: (n) HeaderFact=( LineIcon ) ) } }, Modal{ EditProjectForm=( (2) SmallCapsField=( FormField ), [ SmallCapsField=( FormField ) ProjectPositionField=( PriorityField ) ], OrganisationSelect=( ?organisations.length > 0: SmallCapsField ), (2) SmallCapsField=( FormField ), [ (3) SmallCapsField=( FormField ) ], ProjectDatabaseFields=( [ SmallCapsField ?hasDatabase: SmallCapsField ], ?isAzureSql: [ (3) SmallCapsField ] ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) } ), ?isDevelopmentSide: DevelopmentTabs=( TabStrip ), AssignedElsewhereNote, FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ?data.bugCauses !== null: BugCausesPanel=( DashboardPanel{ TabStrip, (n) StatTile } ), ( ?isDevelopmentSide: TaskTreePanel=( DashboardPanel{ BacklogFilterBar=( CountedFilterChip{ AssigneeFilterChips=( (n) CountedFilterChip ){ ?isDoneFilterShown: DoneTaskFilter } } ), TaskGroupSections=( (n) TaskGroupSection=( TaskGroupHeader{ ?isOpen: TaskGroupList } ) ) }, ?longTermGroups.length > 0: DashboardPanel{ TaskGroupSections=( (n) TaskGroupSection=( TaskGroupHeader{ ?isOpen: TaskGroupList } ) ) } ) | ProjectDashboard=( ProjectPulseStrip=( [ (4) StatTile ] ), PanelTabs=( TabStrip ), InternalWorkBoard=( TabStrip, DashboardPanel{ BacklogFilterBar=( CountedFilterChip{ AssigneeFilterChips{ ?isDoneFilterShown: DoneTaskFilter } } ), ( ?isTableShown: InternalWorkTable=( (n) InternalWorkGroupTable ) | ?chosenView.key === internalWork…: InternalStatusBoard=( [ (n) Badge ?column.items as item (item.id): StatusBoardCard ] ) | InternalWorkCalendar=( CalendarNavigation{ CalendarGrid }, UndatedEntries ) ) } ), [ (2) GoalListPanel=( DashboardPanel{ GoalStatusFilter, GoalList=( ( ?goalSummaries as goalSummary, g…: GoalRow | EmptyState ) ) }, Modal{ AddGoalForm=( (2) SmallCapsField, GoalHorizonField, FormErrorNote, SubmitButton ) }, ?priorityGoal !== null: PriorityModal=( Modal{ PriorityField, FormErrorNote, SubmitButton } ) ) ProjectPeoplePanel=( DashboardPanel{ (n) PersonRow=( [ PersonInitials ?canRemove: LineIcon ] ) }, Modal{ InvitePersonForm=( SmallCapsField, FormErrorNote, SubmitButton ) }, Modal{ TransferOwnershipForm=( SmallCapsField, FormErrorNote, SubmitButton ) }, ?personAwaitingRemoval !== null: DangerConfirmModal=( DangerConfirmForm ) ) ] ) ), ProjectNewTaskModal=( Modal{ ( ?isInternalSide: NewInternalTaskForm=( NewTaskFormShell=( NewTaskFormFooter ){ SmallCapsField=( FormField ), NewTaskDetailsField=( SmallCapsField ), TaskOwnerField=( SmallCapsField ), NewTaskDueDateField=( SmallCapsField ), TaskGoalAndKindFields=( [ SmallCapsField{ GoalSelectOptions } ?shouldOfferKind: SmallCapsField ] ), ?sequenceChoices.length > 0: TaskSequenceField=( SmallCapsField ) } ) | NewTaskForm=( NewTaskFormShell=( NewTaskFormFooter ){ SmallCapsField=( FormField ), NewTaskDetailsField=( SmallCapsField ), NewTaskDueDateField=( SmallCapsField ), ?!isSubtask: NewTaskStoryFields, TaskGoalAndKindFields=( [ SmallCapsField{ GoalSelectOptions } ?shouldOfferKind: SmallCapsField ] ), ?sequenceChoices.length > 0: TaskSequenceField=( SmallCapsField ) } ) ) } ), TaskRowModals=( ?statusTask !== null: TaskStatusModal=( Modal{ FormErrorNote=( ?message !== null: StatusIcon ), WorkingNote=( ?isWorking: WorkingSpinner ), (n) TaskStatusOption } ), ?goalTask !== null: TaskGoalModal=( Modal{ FormErrorNote=( ?message !== null: StatusIcon ), WorkingNote=( ?isWorking: WorkingSpinner ), (n) TaskGoalChoiceForm } ), ?priorityTask !== null: PriorityModal=( Modal{ PriorityField=( [ PriorityControls FieldSaveState ] ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) } ), ?storyPointsTask !== null: TaskStoryPointsModal=( Modal{ FormErrorNote=( ?message !== null: StatusIcon ), WorkingNote=( ?isWorking: WorkingSpinner ), (n) TaskStoryPointsOption } ), ?autocompleteTask !== null: TaskAutocompleteModal=( Modal{ FormErrorNote=( ?message !== null: StatusIcon ), WorkingNote=( ?isWorking: WorkingSpinner ), (n) TaskAutocompleteOption } ) ), TaskSheet=( ?target !== null && href !== null: Sheet, ( ?taskData === null: BrandSpinner | TaskPage ) )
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
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DocumentReading=( DocumentReaderBar=( LineIcon ), ( ?documentHtml !== null: DocumentProse | ?viewUrl !== null: DocumentFileView=( PageTitle ) ), [ DashboardPanel{ DocumentVersionList } DashboardPanel{ DocumentInputList } ] )
```

### `/projects/[projectId]/goals`
`src/routes/projects/[projectId]/goals/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), DevelopmentTabs=( TabStrip ), FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), ProjectStatePanel=( DashboardPanel ), [ (2) GoalListPanel=( DashboardPanel{ GoalStatusFilter, GoalList=( ( ?goalSummaries as goalSummary, g…: GoalRow=( [ [ PriorityControls PriorityNumberButton ] ( ?!isOpen: GoalStatusPill, ?shouldShowCompletion: ProgressTrack ) ] ) | EmptyState ) ) }, Modal{ AddGoalForm=( (2) SmallCapsField=( FormField ), GoalHorizonField=( SmallCapsField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) }, ?priorityGoal !== null: PriorityModal=( Modal{ PriorityField=( [ PriorityControls FieldSaveState ] ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) } ) ) ]
```

### `/projects/[projectId]/goals/[goalId]`
`src/routes/projects/[projectId]/goals/[goalId]/+page.svelte`

```
GoalDetailHeader=( WorkspaceHeader{ GoalStatusPill, HeaderFacts=( ?facts.length > 0: (n) HeaderFact=( LineIcon ) ) } ){ FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), GoalMeasurePanel=( DashboardPanel{ ProseText } ), GoalAutocompletePanel=( DashboardPanel{ ?canSwitch: SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ), FormErrorNote=( ?message !== null: StatusIcon ) } ), GoalTaskList=( DashboardPanel{ TaskLinkList=( TaskKindPill, EmptyState ) } ), ConversationThread=( DashboardPanel{ ConversationBaton=( ?stations.length > 0: BatonTrack=( (n) BatonStationNode ) ), (n) MessageRow=( ?handOff !== null: LineIcon, ProseText ), ConversationComposer=( FormErrorNote=( ?message !== null: StatusIcon ), [ HandOffPicker=( (2) FormField ) SubmitButton=( ButtonState ) ] ) } ), LifecyclePanel=( DashboardPanel{ (n) LifecycleStepItem=( [ ?branchAddress !== null: (2) LineIcon ?step.runUrl !== '': LineIcon ] ) } ), ConversationParticipantsPanel=( DashboardPanel{ (n) ParticipantChip=( LineIcon ), ?outsiders.length > 0: AddParticipantForm=( SubmitButton=( ButtonState ) ) } ), Modal{ EditGoalForm=( (2) SmallCapsField=( FormField ), [ SmallCapsField=( FormField ) GoalHorizonField=( SmallCapsField=( FormField ) ) PriorityField=( [ PriorityControls=( ArrowIcon, ?tracker.isSaving: WorkingSpinner ) FieldSaveState=( [ ?tracker.isSaving: WorkingSpinner ?tracker.isSaved: SavedTick ], FormErrorNote ) ] ) ], FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ) }, DangerConfirmModal=( DangerConfirmForm=( FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) ) }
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
TaskDetailHeader=( WorkspaceHeader{ TaskKindPill } ){ FormOutcomeNote=( ( ?isRefused: FormErrorNote=( ?message !== null: StatusIcon ) | FlashMessage=( ?message !== undefined && messag…: StatusIcon ) ) ), TaskWorkLeftNote, TaskWaitingNote=( ?waitedFor !== null: TaskReferenceLink ), TaskStoryPanel=( DashboardPanel{ ?isSupportTask: SupportTaskFacts=( ?task.resolution !== '': ProseText ), ?task.details !== '': ProseText } ), ?isAwaitingResolution: ResolveSupportTaskForm=( FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) ), AcceptanceCriteriaSection=( DashboardPanel{ (n) CriterionRow=( [ ( ?tracker.isSaving: WorkingSpinner | ?criterion.isMet: LineIcon ) LineIcon ?tracker.errorMessage !== null: FormErrorNote=( ?message !== null: StatusIcon ) ] ) }, Modal{ SmallCapsField=( FormField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) } ), SubtaskList=( DashboardPanel{ TaskLinkList=( TaskKindPill, EmptyState ) } ){ TaskSequencePanel=( DashboardPanel{ SequenceTrack=( (n) SequenceStepNode=( TaskReferenceLink{ ?look.isTicked: LineIcon }, TaskReferenceLink ) ) } ), TaskTodosPanel=( ?todos.length > 0: DashboardPanel, TodoStatusForm=( FieldSaveState=( [ ?tracker.isSaving: WorkingSpinner ?tracker.isSaved: SavedTick ], FormErrorNote ) ), TodoDeleteButton=( [ ?tracker.isSaving: WorkingSpinner LineIcon ], FormErrorNote=( ?message !== null: StatusIcon ) ) ), ChecklistSection=( DashboardPanel{ (n) ChecklistPanel=( LineIcon, ?items.length > 0: (n) ChecklistItemRow=( [ ( ?tracker.isSaving: WorkingSpinner | ?item.isDone: LineIcon ) LineIcon ?tracker.errorMessage !== null: FormErrorNote ] ), AddChecklistItemForm=( SubmitButton, FormErrorNote ), RenameChecklistModal=( Modal{ SmallCapsField, FormErrorNote, SubmitButton } ), DangerConfirmModal=( DangerConfirmForm ) ) }, Modal{ SmallCapsField=( FormField ), FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState=( ( ?isSaving: WorkingSpinner | ?isSaved: SavedTick ) ) ) } ), TaskAttachmentsSection=( DashboardPanel{ (n) AttachmentRow=( [ AttachmentThumbnail=( ?isImage: ImageThumbnail ) LineIcon ], ?canPreview: AttachmentPreviewModal=( Modal ), DangerConfirmModal=( DangerConfirmForm ) ), ?errorMessage !== null: FormErrorNote=( ?message !== null: StatusIcon ) } ), ConversationThread=( DashboardPanel{ ConversationBaton=( ?stations.length > 0: BatonTrack=( (n) BatonStationNode ) ), (n) MessageRow=( ?handOff !== null: LineIcon, ProseText ), ConversationComposer=( FormErrorNote=( ?message !== null: StatusIcon ), [ HandOffPicker=( (2) FormField ) SubmitButton=( ButtonState ) ] ) } ) }, TaskAside=( TaskFactsPanel=( DashboardPanel{ PriorityMarkToggle=( ( ?tracker.isSaving: WorkingSpinner | LineIcon ) ), ?task.dueDate !== null: TaskDueDate, TaskAutocompleteFact=( TaskAutocompleteModal ) } ), TaskComplexityPanel=( DashboardPanel{ [ (3) TaskComplexityCount=( FormField ) ], FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) } ), TaskBranchPanel=( DashboardPanel{ TaskBranchLinks=( ( ?branchAddress === null: LineIcon | (2) LineIcon ), ?task.pullRequestUrl !== '': LineIcon ), ?isEditing: TaskBranchForm=( FormErrorNote, SubmitButton ) } ), LifecyclePanel=( DashboardPanel{ (n) LifecycleStepItem=( [ ?branchAddress !== null: (2) LineIcon ?step.runUrl !== '': LineIcon ] ) } ), ConversationParticipantsPanel=( DashboardPanel{ (n) ParticipantChip=( LineIcon ), ?outsiders.length > 0: AddParticipantForm=( SubmitButton ) } ) ), TaskPageModals=( Modal{ TaskEditForm=( (2) SmallCapsField=( FormField ), TaskStatusAndDueFields=( [ (2) SmallCapsField ] ), TaskPlanningFields=( [ (2) SmallCapsField ] ), TaskSequenceField=( SmallCapsField ), PriorityField=( [ PriorityControls FieldSaveState ] ), TaskGoalAndKindFields=( [ SmallCapsField{ GoalSelectOptions } ?shouldOfferKind: SmallCapsField ] ), TaskDepartmentField=( SmallCapsField ), TaskMoveFields=( SmallCapsField, SmallCapsField ), UserStoryFields=( ?isUserStory: [ (3) FormField ] ), TeamPickerFieldset, FormErrorNote=( ?message !== null: StatusIcon ), SubmitButton=( ButtonState ) ) }, Modal{ NewTaskForm=( NewTaskFormShell=( NewTaskFormFooter ){ SmallCapsField=( FormField ), NewTaskDetailsField=( SmallCapsField ), NewTaskDueDateField=( SmallCapsField ), ?!isSubtask: NewTaskStoryFields, TaskGoalAndKindFields=( [ SmallCapsField{ GoalSelectOptions } ?shouldOfferKind: SmallCapsField ] ), ?sequenceChoices.length > 0: TaskSequenceField=( SmallCapsField ) } ) }, DeleteTaskModal=( ( ?isTaskDone(task.status): Modal | DangerConfirmModal=( DangerConfirmForm ){ SmallCapsField=( FormField ) } ) ) ) }
```

### `/projects/[projectId]/videos/[[library=videoLibrary]]`
`src/routes/projects/[projectId]/videos/[[library=videoLibrary]]/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), VideoLibraryTabs=( TabStrip ), LibrarySearchBox, ( ?data.search === null: VideoLibrary=( ( ?sections.length === 0: VideoLibraryEmpty | ( ?watching !== null: VideoTheatre=( VideoDetailsChange=( Modal{ (2) FormField, FormErrorNote, SubmitButton } ), VideoRoute=( (n) VideoRouteStop ) ), (n) VideoLine=( (n) VideoStop=( VideoPoster ) ) ) ) ) | LibrarySearchResults=( DashboardPanel{ (n) LibraryMatchRow } ) )
```

### `/projects/[projectId]/workflow-map`
`src/routes/projects/[projectId]/workflow-map/+page.svelte`

```
ProjectPageHeader=( TabStrip, WorkspaceHeader{ ProjectStatusBadge=( Badge ) } ), ( ?reading.kind === productMapRead…: EmptyState | ?reading.kind === productMapRead…: EmptyState | ?openingStage === null: EmptyState | ProductWorkflowMapView=( ( ?stations.length === 0 || shownL…: EmptyState | ( WorkflowMapPanel=( DashboardPanel{ LineMap, WorkflowMapLegend=( (n) LegendSample ) } ), DashboardPanel{ ProductStationsTable=( RecordsTable{ (4) RecordsCell, RecordsCell{ ProductStationStateLine } } ) } ) ) ) )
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

### `/upload/[token]`
`src/routes/upload/[token]/+page.svelte`

```
?data.taskTitle === null: PageTitle, ( PageTitle, TaskUploadZone{ SentFileList } )
```

### `/waiting-on-you`
`src/routes/waiting-on-you/+page.svelte`

```
WorkspaceHeader, CompanyFilterChips, (n) WaitingGroupSection=( (n) WaitingPanelTable=( DashboardPanel{ RecordsTable{ (3) RecordsCell } } ) )
```

### `/what-we-do`
`src/routes/what-we-do/+page.svelte`

```
PageMeta, OfferStepsSection=( (n) OfferStepCard=( ?step.isMonthlyRetainer: SignalBadge ), DiscoveryCallButton=( ?hasCalendarIcon: LineIcon, LineIcon ) ), OfferTermsSection=( DiscoveryCallButton=( ?hasCalendarIcon: LineIcon, LineIcon ) ), DiscoveryCallSection=( DiscoveryCallButton=( ?hasCalendarIcon: LineIcon, LineIcon ) )
```

## Components of the site

| Component | Used by | Definition |
| --- | --- | --- |
| `FormErrorNote` | 122 | `?message !== null: StatusIcon` |
| `RecordsCell` | 100 | — |
| `SubmitButton` | 81 | `ButtonState` |
| `LineIcon` | 69 | — |
| `SmallCapsField` | 33 | `FormField` |
| `FormOutcomeNote` | 29 | `( ?isRefused: FormErrorNote \| FlashMessage )` |
| `DangerConfirmModal` | 20 | `DangerConfirmForm` |
| `FlashMessage` | 20 | `?message !== undefined && messag…: StatusIcon` |
| `CopyTextButton` | 16 | — |
| `ProjectPageHeader` | 14 | `TabStrip, WorkspaceHeader{ ProjectStatusBadge }` |
| `ProseText` | 12 | — |
| `PageMeta` | 11 | — |
| `StatusIcon` | 9 | — |
| `WorkingSpinner` | 9 | — |
| `DiscoveryCallButton` | 8 | `?hasCalendarIcon: LineIcon, LineIcon` |
| `DevelopmentTabs` | 7 | `TabStrip` |
| `DisclosureMarker` | 7 | — |
| `FieldSaveState` | 7 | `[ ?tracker.isSaving: WorkingSpinner ?tracker.isSaved: SavedTick ], FormErrorNote` |
| `HeaderFacts` | 7 | `?facts.length > 0: (n) HeaderFact` |
| `WidgetIcon` | 7 | — |
| `ActionsMenu` | 6 | — |
| `BrandWordmark` | 6 | — |
| `ChevronIcon` | 6 | `LineIcon` |
| `SectionHeading` | 6 | — |
| `BooksPressButton` | 5 | `Button, FormErrorNote` |
| `ButtonState` | 5 | `( ?isSaving: WorkingSpinner \| ?isSaved: SavedTick )` |
| `LeadWorkspaceHeader` | 5 | `WorkspaceHeader{ LeadTabs }` |
| `PersonInitials` | 5 | — |
| `PriorityField` | 5 | `[ PriorityControls FieldSaveState ]` |
| `BooksPeriodForm` | 4 | `Button` |
| `BrandKitPanels` | 4 | `DashboardPanel{ BrandSwatches }, (2) DashboardPanel{ BrandKitList }, DashboardPanel{ BrandChannelTable }, (4) DashboardPanel{ BrandKitList }` |
| `CaptureSourceLink` | 4 | — |
| `CountedFilterChip` | 4 | — |
| `DiscoveryCallSection` | 4 | `DiscoveryCallButton` |
| `DocumentProse` | 4 | — |
| `LegalArticle` | 4 | `LegalSections` |
| `NoLeadOrganisation` | 4 | `EmptyState, [ OpenLeadOrganisationButton CopyTextButton ]` |
| `PriorityControls` | 4 | `ArrowIcon, ?tracker.isSaving: WorkingSpinner` |
| `ProjectStatusBadge` | 4 | `Badge` |
| `StagePill` | 4 | — |
| `StatTile` | 4 | — |
| `StatementFigureCell` | 4 | `RecordsCell` |
| `WorkingNote` | 4 | `?isWorking: WorkingSpinner` |
| `AddAnythingBox` | 3 | `(2) FormField, Button, FormErrorNote` |
| `ApprovalDecisionForms` | 3 | `BooksPressButton, FormField, FormErrorNote, Button` |
| `ArrowIcon` | 3 | `LineIcon` |
| `BillingScheduleLineRows` | 3 | `(n) BillingScheduleLineRow, Button` |
| `ContentStageBadge` | 3 | `Badge` |
| `EntityLink` | 3 | — |
| `InvoiceDocumentFacts` | 3 | — |
| `KitVersionBadge` | 3 | `?standing !== kitStandings.noRep…: Badge` |
| `LibraryPreview` | 3 | — |
| `NavGroupHeading` | 3 | — |
| `NewTaskForm` | 3 | `NewTaskFormShell{ SmallCapsField, NewTaskDetailsField, NewTaskDueDateField, ?!isSubtask: NewTaskStoryFields, TaskGoalAndKindFields, ?sequenceChoices.length > 0: TaskSequenceField }` |
| `PeriodAmountField` | 3 | `?periodAmount.errorMessage: StatusIcon` |
| `PersonLine` | 3 | `PersonInitials` |
| `PrintOnPaper` | 3 | — |
| `PriorityMarkToggle` | 3 | `( ?tracker.isSaving: WorkingSpinner \| LineIcon )` |
| `PriorityModal` | 3 | `Modal{ PriorityField, FormErrorNote, SubmitButton }` |
| `PriorityNumberButton` | 3 | — |
| `SalesSearchBox` | 3 | `SubmitButton` |
| `SendingOptionRow` | 3 | — |
| `StatementTable` | 3 | `RecordsTable{ RecordsCell, StatementFigureCell }` |
| `StatusSelect` | 3 | `FieldSaveState` |
| `TaskDueDate` | 3 | — |
| `TaskGoalAndKindFields` | 3 | `[ SmallCapsField{ GoalSelectOptions } ?shouldOfferKind: SmallCapsField ]` |
| `TaskKindPill` | 3 | — |
| `TaskReferenceLink` | 3 | — |
| `TaskSequenceField` | 3 | `SmallCapsField` |
| `WorkflowMapView` | 3 | `?tabs !== null: TabStrip, ( ?shownStage !== null && shownLin…: ( WorkflowMapPanel, ?details !== null: StationPanel ) \| WorkflowMapTablePane )` |
| `AccountMenu` | 2 | `LineIcon, (n) AccountMenuGroup, ThemeChooser` |
| `AskClaudeToDraftApproach` | 2 | `CopyTextButton` |
| `BacklogFilterBar` | 2 | `CountedFilterChip{ AssigneeFilterChips{ ?isDoneFilterShown: DoneTaskFilter } }` |
| `BigAmountField` | 2 | `?periodAmount.errorMessage: StatusIcon` |
| `BillFields` | 2 | `(3) FormField` |
| `BilledLinesTable` | 2 | `RecordsTable{ (8) RecordsCell }` |
| `BillingCustomerField` | 2 | `FormField` |
| `BillingScheduleSettingsFields` | 2 | `[ (7) FormField ]` |
| `BrandDecisionNote` | 2 | — |
| `BrandFilesPanels` | 2 | `DashboardPanel{ BrandFileTable }, DashboardPanel{ (n) DocumentRow }, ?fallbackName !== null && fallba…: DashboardPanel{ (n) ReachableDocumentRow }, BrandFileAddForm` |
| `BrandSpinner` | 2 | — |
| `BroughtInBySelect` | 2 | — |
| `BusinessBrainBody` | 2 | `TabStrip, DashboardPanel{ ( ?shownTab === businessBrainTabKe…: ( BusinessBrainDrawn, BusinessBrainQuestionRecordLinks ) \| ?shownTab === businessBrainTabKe…: BusinessBrainFilesTable \| ?shownTab === businessBrainTabKe…: BusinessBrainPagesTable ) }` |
| `CalendarEntryLink` | 2 | — |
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
| `DirectorAnswerEntry` | 2 | `Badge` |
| `DocumentAddForm` | 2 | `DashboardPanel{ (4) FormField, DocumentStandingFields, FormErrorNote, Button }` |
| `DocumentReading` | 2 | `DocumentReaderBar, ( ?documentHtml !== null: DocumentProse \| ?viewUrl !== null: DocumentFileView ), [ DashboardPanel{ DocumentVersionList } DashboardPanel{ DocumentInputList } ]` |
| `DocumentRow` | 2 | `[ DocumentNewVersion DocumentDetailsChange DocumentRemoval ]` |
| `DocumentShelf` | 2 | `( ?shelves.length === 0: DocumentShelfEmpty \| (n) DocumentSectionList )` |
| `DocumentStandingFields` | 2 | `(2) FormField` |
| `DomainRulesTable` | 2 | `RecordsTable{ (2) RecordsCell, RecordsCell{ DomainRulePlaces }, RecordsCell }` |
| `DueDateField` | 2 | `FieldSaveState` |
| `EditProjectForm` | 2 | `(2) SmallCapsField, [ SmallCapsField ProjectPositionField ], OrganisationSelect, (2) SmallCapsField, [ (3) SmallCapsField ], ProjectDatabaseFields, FormErrorNote, SubmitButton` |
| `FirmActions` | 2 | `[ ?isReady: Button ?canSkip: SkipFirmButton ]` |
| `FirmCardView` | 2 | `ResearchTools, TabStrip, ( ?selectedKey === cardTabKeys.ema…: CardEmail \| ?selectedKey === cardTabKeys.dis…: CardDiscussion \| ?selectedKey === cardTabKeys.fin…: CardFinancials \| ?selectedKey === cardTabKeys.sum…: CardSummary \| ?selectedKey === cardTabKeys.ref…: CardFindings \| ?selectedKey === cardTabKeys.cha…: ChangesTable \| CardPeopleAndNotes )` |
| `ForecastAgainstActualTable` | 2 | `RecordsTable{ (6) RecordsCell }` |
| `FrameNavLink` | 2 | `( ?step === undefined: LineIcon \| ( FrameStepNumber, FrameStepCount ) )` |
| `FramePicker` | 2 | `LineIcon, ?isOpen: FramePickerList` |
| `GoalHorizonField` | 2 | `SmallCapsField` |
| `GoalListPanel` | 2 | `DashboardPanel{ GoalStatusFilter, GoalList }, Modal{ AddGoalForm }, ?priorityGoal !== null: PriorityModal` |
| `GoalStatusPill` | 2 | — |
| `GroupUnderForm` | 2 | `SubmitButton` |
| `InternalProjectBadge` | 2 | `Badge` |
| `InvoiceDocumentPage` | 2 | `PrintOnPaper{ WorkspaceHeader{ Badge, (2) Button }, DashboardPanel{ InvoiceDocument } }` |
| `JourneySwatch` | 2 | — |
| `LeadTabs` | 2 | `TabStrip` |
| `LegalSections` | 2 | — |
| `LibrarySearchBox` | 2 | — |
| `LibrarySearchResults` | 2 | `DashboardPanel{ (n) LibraryMatchRow }` |
| `LifecyclePanel` | 2 | `DashboardPanel{ (n) LifecycleStepItem }` |
| `MeetingStageBadge` | 2 | `Badge` |
| `MobileMenuButton` | 2 | `LineIcon` |
| `NavigationProgressLine` | 2 | — |
| `NetworkSection` | 2 | `?connection.captureId !== null: CaptureSourceLink, ?route !== undefined: WarmestRouteSection` |
| `NewTaskDetailsField` | 2 | `SmallCapsField` |
| `NewTaskDueDateField` | 2 | `SmallCapsField` |
| `NewTaskFormShell` | 2 | `NewTaskFormFooter` |
| `NewsPageBody` | 2 | `TabStrip, ( ?isOnWatchList: NewsWatchListPanel \| NewsStoriesPanel )` |
| `NewsletterSignUpForm` | 2 | `( SubmitButton, FormErrorNote )` |
| `OfferStepCard` | 2 | `?step.isMonthlyRetainer: SignalBadge` |
| `OpenLeadOrganisationButton` | 2 | `QuietActionButton` |
| `OrganisationDetailsFields` | 2 | `FormField, (n) OrganisationDetailInput` |
| `OrganisationDomainBody` | 2 | `( ?!isBrainOpen: EmptyState \| ?domain === null: EmptyState ), TabStrip, ( ?shownTab === domainTabKeys.map: DomainMapPane \| ?shownTab === domainTabKeys.thin…: DomainThingsPane \| ?shownTab === domainTabKeys.rules: DashboardPanel{ DomainRulesTable } \| ?shownTab === domainTabKeys.ques…: DashboardPanel{ DomainQuestionsTable } \| DashboardPanel{ DomainWordsTable } )` |
| `OrganisationSelect` | 2 | `?organisations.length > 0: SmallCapsField` |
| `OwnerPicker` | 2 | `(n) PersonInitials, FormErrorNote, Button` |
| `PackCommentList` | 2 | — |
| `PackSignerFields` | 2 | `(3) FormField` |
| `PersonFacts` | 2 | `WarmthPill` |
| `PersonFieldsForm` | 2 | `FormErrorNote, [ FormField ?contactId !== null: FormField (2) FormField PersonProfileFields ], SubmitButton` |
| `PersonLinkList` | 2 | `[ (n) PersonLinkChip EmptyState ], SubmitButton` |
| `PersonNoteTimeline` | 2 | `ProseText, SubmitButton` |
| `PortalGoalRow` | 2 | `ProgressTrack` |
| `PortalLink` | 2 | `LineIcon` |
| `ProgressTrack` | 2 | — |
| `ProjectPagination` | 2 | `?pageCount > 1: LineIcon, LineIcon` |
| `ProjectPeoplePanel` | 2 | `DashboardPanel{ (n) PersonRow }, Modal{ InvitePersonForm }, Modal{ TransferOwnershipForm }, ?personAwaitingRemoval !== null: DangerConfirmModal` |
| `ProspectResultTable` | 2 | `[ (2) ( ProspectSeedFields, SubmitButton ) ]` |
| `QuietActionButton` | 2 | `ButtonState, FormErrorNote` |
| `RaiseChangeButton` | 2 | `RaiseChangeModal` |
| `ReachableDocumentRow` | 2 | — |
| `SalesRegisterPage` | 2 | `WorkspaceHeader, SalesSearchBox, RegisterStageTabs, ?reading.isPitchOnly: PitchStepTabs, FormOutcomeNote, ( ?clients.length === 0: EmptyState \| ClientTable )` |
| `SavedTick` | 2 | — |
| `SavingsFigure` | 2 | `FigureBasisList` |
| `ServiceEndEmailPreview` | 2 | — |
| `SignalBadge` | 2 | — |
| `SummaryPoints` | 2 | — |
| `SupplierGroupField` | 2 | `FormField` |
| `TaskAutocompleteModal` | 2 | `Modal{ FormErrorNote, WorkingNote, (n) TaskAutocompleteOption }` |
| `TaskLinkList` | 2 | `TaskKindPill, EmptyState` |
| `TaskListRow` | 2 | `TaskCardHandle{ TaskRowTitle{ TaskCardActions } }, TaskCardFacts, TaskCardFooter, ?isOpen: SubtaskRows` |
| `TeamMemberProfile` | 2 | — |
| `ThemeChooser` | 2 | `ThemeChoiceDot` |
| `TodoDeleteButton` | 2 | `[ ?tracker.isSaving: WorkingSpinner LineIcon ], FormErrorNote` |
| `WarmestRouteSection` | 2 | `( (n) LineIcon, LineIcon )` |
| `WarmthPill` | 2 | — |
| `WorkflowMapPanel` | 2 | `DashboardPanel{ LineMap, WorkflowMapLegend }` |
| `AboutStorySection` | 1 | — |
| `AboutTeamSection` | 1 | `(n) TeamMemberProfile` |
| `AcceptanceCriteriaSection` | 1 | `DashboardPanel{ (n) CriterionRow }, Modal{ SmallCapsField, FormErrorNote, SubmitButton }` |
| `AccountClosureCard` | 1 | `Badge` |
| `AccountClosuresSection` | 1 | `DashboardPanel{ (n) AccountClosureCard }` |
| `AccountEntriesTable` | 1 | `RecordsTable{ (3) RecordsCell, (3) StatementFigureCell, (5) RecordsCell, StatementFigureCell }` |
| `AccountMenuGroup` | 1 | `?!isFirst: NavGroupHeading` |
| `ActionPlaceFields` | 1 | `[ FormField ?hasProject: FormField ]` |
| `AddChecklistItemForm` | 1 | `SubmitButton, FormErrorNote` |
| `AddCustomerModal` | 1 | `Modal{ (4) FormField, FormErrorNote, Button }` |
| `AddGoalForm` | 1 | `(2) SmallCapsField, GoalHorizonField, FormErrorNote, SubmitButton` |
| `AddLeadForm` | 1 | `( ?leadKind === leadKinds.person: AddPersonForm \| ( BroughtInBySelect, SubmitButton ) )` |
| `AddParticipantForm` | 1 | `SubmitButton` |
| `AddPersonForm` | 1 | `SubmitButton` |
| `AddSupplierModal` | 1 | `Modal{ FormField, SupplierGroupField, FormField, FormErrorNote, Button }` |
| `AddTodoLine` | 1 | `[ Button FormErrorNote ]` |
| `AddWatchedThingForm` | 1 | `(3) FormField, FormErrorNote, SubmitButton` |
| `AdminActionsMenu` | 1 | `ActionsMenu{ (3) AdminMenuAction, ?!user.isAdmin: AdminMenuAction }, SetPasswordModal` |
| `AdminMenuAction` | 1 | `?tracker.isSaving: WorkingSpinner, FormErrorNote` |
| `AdminUserRow` | 1 | `AdminActionsMenu` |
| `AgeBandTotals` | 1 | — |
| `AgedDebtsTable` | 1 | `RecordsTable{ RecordsCell, (n) RecordsCell, (2) RecordsCell }` |
| `AgendaItemBriefing` | 1 | `?ownBrief !== null: OwnBriefSummary, ?briefing.canBrief: BoardBriefForm` |
| `AgendaItemEntry` | 1 | `[ Badge ?item.isAnyOtherBusiness: Badge ], ?papers.length > 0: (n) BoardPaperEntry, AgendaItemBriefing, ItemRoomTalk, ?item.held !== null: HeldPieceCard, ?item.decision !== null: ItemDecision, ItemActions` |
| `AgendaItemFields` | 1 | `FormField, [ FormField ?canRemove: Button ]` |
| `AgentSkillCadenceForm` | 1 | — |
| `AgentSkillRow` | 1 | `[ Badge CopyTextButton ], ?lastRun !== null: ?lastRun.needsAttention: Badge, AgentSkillCadenceForm` |
| `AgentSkillRunRow` | 1 | `?run.needsAttention: Badge` |
| `AgentSkillRunsPanel` | 1 | `DashboardPanel{ (n) AgentSkillRunRow }` |
| `AgentSkillsPanel` | 1 | `DashboardPanel{ (n) AgentSkillRow }` |
| `AnswerFieldInput` | 1 | `FormField` |
| `AppMockup` | 1 | `AppMockupSidebar, AppMockupTiles, AppMockupCashChart, AppMockupDecisions, AppMockupOrders` |
| `AppMockupCashChart` | 1 | — |
| `AppMockupDecisions` | 1 | — |
| `AppMockupOrders` | 1 | — |
| `AppMockupSidebar` | 1 | — |
| `AppMockupTiles` | 1 | — |
| `AppointmentImportForm` | 1 | `?appointments.length > 0: [ FormField SubmitButton ]` |
| `ApproveGoalPlanForm` | 1 | — |
| `ArchiveChatRoomForm` | 1 | `FormErrorNote, Button` |
| `AskClaudeToFindJobAdverts` | 1 | `CopyTextButton` |
| `AskClaudeToResearch` | 1 | `?clientId === null: FormField, CopyTextButton` |
| `AskClaudeToResearchPerson` | 1 | `CopyTextButton` |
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
| `AutocompleteProjectPanel` | 1 | `DashboardPanel{ (2) (n) AutocompleteRow }` |
| `AutocompleteRegisterFilter` | 1 | — |
| `AutocompleteRow` | 1 | — |
| `AutomaticSendingSwitch` | 1 | `SendingOptionRow{ ?isAdmin && isAutomatic: Button, ?isAdmin && !isAutomatic: Button }, DangerConfirmModal` |
| `AwaitingAccessNotice` | 1 | — |
| `AwaitingApprovalList` | 1 | `?canApprove: ApprovalDecisionForms` |
| `AwaitingApprovalPanel` | 1 | `DashboardPanel{ (2) AwaitingApprovalList }` |
| `BandsDisclosure` | 1 | `DisclosureMarker, BreakdownTable, ?nationalInsurance.length > 0: BreakdownTable` |
| `BankFeedPanel` | 1 | `Badge, FlashMessage, ?canManage: ( StarlingTokenForm, ?standing.isConnected: Button )` |
| `BankLineCostFields` | 1 | `[ FormField CostCodingFields ]` |
| `BankLineInvoiceField` | 1 | `FormField` |
| `BankLineMatchCell` | 1 | `Button, BankLineMatchModal` |
| `BankLineMatchModal` | 1 | `Modal{ ( ?isMoneyIn: BankLineInvoiceField \| BankLineCostFields ), FormErrorNote, Button }` |
| `BankLinesTable` | 1 | `RecordsTable{ (3) RecordsCell, (3) StatementFigureCell, RecordsCell, RecordsCell{ ?!line.isMatched: BankLineMatchCell } }` |
| `BatchResearchPrompt` | 1 | `?batchCount > 0: CopyTextButton` |
| `BatonStationNode` | 1 | — |
| `BatonTrack` | 1 | `(n) BatonStationNode` |
| `BeforeFirstUseNote` | 1 | — |
| `BiggerPictureSection` | 1 | `SectionHeading, [ WhatIfCard LivingCostsCard ]` |
| `BillDetailsCell` | 1 | `Button, BillDetailsModal` |
| `BillDetailsModal` | 1 | `Modal{ BillFields, FormErrorNote, Button }` |
| `BilledAzureCostSection` | 1 | `DashboardPanel{ [ ?hasReading && azureCost.isHalfO…: Badge Badge ] }` |
| `BilledInvoicePanel` | 1 | `DashboardPanel{ Badge, Button, ?canPay: Button, BilledLinesTable }` |
| `BilledInvoicesTable` | 1 | `DashboardPanel{ RecordsTable{ (4) RecordsCell, RecordsCell{ Badge }, RecordsCell } }` |
| `BillingScheduleForm` | 1 | `BillingScheduleSettingsFields, BillingScheduleLineRows, FormErrorNote, SubmitButton` |
| `BillingScheduleLineRow` | 1 | `[ (5) FormField Button ]` |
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
| `BooksCustomersTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `BrainConstellation` | 1 | `?hasNeurons: ConstellationOverlays` |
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
| `BreakdownCard` | 1 | `?period === resultPeriods.quarte…: QuarterlyViewNote, BreakdownTable, BandsDisclosure, EstimateExclusions` |
| `BugCausesPanel` | 1 | `DashboardPanel{ TabStrip, (n) StatTile }` |
| `BuildModelRow` | 1 | `[ (2) PointsSelect SubmitButton ], FormErrorNote` |
| `BuildModelsPanel` | 1 | `ReviewModelForm, (n) BuildModelRow, BuildModelRow` |
| `BuiltForSection` | 1 | `(n) ClientBusinessCard` |
| `BusinessBrainDrawn` | 1 | `BrainConstellation` |
| `BusinessBrainFileRow` | 1 | — |
| `BusinessBrainFilesPanel` | 1 | `DashboardPanel{ (n) BusinessBrainFileRow }` |
| `BusinessBrainFilesTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ ( ?file.isNamedByPage: Badge \| Badge ) }, (2) RecordsCell }` |
| `BusinessBrainHistoryPanel` | 1 | `DashboardPanel` |
| `BusinessBrainLinksPanel` | 1 | `DashboardPanel` |
| `BusinessBrainPageText` | 1 | `DashboardPanel{ ProseText }` |
| `BusinessBrainPagesTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `BusinessBrainQuestionRecordLinks` | 1 | — |
| `BusinessBrainSourcePanel` | 1 | `DashboardPanel` |
| `CalculatorHero` | 1 | `HeroIllustration` |
| `CalculatorSubNavigation` | 1 | — |
| `CalendarDayCell` | 1 | `(n) CalendarEntryLink` |
| `CalendarGrid` | 1 | `(n) CalendarDayCell` |
| `CalendarNavigation` | 1 | `[ Button{ LineIcon } Button Button{ LineIcon } ]` |
| `CallMeetingPanel` | 1 | `DashboardPanel{ [ (2) FormField ], FormField, (n) AgendaItemFields, [ (2) Button ] }` |
| `CampaignAudienceTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `CampaignFigureTiles` | 1 | `[ (6) StatTile ]` |
| `CardContext` | 1 | `?hasBox: AddAnythingBox` |
| `CardDiscussion` | 1 | `(n) DiscussionEntry, ?canPost: ( FormField, Button, FormErrorNote )` |
| `CardEmail` | 1 | `?approach === null: AddAnythingBox, ChangeAddressModal` |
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
| `CaseStudyBusinessSection` | 1 | `CaseStudyOutcomes` |
| `CaseStudyIntroSection` | 1 | — |
| `CaseStudyMethodSection` | 1 | — |
| `CaseStudyOutcomes` | 1 | — |
| `CashflowForecastTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `CashflowItemChangeCell` | 1 | `Button, CashflowItemModal` |
| `CashflowItemFields` | 1 | `[ (7) FormField ]` |
| `CashflowItemPlacingForm` | 1 | `[ Button FormErrorNote ]` |
| `CashflowItemsTable` | 1 | `RecordsTable{ (6) RecordsCell, RecordsCell{ CashflowItemPlacingForm }, RecordsCell{ CashflowItemChangeCell } }` |
| `CashflowSnapshotsTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `ChangeAddressModal` | 1 | `Button, Modal{ FormField, FormErrorNote, [ Button SubmitButton ] }` |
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
| `ChecklistItemRow` | 1 | `[ ( ?tracker.isSaving: WorkingSpinner \| ?item.isDone: LineIcon ) LineIcon ?tracker.errorMessage !== null: FormErrorNote ]` |
| `ChecklistPanel` | 1 | `LineIcon, ?items.length > 0: (n) ChecklistItemRow, AddChecklistItemForm, RenameChecklistModal, DangerConfirmModal` |
| `ChecklistSection` | 1 | `DashboardPanel{ (n) ChecklistPanel }, Modal{ SmallCapsField, FormErrorNote, SubmitButton }` |
| `Class2Card` | 1 | `WidgetIcon` |
| `ClientBroughtInByForm` | 1 | `FormField{ BroughtInBySelect }, FieldSaveState` |
| `ClientBusinessCard` | 1 | — |
| `ClientContinuityCopySection` | 1 | `[ (3) FormField ], SubmitButton` |
| `ClientDeletion` | 1 | `DangerConfirmModal` |
| `ClientDocumentRow` | 1 | — |
| `ClientEventLedger` | 1 | `EmptyState` |
| `ClientGroupSection` | 1 | `?children.length > 0: StagePill, ?children.length === 0 && parent…: GroupUnderForm` |
| `ClientHeader` | 1 | `LineIcon, PageTitle, ClientPremises, ClientBroughtInByForm` |
| `ClientObservations` | 1 | `?observations.length > 0: (n) ObservationRow` |
| `ClientPeopleActions` | 1 | `?canImportOfficers: SubmitButton` |
| `ClientPeopleSection` | 1 | `ClientPeopleActions, (n) PersonCard, Modal{ NewContactForm }, Modal{ ClientSetUpForm }, Modal{ ?personBeingEdited !== null: PersonFieldsForm }, Modal{ ?personToApproach !== null: AskClaudeToDraftApproach }` |
| `ClientPremises` | 1 | `?listedPage !== '': ListedWebsite` |
| `ClientProjectList` | 1 | — |
| `ClientProjectsSection` | 1 | `ClientProjectList, Modal{ AssignProjectForm }` |
| `ClientRow` | 1 | `[ ?isWebsitePitch(client.stage, we…: Badge StagePill ClientRowActions ]` |
| `ClientRowActions` | 1 | `ActionsMenu, ClientStageModal, DangerConfirmModal` |
| `ClientSetUpForm` | 1 | `(2) FormField, SubmitButton` |
| `ClientStageModal` | 1 | `Modal{ (n) StagePill, FormErrorNote, SubmitButton }` |
| `ClientSupportSection` | 1 | `SupportTaskTable` |
| `ClientTable` | 1 | `(n) ClientRow` |
| `ClosingStrip` | 1 | `LineIcon` |
| `CompaniesHouseLookResults` | 1 | `( ?companies.length === 0: EmptyState \| ProspectResultTable ), ( ?officers.length === 0: EmptyState \| OfficerResultList )` |
| `CompanyDeadlinesPanel` | 1 | `DashboardPanel{ Button, CompanyDeadlinesTable }` |
| `CompanyJobAdverts` | 1 | `FindJobAdvertsButton, (n) JobAdvertRow` |
| `CompanyNarrativeFields` | 1 | `(2) FormField` |
| `CompanyPayFields` | 1 | `[ ( FormField, ?choices.directorSalaryError: StatusIcon, ?isUnpayable: StatusIcon ) ( FormField, ?choices.runningCostsError: StatusIcon ) ]` |
| `CompanyPlaceFields` | 1 | `(2) FormField` |
| `CompanyProfileForm` | 1 | `FormErrorNote, FormField, [ FormField CompanyPlaceFields FormField CompanyScaleFields ], CompanyNarrativeFields, SubmitButton` |
| `CompanyScaleFields` | 1 | `(2) FormField` |
| `CompanyWorkingDisclosure` | 1 | `DisclosureMarker, BreakdownTable` |
| `ComparisonCard` | 1 | `?comparison.tradingRoutes: SavedTradingRoutes` |
| `ComparisonsSection` | 1 | `SectionHeading, (n) ComparisonCard` |
| `CompletionBar` | 1 | — |
| `ConstellationHud` | 1 | `ConstellationLegend` |
| `ConstellationLegend` | 1 | — |
| `ConstellationOverlays` | 1 | `ConstellationHud, ?exploration.hover !== null && s…: NeuronTooltip, ?selectedPage !== undefined: NeuronDetailPanel` |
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
| `ConversationBaton` | 1 | `?stations.length > 0: BatonTrack` |
| `ConversationComposer` | 1 | `FormErrorNote, [ HandOffPicker SubmitButton ]` |
| `CostAllocationsTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `CostCentreFilter` | 1 | `[ FormField Button ]` |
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
| `DangerConfirmForm` | 1 | `FormErrorNote, SubmitButton` |
| `DeadlinesEmailCard` | 1 | `WidgetIcon, ?isSent: DeadlinesEmailSent, ?!isSent: ( FormField, FormErrorNote, SubmitButton )` |
| `DeadlinesEmailSent` | 1 | — |
| `DecisionAnswerEntry` | 1 | `DirectorAnswerEntry` |
| `DecisionAnswerForm` | 1 | `FormField, [ (3) Button ]` |
| `DeleteTaskModal` | 1 | `( ?isTaskDone(task.status): Modal \| DangerConfirmModal{ SmallCapsField } )` |
| `DeletedTaskEntry` | 1 | `PutBackTaskModal` |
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
| `DiscoveryCallForm` | 1 | `[ (6) FormField ], FormField, FormErrorNote, SubmitButton` |
| `DiscoveryCallThankYou` | 1 | — |
| `DiscussionEntry` | 1 | — |
| `DisplayNameForm` | 1 | `SmallCapsField, FormErrorNote, SubmitButton` |
| `DocumentDetailsChange` | 1 | `Modal{ (2) FormField, DocumentStandingFields, FormErrorNote, SubmitButton }` |
| `DocumentFileView` | 1 | `PageTitle` |
| `DocumentHoldingList` | 1 | `( ?holding.documents as document (…: ReachableDocumentRow \| EmptyState )` |
| `DocumentInputList` | 1 | — |
| `DocumentNewVersion` | 1 | `Modal{ FormField, FormErrorNote, Button }` |
| `DocumentReaderBar` | 1 | `LineIcon` |
| `DocumentRemoval` | 1 | `DangerConfirmModal` |
| `DocumentSectionList` | 1 | `(n) DocumentRow` |
| `DocumentShelfEmpty` | 1 | — |
| `DocumentVersionList` | 1 | — |
| `DomainAreaRelationshipsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `DomainAreasTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `DomainContextBox` | 1 | — |
| `DomainDiagramKey` | 1 | — |
| `DomainEntityNode` | 1 | — |
| `DomainEventFacts` | 1 | — |
| `DomainExplorer` | 1 | `DomainDiagramKey, DomainMap, ( ?chosenEntity === undefined: EmptyState \| EntityPanel )` |
| `DomainGroupMembersTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `DomainGroupOutline` | 1 | — |
| `DomainMap` | 1 | `(n) DomainContextBox, (n) DomainGroupOutline, (n) DomainRelationshipLine, (n) DomainEntityNode` |
| `DomainMapPane` | 1 | `DomainExplorer, DashboardPanel{ DomainAreasTable }, DashboardPanel{ DomainAreaRelationshipsTable }` |
| `DomainQuestionsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `DomainRelationshipLine` | 1 | — |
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
| `DraftInvoiceForm` | 1 | `[ BillingCustomerField (4) FormField ], BillingScheduleLineRows, FormErrorNote, Button` |
| `DueSoonPanel` | 1 | `?deadlines.length > 0: DashboardPanel{ CompanyDeadlinesTable }` |
| `EarningTypeIcon` | 1 | — |
| `EarningTypeTiles` | 1 | `EarningTypeIcon` |
| `EarningsForm` | 1 | `EarningTypeTiles, ?form.isEmployed: BigAmountField, ?form.isSelfEmployed: SelfEmploymentFields, TaxRegionField, MoreAccurateOptions` |
| `EditGoalForm` | 1 | `(2) SmallCapsField, [ SmallCapsField GoalHorizonField PriorityField ], FormErrorNote, SubmitButton` |
| `EmailPasswordForm` | 1 | `(2) SmallCapsField, FormErrorNote, SubmitButton` |
| `EmptyTakeHome` | 1 | — |
| `EntityFieldList` | 1 | `(n) EntityFieldRow` |
| `EntityFieldRow` | 1 | `EntityLink` |
| `EntityPanel` | 1 | `DashboardPanel{ ?isOfAProject: RaiseChangeButton, EntityPlacement, EntityFieldList, ?relationships.length > 0: EntityRelationshipList, ?projectId !== null && screens.l…: EntityScreenLinks }` |
| `EntityPlacement` | 1 | `EntityLink` |
| `EntityRelationshipList` | 1 | `EntityLink` |
| `EntityScreenLinks` | 1 | — |
| `EstimateExclusions` | 1 | `DisclosureMarker` |
| `EveryPoundSection` | 1 | `SectionHeading{ LineIcon }, [ BreakdownCard YearComparisonCard TradingRoutesCard ], ?isPayingHigherRates(estimate): HighIncomeNotice` |
| `ExpenseExamples` | 1 | `DisclosureMarker` |
| `FigureBasisList` | 1 | `(n) Badge` |
| `FigureSources` | 1 | `LineIcon` |
| `FileStatementForm` | 1 | `FormField, (n) StatementLineFields, [ ?canAddRow: Button Button ], FormErrorNote` |
| `FiledEmailCells` | 1 | `(4) RecordsCell, RecordsCell{ Button }` |
| `FiledEmailsSection` | 1 | `RecordsTable{ FiledEmailCells }` |
| `FinalisePeriodForm` | 1 | `[ (2) FormField Button ]` |
| `FindJobAdvertsButton` | 1 | `Modal{ AskClaudeToFindJobAdverts }` |
| `FindingModal` | 1 | `Modal{ (2) FormField, FormErrorNote, SubmitButton }` |
| `FinishedProjectsToggle` | 1 | — |
| `FirmStepper` | 1 | `[ ?previousHref === null: LineIcon LineIcon ?nextHref === null: LineIcon LineIcon ]` |
| `FirstTermsAcceptanceForm` | 1 | `(2) FormField, Button` |
| `FirstTermsLinkField` | 1 | `FormField` |
| `FirstTermsWording` | 1 | — |
| `FollowUpRow` | 1 | — |
| `FollowUpsPanel` | 1 | `DashboardPanel{ (n) FollowUpRow }` |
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
| `GivesBackList` | 1 | `(n) SavingsFigure` |
| `GoalAutocompletePanel` | 1 | `DashboardPanel{ ?canSwitch: SubmitButton, FormErrorNote }` |
| `GoalDetailHeader` | 1 | `WorkspaceHeader{ GoalStatusPill, HeaderFacts }` |
| `GoalList` | 1 | `( ?goalSummaries as goalSummary, g…: GoalRow \| EmptyState )` |
| `GoalMeasurePanel` | 1 | `DashboardPanel{ ProseText }` |
| `GoalRow` | 1 | `[ [ PriorityControls PriorityNumberButton ] ( ?!isOpen: GoalStatusPill, ?shouldShowCompletion: ProgressTrack ) ]` |
| `GoalSelectOptions` | 1 | — |
| `GoalStatusFilter` | 1 | — |
| `GoalTaskList` | 1 | `DashboardPanel{ TaskLinkList }` |
| `GoogleSearchMenu` | 1 | — |
| `GoogleSignInButton` | 1 | — |
| `HandConnectionForm` | 1 | `[ (3) FormField Button ]` |
| `HandOffPicker` | 1 | `(2) FormField` |
| `HeaderFact` | 1 | `LineIcon` |
| `HeldPieceCard` | 1 | `[ (2) Button ]` |
| `HeroIllustration` | 1 | — |
| `HeroMockup` | 1 | `AppMockup, AssistantPhoneMockup` |
| `HeroPromiseRow` | 1 | `LineIcon, ?hasBadge: SignalBadge` |
| `HeroSection` | 1 | `DiscoveryCallButton, (n) HeroPromiseRow, HeroMockup` |
| `HighIncomeNotice` | 1 | — |
| `HomePointItem` | 1 | `LineIcon` |
| `HomePointsSection` | 1 | `(n) HomePointItem` |
| `HowItWorksSection` | 1 | `SectionHeading, PlainEnglishExplanations, FigureSources` |
| `ImageThumbnail` | 1 | — |
| `InternalItemCells` | 1 | `RecordsCell{ PriorityField }, RecordsCell{ InternalItemTitle }, RecordsCell{ OwnerPicker }, RecordsCell{ StatusSelect }, RecordsCell{ DueDateField }, RecordsCell` |
| `InternalItemTitle` | 1 | `[ ChevronIcon PriorityMarkToggle ]` |
| `InternalStatusBoard` | 1 | `[ (n) Badge ?column.items as item (item.id): StatusBoardCard ]` |
| `InternalTodoRows` | 1 | `RecordsCell, RecordsCell{ [ TodoTickTitle TodoDeleteButton ] }, RecordsCell{ TodoOwnerSelect }, RecordsCell{ StatusSelect }, RecordsCell{ DueDateField }, RecordsCell, AddTodoLine` |
| `InternalWorkBoard` | 1 | `TabStrip, DashboardPanel{ BacklogFilterBar, ( ?isTableShown: InternalWorkTable \| ?chosenView.key === internalWork…: InternalStatusBoard \| InternalWorkCalendar ) }` |
| `InternalWorkCalendar` | 1 | `CalendarNavigation{ CalendarGrid }, UndatedEntries` |
| `InternalWorkGroupHeader` | 1 | `[ ChevronIcon Button ]` |
| `InternalWorkGroupTable` | 1 | `InternalWorkGroupHeader{ ?!isFolded: RecordsTable, InternalItemCells{ ?openItemIds.has(item.id): InternalTodoRows } }` |
| `InternalWorkTable` | 1 | `(n) InternalWorkGroupTable` |
| `InviteMemberForm` | 1 | `SmallCapsField, FormErrorNote, SubmitButton` |
| `InvitePersonForm` | 1 | `SmallCapsField, FormErrorNote, SubmitButton` |
| `InvoiceApprovalSection` | 1 | `?isAwaiting && canApprove: ApprovalDecisionForms` |
| `InvoiceCostsPanel` | 1 | `DashboardPanel` |
| `InvoiceDateChangesTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `InvoiceDateHistoryPanel` | 1 | `DashboardPanel{ ?canChangeDate \|\| redateMessage …: ( FlashMessage, ?canChangeDate: InvoiceRedateForm ), InvoiceDateChangesTable }` |
| `InvoiceDocument` | 1 | `[ InvoiceDocumentParty InvoiceDocumentFacts ], InvoiceDocumentParty, BilledLinesTable, InvoiceDocumentFacts, ?isSayingHowToPay(document): InvoiceDocumentPayment` |
| `InvoiceDocumentParty` | 1 | `InvoiceDocumentFacts` |
| `InvoiceDocumentPayment` | 1 | `InvoiceDocumentFacts` |
| `InvoicePaymentForm` | 1 | `[ (2) FormField ], FormErrorNote, Button` |
| `InvoicePressesPanel` | 1 | `DashboardPanel{ FlashMessage, ?standing !== null: InvoiceApprovalSection, ?presses.canIssue && isCleared: BooksPressButton, ?presses.canSend: InvoiceSendForm, ?presses.canRecordPayment: InvoicePaymentForm, ?presses.canVoid: Button }, DangerConfirmModal` |
| `InvoiceRedateForm` | 1 | `FormField, FormErrorNote, Button` |
| `InvoiceSendForm` | 1 | `FormField, FormErrorNote, Button` |
| `InvoicesTable` | 1 | `RecordsTable{ (6) RecordsCell, RecordsCell{ Badge }, RecordsCell }` |
| `ItemActions` | 1 | `?entries.length > 0 \|\| actions.c…: ( ?entries.length > 0: (n) BoardActionEntry, ?actions.canRaiseAgain: Button ), ?actions.canRecord: BoardActionForm` |
| `ItemDecision` | 1 | `Badge, ?answers.length > 0: (n) DecisionAnswerEntry, ?decision.canAnswer: DecisionAnswerForm` |
| `ItemRoomTalk` | 1 | `?badge !== null: Badge, ?said.length > 0: (n) BoardContributionEntry` |
| `JobAdvertRow` | 1 | — |
| `JourneyLegend` | 1 | `(n) JourneyLegendSample` |
| `JourneyLegendSample` | 1 | — |
| `JourneyMapPanel` | 1 | `DashboardPanel{ LineMap, JourneyLegend }` |
| `JourneySiteMap` | 1 | `( ?lineMap === null \|\| chosenRole …: EmptyState \| JourneyMapPanel ), ViewPanel, DashboardPanel{ JourneyViewsTable }` |
| `JourneyViewsTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ ViewJourneyMarks }, RecordsCell{ ViewReachedFrom } }` |
| `KitVersionRow` | 1 | `LineIcon, KitVersionBadge` |
| `LeadConversationForm` | 1 | `(6) FormField, SubmitButton` |
| `LeadConversationRead` | 1 | — |
| `LeadConversationTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `LeadConversationsSection` | 1 | `LeadConversationTable, Modal{ LeadConversationForm }, Modal{ ?conversationBeingRead !== null: LeadConversationRead }` |
| `LeadFirstTermsSection` | 1 | `?isShown: DashboardPanel, ?address !== null: FirstTermsLinkField, ?canMakeLink: MakeFirstTermsLinkButton` |
| `LeadQuoteDocument` | 1 | `LeadQuoteLinesTable, LeadQuoteTotals` |
| `LeadQuoteLinesTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `LeadQuoteTotals` | 1 | — |
| `LeadQuoteVersions` | 1 | — |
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
| `LoanBudgetLinesTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `LoanStatementModal` | 1 | `Modal{ LoanStatementTable }` |
| `LoanStatementTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ ?row.isOverdrawn: Badge }, (3) StatementFigureCell }` |
| `LoansTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `MakeFirstTermsLinkButton` | 1 | `QuietActionButton` |
| `MakingTaxDigitalCard` | 1 | `WidgetIcon, ?isInScope: QuarterlyDeadlines` |
| `MapChangesTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `MapConfirmForm` | 1 | `FormErrorNote, SubmitButton` |
| `MapConfirmationPanel` | 1 | `DashboardPanel{ ?canConfirmMap(tally): MapConfirmForm }` |
| `MapCostForm` | 1 | `(n) MapCostRow, Button, FormErrorNote` |
| `MapCostRow` | 1 | `(2) FormField` |
| `MapProductsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `MapQuestionsTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `MarginTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `MarkAllReadForm` | 1 | `SubmitButton` |
| `MarkDeadlineDoneForm` | 1 | `Button` |
| `MeetingAgendaPanel` | 1 | `DashboardPanel{ (n) AgendaItemEntry, ?withdrawnTitles.length > 0: WithdrawnAgendaItems }` |
| `MeetingClosePanel` | 1 | `DashboardPanel{ Button }` |
| `MeetingDayOptions` | 1 | — |
| `MeetingFactsPanel` | 1 | `DashboardPanel` |
| `MeetingMinutesPanel` | 1 | `DashboardPanel{ ?minutes.latestVersion !== null: Badge, CopyTextButton, ?minutes.canAnswer && minutes.la…: MinutesAnswerForm, (n) MinutesVersionEntry }` |
| `MeetingSummary` | 1 | — |
| `MeetingTimeChoice` | 1 | `FormField{ (n) MeetingDayOptions }` |
| `MessageRow` | 1 | `?handOff !== null: LineIcon, ProseText` |
| `MileageAndHomeFields` | 1 | `[ (2) FormField ], ?form.vehicleType !== vehicleTyp…: PeriodAmountField` |
| `MinutesAnswerEntry` | 1 | `DirectorAnswerEntry` |
| `MinutesAnswerForm` | 1 | `FormField, [ (2) Button ]` |
| `MinutesVersionEntry` | 1 | `?answers.length > 0: (n) MinutesAnswerEntry` |
| `MobileNavDrawer` | 1 | `LineIcon, (n) MobileNavGroup, PortalLink, ThemeChooser` |
| `MobileNavGroup` | 1 | `NavGroupHeading` |
| `MobileTakeHomeBar` | 1 | — |
| `ModalHeader` | 1 | `Button{ LineIcon }` |
| `MoreAccurateOptions` | 1 | `DisclosureMarker, PensionField, StudentLoanFields, ?form.isEmployed: PeriodAmountField, ?form.isSelfEmployed: MileageAndHomeFields` |
| `MoreSendingOptions` | 1 | `?goingToday > 0: SendTopNow, ?readyCount > roomToday: SendOverLimit, AutomaticSendingSwitch` |
| `NameDirectorForm` | 1 | `FormField, FormErrorNote, SubmitButton` |
| `NeuronConnectionList` | 1 | `NeuronConnectionRow` |
| `NeuronConnectionRow` | 1 | `LineIcon` |
| `NeuronDetailPanel` | 1 | `LineIcon, NeuronPageGlance, NeuronConnectionList, LineIcon` |
| `NeuronPageGlance` | 1 | `?body.length > 0: ProseText` |
| `NeuronTooltip` | 1 | — |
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
| `NoLeadQuote` | 1 | `EmptyState, CopyTextButton` |
| `Notice` | 1 | `[ StatusIcon LineIcon ]` |
| `NoticeTray` | 1 | `(n) Notice` |
| `NotificationRow` | 1 | `SubmitButton` |
| `NotificationsBell` | 1 | `LineIcon` |
| `ObservationRow` | 1 | — |
| `OfferStepsSection` | 1 | `(n) OfferStepCard, DiscoveryCallButton` |
| `OfferTermsSection` | 1 | `DiscoveryCallButton` |
| `OfficeTasksTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ Badge }, RecordsCell{ ?task.hoursAWeek !== null: SavingsFigure }, RecordsCell{ ?task.hoursBackAWeek !== null: SavingsFigure } }` |
| `OfficerResultList` | 1 | `SubmitButton` |
| `OptionalClauseCard` | 1 | `DocumentProse` |
| `OptionalClauseList` | 1 | `?clauses.length > 0: (n) OptionalClauseCard` |
| `OrganisationBadge` | 1 | — |
| `OrganisationBillingPanel` | 1 | `Button, ( ?billing.schedules as schedule (…: BillingScheduleSection \| EmptyState ), ?billing.azureCost !== null: BilledAzureCostSection, ?serviceEnding !== null && hasSe…: ServiceEndConfirmationsSection, BilledInvoicesTable, ?openForm !== null: Modal{ BillingScheduleForm }` |
| `OrganisationConnectorPanel` | 1 | `DashboardPanel{ CopyTextButton }` |
| `OrganisationDataPanel` | 1 | `Button, DashboardPanel, DashboardPanel{ RecordsTable{ OrganisationExportCells } }` |
| `OrganisationDetailInput` | 1 | `FormField` |
| `OrganisationDetailList` | 1 | — |
| `OrganisationDetailsForm` | 1 | `OrganisationDetailsFields, FormErrorNote, SubmitButton` |
| `OrganisationDetailsPanel` | 1 | `?canManage: Button, [ (n) DashboardPanel{ OrganisationDetailList } OrganisationConnectorPanel ], Modal{ OrganisationDetailsForm }` |
| `OrganisationDirectorCells` | 1 | `RecordsCell{ PersonLine }, RecordsCell, ?canName: RecordsCell{ ?director.accountId !== null: Button }` |
| `OrganisationDirectorsPanel` | 1 | `?canNameAnother: Button, DashboardPanel{ RecordsTable{ OrganisationDirectorCells } }, Modal{ NameDirectorForm }` |
| `OrganisationExportCells` | 1 | `RecordsCell, RecordsCell{ PersonLine }, RecordsCell` |
| `OrganisationMemberCells` | 1 | `RecordsCell{ PersonLine }, RecordsCell{ Badge }, RecordsCell, ?canManage: RecordsCell{ Button }, Button` |
| `OrganisationModuleCells` | 1 | `RecordsCell, RecordsCell{ Badge }, ?canSwitch: RecordsCell{ Button }` |
| `OrganisationModulesPanel` | 1 | `DashboardPanel{ RecordsTable{ OrganisationModuleCells } }` |
| `OrganisationOverviewTabs` | 1 | `TabStrip, ( ?shownTab === organisationOvervi…: OrganisationPeoplePanel \| ?shownTab === organisationOvervi…: OrganisationDetailsPanel \| ?shownTab === organisationOvervi…: OrganisationModulesPanel \| ?shownTab === organisationOvervi…: OrganisationDirectorsPanel \| ?shownTab === organisationOvervi…: OrganisationBillingPanel \| ?shownTab === organisationOvervi…: OrganisationDataPanel )` |
| `OrganisationPeoplePanel` | 1 | `?canManage: Button, DashboardPanel{ RecordsTable{ OrganisationMemberCells } }, ?accountClosures.length > 0: AccountClosuresSection, Modal{ InviteMemberForm }, ?memberAwaitingRemoval !== null: DangerConfirmModal` |
| `OrganisationPicker` | 1 | `[ FormField Button ]` |
| `OrganisationRegister` | 1 | `(n) OrganisationRow` |
| `OrganisationRow` | 1 | — |
| `OrganisationsPageHeader` | 1 | `WorkspaceHeader` |
| `OutboxMailIcon` | 1 | `LineIcon` |
| `OwnBriefSummary` | 1 | — |
| `OwnClaudePanel` | 1 | `DashboardPanel{ [ Badge ?ownClaude.isAskingFirst: Badge ], ?ownClaude.canChange: ( [ (2) SeatSettingForm ], SteerNoteForm ), SteerNotesList }` |
| `PackChoiceList` | 1 | — |
| `PackCommentForm` | 1 | `FormErrorNote, (2) FormField, Button` |
| `PackCountersignPanel` | 1 | `PackSignerFields, Button, FormErrorNote` |
| `PackSendingPanel` | 1 | `Button, FormErrorNote` |
| `PackSignForm` | 1 | `FormErrorNote, PackSignerFields, Button` |
| `PageSkeleton` | 1 | — |
| `PanelTabs` | 1 | `TabStrip` |
| `ParitySummary` | 1 | — |
| `ParticipantChip` | 1 | `LineIcon` |
| `PayRunApprovalPanel` | 1 | `DashboardPanel{ ?canPress: BooksPressButton }` |
| `PayRunDayForm` | 1 | `[ FormField Button ]` |
| `PayRunDraftForm` | 1 | `(n) PayeeTickRow, FormErrorNote, Button` |
| `PayRunLinesTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `PayRunsTable` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ Badge }, RecordsCell, RecordsCell{ ?run.status === drawnUpRun: BooksPressButton } }` |
| `PayablesTable` | 1 | `RecordsTable{ RecordsCell{ ?payable.isOverdue: Badge }, (4) RecordsCell, RecordsCell{ Badge } }` |
| `PayeeTickRow` | 1 | — |
| `PaymentTimeline` | 1 | — |
| `PaymentsOnAccountCard` | 1 | `WidgetIcon` |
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
| `PersonProfileFacts` | 1 | `?hasProfile: ProfileSummary, ?career.length > 0: PositionList, ?education.length + qualificatio…: ( PositionList, CredentialList ), ?skills.length > 0: CredentialList` |
| `PersonProfileFields` | 1 | `(5) FormField` |
| `PersonRow` | 1 | `[ PersonInitials ?canRemove: LineIcon ]` |
| `PickMoreProspectsForm` | 1 | `Button` |
| `PickedFirmDirectorsTable` | 1 | `RecordsTable{ (2) RecordsCell, RecordsCell{ ?held === null: Button } }` |
| `PickedFromNote` | 1 | — |
| `PipelineFilters` | 1 | `?isFitShown \|\| isCashShown: ?isFitShown: (n) CountedFilterChip, ?isCashShown: (n) CountedFilterChip` |
| `PipelineFirmList` | 1 | — |
| `PipelineReadingPanel` | 1 | `( ?card === null: EmptyState \| ( [ CardTitle ?stepping !== null: FirmStepper ], ?ranking !== null: RankControls, ?card.summary !== null: CardFit, FirmCardView ) ), ?ranking !== null: LineUpControls, FirmActions` |
| `PitchStepTabs` | 1 | `TabStrip` |
| `PlainEnglishExplanations` | 1 | `DisclosureMarker` |
| `PointsSelect` | 1 | `InlineField` |
| `PortalClaudeAbilities` | 1 | `DashboardPanel` |
| `PortalClaudePlanRow` | 1 | — |
| `PortalClaudePlanSteps` | 1 | `DashboardPanel{ (n) PortalClaudePlanRow }` |
| `PortalConnectorAddress` | 1 | `DashboardPanel{ CopyTextButton }` |
| `PortalEnvironmentLink` | 1 | `?environmentUrl !== '': LineIcon` |
| `PortalFrame` | 1 | `FrameSideBar, ?isDrawerOpen: FrameDrawer, FrameTopBar{ ?openProject !== null: ProjectSwitcher }` |
| `PortalGoalList` | 1 | `DashboardPanel{ ?goals.length > 0: (n) PortalGoalRow }` |
| `PortalHeader` | 1 | `[ BrandWordmark ?isSignedIn: SubmitButton ?!isSignedIn: SignInLink ]` |
| `PortalInviteForm` | 1 | `DashboardPanel{ (3) SmallCapsField, FormErrorNote, SubmitButton }` |
| `PortalOnePrompt` | 1 | `DashboardPanel{ CopyTextButton }` |
| `PortalPackDocumentList` | 1 | `EmptyState` |
| `PortalPeopleList` | 1 | `DashboardPanel{ (n) PortalPersonRow }` |
| `PortalPersonActions` | 1 | `SubmitButton, FormErrorNote, DangerConfirmModal` |
| `PortalPersonRow` | 1 | `?canManage: PortalPersonActions` |
| `PortalProjectList` | 1 | `DashboardPanel{ ?projects.length > 0: (n) PortalProjectRow }` |
| `PortalProjectRow` | 1 | `[ PortalEnvironmentLink ProjectStatusBadge ], (n) PortalGoalRow` |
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
| `PreOnboardingAnswersList` | 1 | — |
| `PreOnboardingQuestionFields` | 1 | `(n) AnswerFieldInput` |
| `PreOnboardingReplyPanel` | 1 | `DashboardPanel{ Badge, ?invitation.answeredAt !== null: PreOnboardingAnswersList }` |
| `PreOnboardingSection` | 1 | `?hasReplied: (n) PreOnboardingReplyPanel` |
| `ProductBrandTable` | 1 | `RecordsTable{ (2) RecordsCell }` |
| `ProductStationStateLine` | 1 | — |
| `ProductStationsTable` | 1 | `RecordsTable{ (4) RecordsCell, RecordsCell{ ProductStationStateLine } }` |
| `ProductWorkflowMapView` | 1 | `( ?stations.length === 0 \|\| shownL…: EmptyState \| ( WorkflowMapPanel, DashboardPanel{ ProductStationsTable } ) )` |
| `ProfileSummary` | 1 | `?about !== null: ProseText, ?facts.profileCaptureId !== null: CaptureSourceLink` |
| `ProjectActionsMenu` | 1 | `ActionsMenu` |
| `ProjectBoard` | 1 | `ProjectsTabs, ( ?shownTab === priorityTasksTab: WaitingOnYouList \| ( ProjectFilterBar, ( ProjectTable, ProjectPagination ) ) )` |
| `ProjectDashboard` | 1 | `ProjectPulseStrip, PanelTabs, InternalWorkBoard, [ (2) GoalListPanel ProjectPeoplePanel ]` |
| `ProjectDatabaseFields` | 1 | `[ SmallCapsField ?hasDatabase: SmallCapsField ], ?isAzureSql: [ (3) SmallCapsField ]` |
| `ProjectDetailHeader` | 1 | `ProjectPageHeader{ ( ?isInternalProject: InternalProjectBadge \| KitVersionBadge ), ProjectHeaderMenu{ HeaderFacts } }, Modal{ EditProjectForm }` |
| `ProjectEditModals` | 1 | `Modal{ EditProjectForm }, DangerConfirmModal` |
| `ProjectFilterBar` | 1 | `FinishedProjectsToggle` |
| `ProjectHeaderMenu` | 1 | `ActionsMenu` |
| `ProjectNameLink` | 1 | `?project.isInternal: InternalProjectBadge` |
| `ProjectNewTaskModal` | 1 | `Modal{ ( ?isInternalSide: NewInternalTaskForm \| NewTaskForm ) }` |
| `ProjectOrganisationCell` | 1 | `OrganisationBadge` |
| `ProjectOwnerCell` | 1 | — |
| `ProjectPositionField` | 1 | `PriorityField` |
| `ProjectPriorityCell` | 1 | `[ PriorityControls PriorityNumberButton ]` |
| `ProjectPulseStrip` | 1 | `[ (4) StatTile ]` |
| `ProjectRow` | 1 | `ProjectTaskTally, ProjectPriorityCell{ ProjectNameLink, ProjectStatusBadge, ProjectOwnerCell, ProjectOrganisationCell, KitVersionBadge, ProjectStatusBadge, ?project.taskCount > 0: CompletionBar, ?project.isYours: ProjectActionsMenu }` |
| `ProjectStatePanel` | 1 | `DashboardPanel` |
| `ProjectSwitcher` | 1 | `FramePicker` |
| `ProjectTable` | 1 | `ProjectTableHeader, ( ?rows as row (row.id): ProjectRow \| EmptyState )` |
| `ProjectTableHeader` | 1 | — |
| `ProjectTaskTally` | 1 | `AssignedToYouNote` |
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
| `ProspectSearchForm` | 1 | `(2) FormField, SubmitButton` |
| `ProspectSeedFields` | 1 | — |
| `PutBackTaskModal` | 1 | `DangerConfirmModal` |
| `QuarterlyDeadlines` | 1 | — |
| `QuarterlyViewNote` | 1 | — |
| `RaiseChangeModal` | 1 | `Modal{ NewTaskForm }` |
| `RaiseNewsStoryForm` | 1 | `(2) FormField, FormErrorNote, SubmitButton` |
| `RankControls` | 1 | `[ Button (2) Button{ ArrowIcon } Button ]` |
| `ReachableDocuments` | 1 | `?holdings.length > 0: (n) DocumentHoldingList` |
| `ReadingOrderMoves` | 1 | `[ Button (2) Button{ ArrowIcon } ]` |
| `ReadingOrderTable` | 1 | `RecordsTable{ (6) RecordsCell, RecordsCell{ ReadingOrderMoves } }` |
| `ReadyRankingList` | 1 | `ReadyRankingRow{ TabStrip, ?isTicking: TickedLineUpBar }` |
| `ReadyRankingRow` | 1 | — |
| `RecordApproverForm` | 1 | `[ Button FormErrorNote ]` |
| `RecordApproversTable` | 1 | `RecordsTable{ RecordsCell, RecordsCell{ ?canChoose && !approver.isFixed: RecordApproverForm }, RecordsCell }` |
| `RecordChaseForm` | 1 | `ChaseInvoiceTicks, [ (2) FormField ], FormField, [ (3) FormField ], Button, FormErrorNote` |
| `RecordCostForm` | 1 | `[ (3) FormField CostCodingFields BillFields ], FormErrorNote, Button` |
| `RecordsTableHead` | 1 | `LineIcon` |
| `RecordsTableSkeleton` | 1 | — |
| `RegisterStageTabs` | 1 | `TabStrip` |
| `RenameChecklistModal` | 1 | `Modal{ SmallCapsField, FormErrorNote, SubmitButton }` |
| `ReplyForm` | 1 | `(3) FormField, Button` |
| `ReportListTable` | 1 | `RecordsTable{ (3) RecordsCell }` |
| `RequestedGoalSection` | 1 | `?canAnswer: ApproveGoalPlanForm, DesignRequestRow` |
| `ResearchTools` | 1 | `[ GoogleSearchMenu ?isResearching: CopyTextButton CopyTextButton ]` |
| `ResolveSupportTaskForm` | 1 | `FormErrorNote, SubmitButton` |
| `ResultPeriodToggle` | 1 | — |
| `ReviewModelForm` | 1 | `FormErrorNote, [ FormField SubmitButton SavedAt ]` |
| `SalesLeaderboardTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `SalesScoreboardTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `SalesSkillHistory` | 1 | `(n) SalesSkillVersionRow` |
| `SalesSkillPanel` | 1 | `DashboardPanel{ FormField, SubmitButton, SalesSkillHistory }` |
| `SalesSkillVersionRow` | 1 | `SubmitButton` |
| `SavedAt` | 1 | — |
| `SavedTradingRoutes` | 1 | — |
| `ScreenTools` | 1 | — |
| `SeatSettingForm` | 1 | `Button` |
| `SegmentLegend` | 1 | — |
| `SelfAssessmentBillCard` | 1 | `WidgetIcon, ?plan: PaymentTimeline, BreakdownTable` |
| `SelfAssessmentSection` | 1 | `SectionHeading, [ SelfAssessmentBillCard ?paymentsOnAccount: PaymentsOnAccountCard MakingTaxDigitalCard Class2Card ]` |
| `SelfEmploymentFields` | 1 | `( ?form.earningType === earningTyp…: BigAmountField \| PeriodAmountField ), PeriodAmountField, ExpenseExamples, ToggleSwitch{ ?isCisSubcontractor: PeriodAmountField }` |
| `SendOverLimit` | 1 | `SendingOptionRow{ Button }, DangerConfirmModal` |
| `SendTopNow` | 1 | `SendingOptionRow{ Button }, DangerConfirmModal` |
| `SendingFigure` | 1 | — |
| `SendingStrip` | 1 | `[ [ SendingFigure SendingFigure{ SendingFigure } ] ?roomToLineUp > 0: Button Button ], ?isShowingOptions: MoreSendingOptions` |
| `SentFileList` | 1 | — |
| `SequenceStepNode` | 1 | `TaskReferenceLink{ ?look.isTicked: LineIcon }, TaskReferenceLink` |
| `SequenceTrack` | 1 | `(n) SequenceStepNode` |
| `ServiceEndConfirmationCard` | 1 | `Badge, ?confirmation.email !== null && …: ServiceEndEmailPreview, ?isSent: ServiceEndExitSteps, ?isReadyToSend(confirmation): SubmitButton, ?isHeld: SubmitButton` |
| `ServiceEndConfirmationsSection` | 1 | `DashboardPanel{ SubmitButton, (n) ServiceEndConfirmationCard }` |
| `ServiceEndExitStepRow` | 1 | `( ?taken.email !== null && taken.r…: ServiceEndEmailPreview \| [ ?row.needsDetail: FormField SubmitButton ] )` |
| `ServiceEndExitSteps` | 1 | `(n) ServiceEndExitStepRow` |
| `SetPasswordModal` | 1 | `Modal{ SmallCapsField, FormErrorNote, SubmitButton }` |
| `SignInLink` | 1 | — |
| `SimilarTasksNotice` | 1 | — |
| `SiteFooter` | 1 | `[ NewsletterFooterSignUp BrandWordmark ]` |
| `SiteHeader` | 1 | `[ BrandWordmark [ PortalLink DiscoveryCallButton AccountMenu ] MobileMenuButton ], ?isMobileMenuOpen: MobileNavDrawer` |
| `Skeleton` | 1 | — |
| `SkillAreaList` | 1 | — |
| `SkipFirmButton` | 1 | `Button, Modal{ FormField, FormErrorNote, [ (2) Button ] }` |
| `StageChips` | 1 | — |
| `StageDots` | 1 | — |
| `StagedTaskRow` | 1 | `?task.pullRequestUrl !== '': LineIcon` |
| `StagedTasksPanel` | 1 | `HeaderFacts, DashboardPanel{ (n) StagedTaskRow }` |
| `StarlingTokenForm` | 1 | `FormField, FormErrorNote, Button` |
| `StatementBalancesPanel` | 1 | `DashboardPanel` |
| `StatementLineFields` | 1 | — |
| `StatementLineMatchForm` | 1 | `[ Button FormErrorNote ]` |
| `StatementLinesTable` | 1 | `RecordsTable{ (4) RecordsCell, RecordsCell{ StatementLineMatchForm } }` |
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
| `StripeEventsToCheckTable` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ Badge }, RecordsCell, RecordsCell{ Button } }` |
| `StudentLoanFields` | 1 | `FormField` |
| `SubtaskList` | 1 | `DashboardPanel{ TaskLinkList }` |
| `SubtaskRows` | 1 | `(n) TaskListRow` |
| `SuggestDistrictsForm` | 1 | `(2) FormField` |
| `SuggestedDistrictTick` | 1 | — |
| `SuggestedDistricts` | 1 | `(n) SuggestedDistrictTick` |
| `SummariseReadyPrompt` | 1 | `?batch.length > 0: CopyTextButton` |
| `SupplierBillsTable` | 1 | `RecordsTable{ (7) RecordsCell, RecordsCell{ BillDetailsCell } }` |
| `SupplierSettingsForm` | 1 | `[ SupplierGroupField FormField FormErrorNote Button ]` |
| `SuppliersTable` | 1 | `RecordsTable{ (5) RecordsCell }` |
| `SupportTaskFacts` | 1 | `?task.resolution !== '': ProseText` |
| `SupportTaskTable` | 1 | `RecordsTable{ (4) RecordsCell }` |
| `TakeHomeActions` | 1 | `[ (2) LineIcon ]` |
| `TakeHomeCard` | 1 | `ResultPeriodToggle, ?!isLoss: ( TakeHomeDonut, SegmentLegend ), TakeHomeNote` |
| `TakeHomeDonut` | 1 | — |
| `TakeHomeEstimatePanel` | 1 | `TakeHomePanel{ ?estimate: TakeHomeCard, TakeHomeActions, EmptyTakeHome }` |
| `TakeHomeNote` | 1 | `StatusIcon` |
| `TakeHomePageHead` | 1 | `PageMeta` |
| `TakeHomePanel` | 1 | — |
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
| `TaskFactsPanel` | 1 | `DashboardPanel{ PriorityMarkToggle, ?task.dueDate !== null: TaskDueDate, TaskAutocompleteFact }` |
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
| `TaxRegionField` | 1 | `FormField` |
| `TaxRegistrationsForm` | 1 | `DashboardPanel{ (2) FormField, Button }` |
| `TaxYearSelect` | 1 | `InlineField` |
| `TeamPickerFieldset` | 1 | — |
| `TeamSection` | 1 | `(n) TeamMemberProfile` |
| `TeamWorkFilterBar` | 1 | `(n) CountedFilterChip` |
| `TeamWorkTable` | 1 | `RecordsTable{ (3) RecordsCell, RecordsCell{ OwnerPicker }, RecordsCell{ Badge }, RecordsCell }` |
| `ThemeChoiceDot` | 1 | — |
| `TickedLineUpBar` | 1 | `?hasTicked: Button, Button, ?!isAllTicked: Button` |
| `TodoOwnerSelect` | 1 | `FieldSaveState` |
| `TodoStatusForm` | 1 | `FieldSaveState` |
| `TodoTickTitle` | 1 | `[ ?isDone: LineIcon FieldSaveState ]` |
| `ToggleSwitch` | 1 | — |
| `TradingRouteNotes` | 1 | `LineIcon, DisclosureMarker` |
| `TradingRouteTiles` | 1 | — |
| `TradingRoutesCard` | 1 | `TradingRouteTiles, CompanyPayFields, ?company: CompanyWorkingDisclosure, TradingRouteNotes` |
| `TransferOwnershipForm` | 1 | `SmallCapsField, FormErrorNote, SubmitButton` |
| `TrustFactForm` | 1 | `(5) FormField, SubmitButton` |
| `TrustFactList` | 1 | `( ?facts.length === 0: EmptyState \| ?fact.hasLapsed: Badge )` |
| `UndatedEntries` | 1 | `Badge, ?entries as entry (entry.id): CalendarEntryLink` |
| `UserStoryFields` | 1 | `?isUserStory: [ (3) FormField ]` |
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
| `WaitingPanelTable` | 1 | `DashboardPanel{ RecordsTable{ (3) RecordsCell } }` |
| `WaitingTaskRow` | 1 | — |
| `WatchListSuggestionLine` | 1 | — |
| `WatchListSuggestionsForm` | 1 | `(n) WatchListSuggestionLine, FormErrorNote, SubmitButton` |
| `WatchedThingCells` | 1 | `(4) RecordsCell, ?canKeep: RecordsCell{ Button }` |
| `WeekEntriesTable` | 1 | `RecordsTable{ (6) RecordsCell }` |
| `WhatIfCard` | 1 | `WidgetIcon` |
| `WhatWeDoSection` | 1 | `(n) OfferStepCard, [ DiscoveryCallButton BrandWordmark ]` |
| `Wireframe` | 1 | `WireframeNode` |
| `WireframeNode` | 1 | `?depth <= deepestDrawn: (n) ( ?isContainer: (n) Self \| WireframeShape )` |
| `WireframeShape` | 1 | — |
| `WithdrawnAgendaItems` | 1 | — |
| `WorkflowMapLegend` | 1 | `(n) LegendSample` |
| `WorkflowMapTablePane` | 1 | `MapChangesTable, MapProductsTable, PeopleInTheLoopTable, MapQuestionsTable, DashboardPanel` |
| `WriteChaserForm` | 1 | `ChaseInvoiceTicks, (4) FormField, Button, FormErrorNote` |
| `YearComparisonCard` | 1 | — |
| `+error` | 0 | `PageTitle, ?!isNotFound: FormErrorNote` |
| `+layout` | 0 | `?slowNavigation.isShowingSkeleton: PageSkeleton, ?isFramed: PortalFrame, ?!isFramed: ( NavigationProgressLine, ?isPortal: PortalHeader, ?!isPortal: SiteHeader, SiteFooter ), NoticeTray` |
| `+page` | 0 | `PageMeta, HeroSection, (2) HomePointsSection, WhatWeDoSection, BuiltForSection, TeamSection, DiscoveryCallSection` |
