import { canonicalXmlOf, type XmlElement } from './canonicalXml';

/** The namespace of HMRC's GovTalk envelope, which the IRmark's canonical Body carries. */
export const govTalkNamespace = 'http://www.govtalk.gov.uk/CM/envelope';

/** The classes of CIS message the Transaction Engine takes. */
export const GovTalkClass = { monthlyReturn: 'IR-CIS-CIS300MR', verification: 'IR-CIS-VERIFY' } as const;
export type GovTalkClass = (typeof GovTalkClass)[keyof typeof GovTalkClass];

/** Who sends the message and through which software, as HMRC's envelope names them. */
export type GovTalkSender = { senderId: string; password: string; vendorId: string; productName: string; productVersion: string; isTest: boolean };

/** One message for the Transaction Engine: its class, its sender, the PAYE reference it is keyed by and its body's IRenvelope. */
export type GovTalkSubmission = { messageClass: GovTalkClass; sender: GovTalkSender; keys: XmlElement; irEnvelope: XmlElement };

const element = (name: string, content: string | XmlElement[]): XmlElement => ({ name, content });
const gatewayTestFlag = (isTest: boolean) => (isTest ? '1' : '0');

/** The Body as the IRmark is worked from it: the IRenvelope inside the GovTalk namespace. */
export function govTalkBodyOf(irEnvelope: XmlElement): XmlElement {
	return { name: 'Body', attributes: { xmlns: govTalkNamespace }, content: [irEnvelope] };
}

/** The whole submission request as it is posted to the Transaction Engine. */
export function govTalkSubmissionXmlOf(submission: GovTalkSubmission): string {
	const { messageClass, sender, keys, irEnvelope } = submission;
	const messageDetails = element('MessageDetails', [
		element('Class', messageClass),
		element('Qualifier', 'request'),
		element('Function', 'submit'),
		element('CorrelationID', ''),
		element('Transformation', 'XML'),
		element('GatewayTest', gatewayTestFlag(sender.isTest))
	]);
	const header = element('Header', [messageDetails, senderDetailsOf(sender)]);
	const details = element('GovTalkDetails', [keys, element('TargetDetails', [element('Organisation', 'IR')]), channelRoutingOf(sender)]);
	const body = element('Body', [irEnvelope]);
	return `<?xml version="1.0" encoding="UTF-8"?>${canonicalXmlOf(envelopeOf([header, details, body]))}`;
}

function envelopeOf(content: XmlElement[]): XmlElement {
	return { name: 'GovTalkMessage', attributes: { xmlns: govTalkNamespace }, content: [element('EnvelopeVersion', '2.0'), ...content] };
}

function senderDetailsOf(sender: GovTalkSender): XmlElement {
	const authentication = element('Authentication', [element('Method', 'clear'), element('Role', 'principal'), element('Value', sender.password)]);
	return element('SenderDetails', [element('IDAuthentication', [element('SenderID', sender.senderId), authentication])]);
}

function channelRoutingOf(sender: GovTalkSender): XmlElement {
	const { vendorId, productName, productVersion } = sender;
	const channel = element('Channel', [element('URI', vendorId), element('Product', productName), element('Version', productVersion)]);
	return element('ChannelRouting', [channel]);
}
