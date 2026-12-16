import type { HistoryStep } from './firmHistory';
import type { LinkedFirm } from '../prospectLinks/linkedFirm';
import type { DiscussionMessage } from '../approachDiscussion/discussionMessage';
import type { RecordedChange } from '../changes/recordedChange';
import type { ContextItem } from '../prospectContext/contextItem';
import type { KeyFinancials } from '../prospectSummary/keyFinancials';
import type { PickedFirmDirector } from '../pickedProspects/pickedFirmDirector';
import type { PipelineStage } from './pipelineStages';
import type { ProspectApproach } from '../approaches/approach';
import type { ApproachTestLabel } from '../approaches/approachTestLabel';
import type { ProspectFinding } from '../prospectResearch/prospectFinding';
import type { ProspectSummary } from '../prospectSummary/prospectSummary';
import type { ResearchTopic } from '../prospectResearch/researchTopics';
import type { RouteShown } from '../routeDisplay';

/** One firm opened on the Pipeline: its key financials and summary, what we found, its people, the firms it is linked with and what was added, on one side; the email written from it, and the discussion on that email, on the other. */
export type FirmCard = {
	companyNumber: string;
	name: string;
	stage: PipelineStage;
	line: string;
	whyPicked: string;
	financials: KeyFinancials;
	summary: ProspectSummary | null;
	research: { topic: ResearchTopic; kept: ProspectFinding | null }[];
	people: PickedFirmDirector[];
	linked: LinkedFirm[];
	context: ContextItem[];
	hasContextSinceEmail: boolean;
	history: HistoryStep[];
	changes: RecordedChange[];
	leadHref: string | null;
	meetingHref: string | null;
	route: RouteShown | null;
	approach: ProspectApproach | null;
	testLabel: ApproachTestLabel;
	discussion: DiscussionMessage[];
};
