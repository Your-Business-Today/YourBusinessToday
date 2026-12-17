/** An element as HMRC's Transaction Engine reads it: its name, its attributes, and its text or the elements inside it. */
export type XmlElement = { name: string; attributes?: Record<string, string>; content: string | XmlElement[] };

const textEscapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '\r': '&#xD;' };
const attributeEscapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '"': '&quot;', '\t': '&#x9;', '\n': '&#xA;', '\r': '&#xD;' };

/**
 * The element written as Canonical XML 1.0 writes it: no whitespace between elements, attributes in name order, an
 * empty element opened and closed, and text escaped as the canonical form escapes it. Writing the message this way
 * makes the IRmark HMRC works out from what it receives the same as the one worked out here before sending.
 */
export function canonicalXmlOf(element: XmlElement): string {
	const { name, attributes = {}, content } = element;
	const written = Object.keys(attributes)
		.sort(byXmlnsThenName)
		.map((attribute) => ` ${attribute}="${escaped(attributes[attribute], attributeEscapes)}"`)
		.join('');
	const inside = typeof content === 'string' ? escaped(content, textEscapes) : content.map(canonicalXmlOf).join('');
	return `<${name}${written}>${inside}</${name}>`;
}

function byXmlnsThenName(first: string, second: string): number {
	const isFirstNamespace = first === 'xmlns';
	const isSecondNamespace = second === 'xmlns';
	if (isFirstNamespace !== isSecondNamespace) return isFirstNamespace ? -1 : 1;
	return first < second ? -1 : 1;
}

function escaped(value: string, escapes: Record<string, string>): string {
	return [...value].map((character) => escapes[character] ?? character).join('');
}
