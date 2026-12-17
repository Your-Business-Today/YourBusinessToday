import { env } from '$env/dynamic/private';
import type { GovTalkSender } from '$lib/data/books/cis/govTalk/govTalkMessage';
import { vendorVersionOfThisDeploy } from '$lib/server/books/hmrc/hmrcAccess';

/** The Vercel settings that hold YBT's vendor ID from HMRC's Software Developer Support Team and its test credentials. */
export const TransactionEngineSettingNames = {
	vendorId: 'HMRC_TE_VENDOR_ID',
	testSenderId: 'HMRC_TE_TEST_SENDER_ID',
	testPassword: 'HMRC_TE_TEST_PASSWORD'
} as const;

/** HMRC's External Test Service, where every CIS message goes until live filing with the contractor's own sign-in is built. */
export const testTransactionEngine = {
	submitAddress: 'https://test-transaction-engine.tax.service.gov.uk/submission',
	pollAddress: 'https://test-transaction-engine.tax.service.gov.uk/poll'
} as const;

const productName = 'Your Business Today';
const shortCommitLength = 8;

/** What the CIS pages and the connector say while YBT has no vendor ID, naming the settings it needs. */
export const transactionEngineNotSetUp =
	`YBT is not registered with HMRC's Transaction Engine yet: the site needs the Vercel settings ${TransactionEngineSettingNames.vendorId}, ` +
	`${TransactionEngineSettingNames.testSenderId} and ${TransactionEngineSettingNames.testPassword} from HMRC's Software Developer Support ` +
	'Team (the task "Register YBT with HMRC\'s Software Developer Support Team for a CIS vendor ID and test credentials" sets them).';

/** YBT as the sender of a CIS message to HMRC's test service, or null while its vendor ID and test credentials are not set. */
export function readTestSender(): GovTalkSender | null {
	const { vendorId, testSenderId, testPassword } = TransactionEngineSettingNames;
	const sender = { vendorId: env[vendorId] ?? '', senderId: env[testSenderId] ?? '', password: env[testPassword] ?? '' };
	const isSet = sender.vendorId !== '' && sender.senderId !== '' && sender.password !== '';
	if (!isSet) return null;
	const productVersion = vendorVersionOfThisDeploy().slice(0, shortCommitLength);
	return { ...sender, productName, productVersion, isTest: true };
}
