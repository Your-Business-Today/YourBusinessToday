const hiddenParts = /<(script|style|head)[^>]*>[\s\S]*?<\/\1>/gi;
const lineBreaks = /<br\s*\/?>/gi;
const blockEnds = /<\/(p|div|li|tr|h[1-6]|blockquote|table)>/gi;
const tags = /<[^>]+>/g;
const spacesWithinLines = /[ \t\f\v]+/g;
const spacesAroundLines = / *\n */g;
const blankLineRuns = /\n{3,}/g;
const numberedCharacter = /&#(\d+);/g;
const namedCharacters: Record<string, string> = { '&nbsp;': ' ', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'" };
const namedCharacter = new RegExp(Object.keys(namedCharacters).join('|'), 'g');

function decodedCharacters(text: string): string {
	const named = text.replace(namedCharacter, (entity) => namedCharacters[entity] ?? entity);
	return named.replace(numberedCharacter, (_entity, code: string) => String.fromCodePoint(Number(code)));
}

/**
 * The words of an email sent as HTML alone, as plain text: the tags taken out, each paragraph and line on a line of
 * its own. The HTML itself is never drawn, since it is a stranger's markup.
 */
export function htmlAsText(html: string): string {
	const visible = html.replace(hiddenParts, '').replace(lineBreaks, '\n').replace(blockEnds, '\n');
	const words = decodedCharacters(visible.replace(tags, ''));
	return words.replace(spacesWithinLines, ' ').replace(spacesAroundLines, '\n').replace(blankLineRuns, '\n\n').trim();
}

/** The words an email is kept with: its plain text, or its HTML read as text when it sent no plain text. */
export function emailWords(textBody: string, htmlBody: string): string {
	const hasPlainText = textBody.trim() !== '';
	return hasPlainText ? textBody : htmlAsText(htmlBody);
}
