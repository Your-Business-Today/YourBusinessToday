import { canonicalXmlOf, type XmlElement } from './canonicalXml';
import { govTalkNamespace, type GovTalkClass } from './govTalkMessage';

/** A message the Transaction Engine already holds: its class and the correlation id it gave it. */
export type HeldGovTalkMessage = { messageClass: GovTalkClass; correlationId: string };

const element = (name: string, content: string | XmlElement[]): XmlElement => ({ name, content });

/** Asks the Transaction Engine whether HMRC has answered the message yet. */
export function govTalkPollXmlOf(held: HeldGovTalkMessage): string {
	return followUpXmlOf(held, { qualifier: 'poll', messageFunction: 'submit' });
}

/** Tells the Transaction Engine its copy of an answered message can go, as its protocol asks once the answer is kept. */
export function govTalkDeleteXmlOf(held: HeldGovTalkMessage): string {
	return followUpXmlOf(held, { qualifier: 'request', messageFunction: 'delete' });
}

function followUpXmlOf(held: HeldGovTalkMessage, kind: { qualifier: string; messageFunction: string }): string {
	const messageDetails = element('MessageDetails', [
		element('Class', held.messageClass),
		element('Qualifier', kind.qualifier),
		element('Function', kind.messageFunction),
		element('CorrelationID', held.correlationId),
		element('Transformation', 'XML')
	]);
	const content = [element('EnvelopeVersion', '2.0'), element('Header', [messageDetails]), element('GovTalkDetails', [element('Keys', [])])];
	return `<?xml version="1.0" encoding="UTF-8"?>${canonicalXmlOf({ name: 'GovTalkMessage', attributes: { xmlns: govTalkNamespace }, content })}`;
}
