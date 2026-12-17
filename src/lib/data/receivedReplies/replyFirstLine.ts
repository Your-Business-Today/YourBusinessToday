const lineBreak = /\r?\n/;
const quotedLine = '>';
const quoteIntroduction = /^(on .+ wrote:|-+ ?original message ?-+|from: )/i;
const longestFirstLine = 200;
const ellipsis = '…';

/** The first thing the person wrote in their reply, above any quoted email, for the Pipeline's line; the subject when the body says nothing. */
export function replyFirstLine(textBody: string, subject: string): string {
	const ownLines = [];
	for (const line of textBody.split(lineBreak).map((text) => text.trim())) {
		if (quoteIntroduction.test(line)) break;
		if (line !== '' && !line.startsWith(quotedLine)) ownLines.push(line);
	}
	const firstLine = ownLines[0] ?? subject.trim();
	if (firstLine.length <= longestFirstLine) return firstLine;
	return `${firstLine.slice(0, longestFirstLine).trimEnd()}${ellipsis}`;
}
