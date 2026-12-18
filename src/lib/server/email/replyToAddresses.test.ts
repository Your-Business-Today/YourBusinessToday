import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

const sourceFolder = 'src';
const replyToSetting = /\breplyTo: ([\w.]+)/g;

const whereRepliesGo = {
	theConsultingMailbox: ['companyDetails.consultingEmail', 'consultingMailbox'],
	theSellersCompanyEmailInTheBooks: ['seller.email'],
	theProspectWhoBookedTheMeeting: ['meeting.toEmail'],
	theReplyAddressTheSiteReceives: ['replyAddress'],
	theProspectWhoReplied: ['reply.fromEmail'],
	theMailboxOfThePhoneLineCalled: ['addressing.to']
};

const repliesByEmail: Record<string, string[]> = {
	'src/lib/server/accountClosure/confirmAccountClosed.ts': whereRepliesGo.theConsultingMailbox,
	'src/lib/server/approaches/approachEmail.ts': whereRepliesGo.theReplyAddressTheSiteReceives,
	'src/lib/server/books/sellersCopy.ts': whereRepliesGo.theSellersCompanyEmailInTheBooks,
	'src/lib/server/documentSigning/completeSigning.ts': whereRepliesGo.theConsultingMailbox,
	'src/lib/server/documentSigning/sendSigningLink.ts': whereRepliesGo.theConsultingMailbox,
	'src/lib/server/leadNo/sendDeletionCertificate.ts': whereRepliesGo.theConsultingMailbox,
	'src/lib/server/phoneLines/callEmails/sendCallEmail.ts': whereRepliesGo.theMailboxOfThePhoneLineCalled,
	'src/lib/server/newsletter/newsletterEmail.ts': whereRepliesGo.theConsultingMailbox,
	'src/lib/server/preOnboarding/meetingInviteEmail.ts': [...whereRepliesGo.theConsultingMailbox, ...whereRepliesGo.theProspectWhoBookedTheMeeting],
	'src/lib/server/preOnboarding/preOnboardingEmail.ts': whereRepliesGo.theConsultingMailbox,
	'src/lib/server/receivedReplies/forwardToConsulting.ts': whereRepliesGo.theProspectWhoReplied,
	'src/lib/server/serviceEnding/exitSteps/claimExitStep.ts': whereRepliesGo.theConsultingMailbox,
	'src/lib/server/serviceEnding/sendServiceEndConfirmation.ts': whereRepliesGo.theConsultingMailbox
};

function sourceFilesUnder(folder: string): string[] {
	return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
		const path = join(folder, entry.name);
		if (entry.isDirectory()) return sourceFilesUnder(path);
		return [relative('.', path)];
	});
}

function replyToSettingsIn(path: string): string[] {
	const source = readFileSync(path, 'utf8');
	return [...source.matchAll(replyToSetting)].map(([, address]) => address);
}

function unagreedSettingsIn(path: string): string[] {
	const agreed = repliesByEmail[path] ?? [];
	return replyToSettingsIn(path)
		.filter((address) => !agreed.includes(address))
		.map((address) => `${path} sends replies to ${address}`);
}

const emailSources = sourceFilesUnder(sourceFolder).filter((path) => path.endsWith('.ts') && !path.endsWith('.test.ts'));

describe('replies to an email reach a business mailbox, never a person’s login', () => {
	it('finds the Reply-To settings it knows of, so a broken reading cannot pass by finding none', () => {
		expect(replyToSettingsIn('src/lib/server/approaches/approachEmail.ts')).toEqual(['replyAddress']);
	});

	it('sets a Reply-To only where the table of cases names the mailbox it is', () => {
		expect(emailSources.flatMap(unagreedSettingsIn)).toEqual([]);
	});

	it('names no email in the table that sets no Reply-To', () => {
		const namedButSilent = Object.keys(repliesByEmail).filter((path) => replyToSettingsIn(path).length === 0);
		expect(namedButSilent).toEqual([]);
	});
});
