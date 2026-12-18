import { createHash } from 'node:crypto';
import { canonicalXmlOf, type XmlElement } from '$lib/data/books/cis/govTalk/canonicalXml';
import { govTalkBodyOf } from '$lib/data/books/cis/govTalk/govTalkMessage';

/**
 * HMRC's generic IRmark: the SHA-1 of the message Body in Canonical XML, without its IRmark, written in base 64. The
 * IRenvelope is given as it is before its IRmark is added, so the Body is already the one HMRC works it out from.
 */
export function irmarkOf(irEnvelopeWithoutIrmark: XmlElement): string {
	const canonicalBody = canonicalXmlOf(govTalkBodyOf(irEnvelopeWithoutIrmark));
	return createHash('sha1').update(canonicalBody, 'utf8').digest('base64');
}
