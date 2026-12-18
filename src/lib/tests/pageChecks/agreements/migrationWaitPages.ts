import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { nothingMadeUp } from '../standIn/madeUpData';
import {
	brandHolding,
	chatbotHolding,
	chatRoomHolding,
	demoCopyHolding,
	madeUpChatbotId,
	madeUpDemoToken,
	madeUpProjectId,
	madeUpRoomId,
	projectBrandHolding
} from '../madeUp/madeUpMigrationWaitPages';
import type { PageAgreement } from './pageAgreement';

const brandFilesAreAChecklist = 'The brand files table is a checklist of what each platform needs and whether it is kept; a file is added with the form beneath it.';
const organisationPages = `/organisations/${madeUpOrganisationId}`;

export const organisationBrandAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/brand',
	agreed: "The organisation's brand kit as it holds everywhere, what waits for approval, the products with a brand of their own, the paid campaigns and the brand files, with the way to the month's plan and the photos and videos.",
	visits: [{ name: 'with nothing of the brand kept yet', address: `${organisationPages}/brand`, isSignedIn: true, isEmpty: true, madeUp: brandHolding, mustShow: ['Brand kit', 'Waiting for approval', 'Paid campaigns'], mustOffer: ['The month’s plan', 'Photos and videos'], rowsAreOnlyRead: brandFilesAreAChecklist }]
};

export const projectBrandAgreement: PageAgreement = {
	route: '/projects/[projectId]/brand',
	agreed: "A product's brand, read over its organisation's: its brand files and kit, with the way to the organisation's own brand.",
	visits: [{ name: 'with nothing of the brand kept yet', address: `/projects/${madeUpProjectId}/brand`, isSignedIn: true, isEmpty: true, madeUp: projectBrandHolding, mustShow: ['Harbour Lane Portal'], mustOffer: ['See Harbour Lane Consulting’s brand'], rowsAreOnlyRead: brandFilesAreAChecklist }]
};

export const chatRoomAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/chat/[roomId=uuid]',
	agreed: 'One chat room of the organisation: what has been said in it, its decisions and whiteboards, the other rooms beside it, and a box to say something.',
	visits: [{ name: 'with nothing said yet', address: `${organisationPages}/chat/${madeUpRoomId}`, isSignedIn: true, isEmpty: true, madeUp: chatRoomHolding, mustShow: ['General', 'Nothing has been said in this room yet.'], mustOffer: ['Send'] }]
};

export const chatbotQuestionsAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/business-brain/chatbots/[chatbotId=uuid]/questions',
	agreed: 'The questions asked of one chatbot, how long the record of them is kept, and what has been deleted from it, with a way to download the record.',
	visits: [{ name: 'with no question asked yet', address: `${organisationPages}/business-brain/chatbots/${madeUpChatbotId}/questions`, isSignedIn: true, isEmpty: true, madeUp: chatbotHolding, mustShow: ['Questions asked of Pricing helper', 'How long the record is kept'], mustOffer: ['Download CSV'], rowsAreOnlyRead: 'The record of deletions is only read: nothing on it is ever changed.' }]
};

export const demoStartAgreement: PageAgreement = {
	route: '/demo',
	agreed: 'The public demo: what connecting one’s own Claude to a made-up business does, and a press to start a private copy.',
	visits: [{ name: 'as anyone sees it', address: '/demo', isSignedIn: false, isEmpty: false, madeUp: () => nothingMadeUp, mustShow: ['Claude'], mustOffer: [] }]
};

export const demoCopyAgreement: PageAgreement = {
	route: '/demo/[token]',
	agreed: 'A prospect’s private copy of the demo business: where its money leaks and its opportunities, the address to connect their Claude to, and a press to start again.',
	visits: [{ name: 'a copy started today', address: `/demo/${madeUpDemoToken}`, isSignedIn: false, isEmpty: false, madeUp: demoCopyHolding, mustShow: [`/api/demo/${madeUpDemoToken}/mcp`], mustOffer: [], rowsAreOnlyRead: 'The questions to ask, the notes learned and the activity are read, to be asked of Claude, not pressed.' }]
};

/** The pages whose readers stopped answering empty before their migration, each opened so a missing table is seen. */
export const migrationWaitPageAgreements: PageAgreement[] = [organisationBrandAgreement, projectBrandAgreement, chatRoomAgreement, chatbotQuestionsAgreement, demoStartAgreement, demoCopyAgreement];
