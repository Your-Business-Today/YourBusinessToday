import { boxOnPage } from './seenBoxes';
import type { SeenText } from './pageAsSeen';

type WordedField = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const fieldsThatShowWords = 'input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="range"]), select';
const widthARoundingMayAdd = 1;

/** The words each field shows before anyone types in it, its hint or its chosen option, cut off when the field is too narrow for them. */
export function wordsShownInFields(): SeenText[] {
	const fields = [...document.querySelectorAll<WordedField>(fieldsThatShowWords)];
	return fields.filter(isDrawn).flatMap((field) => wordsShownIn(field));
}

function isDrawn(field: WordedField): boolean {
	return field.clientWidth > 0 && field.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
}

function wordsShownIn(field: WordedField): SeenText[] {
	const words = wordsOf(field).trim();
	if (words === '') return [];
	const style = getComputedStyle(field);
	const roomForWords = field.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
	const isCutOff = widthOfWords(words, style) > roomForWords + widthARoundingMayAdd;
	return [{ words, lines: [boxOnPage(field.getBoundingClientRect())], isCutOff, isPinned: false, isShownAsCode: false }];
}

function wordsOf(field: WordedField): string {
	if (field instanceof HTMLSelectElement) return field.selectedOptions[0]?.textContent ?? '';
	return field.value === '' ? field.placeholder : field.value;
}

function widthOfWords(words: string, style: CSSStyleDeclaration): number {
	const pen = document.createElement('canvas').getContext('2d');
	if (pen === null) return 0;
	pen.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
	const spacing = parseFloat(style.letterSpacing) || 0;
	return pen.measureText(words).width + spacing * words.length;
}
