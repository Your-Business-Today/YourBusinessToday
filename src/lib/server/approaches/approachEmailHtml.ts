import { escapeHtml } from '$lib/data/escapeHtml';
import { paragraphsBeforePicture } from '$lib/data/approaches/picturePlace';
import { paragraphsOf } from '$lib/data/approaches/paragraphFindings';
import { pictureAddressOf, widestDrawn, type ApproachPicture } from '$lib/data/approaches/approachPicture';

const letterStyle = 'font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#222222;';
const footerStyle = 'font-size:12px;color:#666666;';
const pictureStyle = 'display:block;max-width:100%;height:auto;border:0;';
const lineBreak = /\n/g;
const webAddress = /https:\/\/\S+/g;

function paragraphHtml(paragraph: string): string {
	return `<p>${escapeHtml(paragraph).replace(lineBreak, '<br>')}</p>`;
}

function pictureHtml({ file, width, words, link }: ApproachPicture): string {
	const opening = `<a href="${escapeHtml(link)}">`;
	const drawnWidth = Math.min(width, widestDrawn);
	const drawn = `<img src="${pictureAddressOf(file)}" width="${drawnWidth}" alt="${escapeHtml(words)}" style="${pictureStyle}">`;
	return `<p>${opening}${drawn}</a></p><p>${opening}${escapeHtml(words)}</a></p>`;
}

function footerHtml(footer: string): string {
	const lines = escapeHtml(footer).replace(lineBreak, '<br>');
	return `<hr><p style="${footerStyle}">${lines.replace(webAddress, (address) => `<a href="${address}">${address}</a>`)}</p>`;
}

/**
 * An approach that carries a picture, as a letter: the drafted words as real text, the picture above the sign-off
 * with its words beneath, both opening the same page, then the footer. It holds nothing hidden and nothing that tells
 * us who opened it.
 */
export function approachEmailHtml(body: string, picture: ApproachPicture, footer: string): string {
	const paragraphs = paragraphsOf(body).map(paragraphHtml);
	const before = paragraphsBeforePicture(body);
	const letter = [...paragraphs.slice(0, before), pictureHtml(picture), ...paragraphs.slice(before), footerHtml(footer)];
	return `<!doctype html><html lang="en"><body><div style="${letterStyle}">${letter.join('\n')}</div></body></html>`;
}
