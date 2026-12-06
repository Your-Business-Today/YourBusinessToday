import { emailColours, emailFonts } from '$lib/server/email/emailLook';

/** Head Office's palette as an issue needs it: the band for the masthead, white paper on the grey page. */
export const newsletterColours = {
	band: emailColours.band,
	bandInk: emailColours.bandInk,
	markOnBand: emailColours.markOnBand,
	page: emailColours.page,
	sheet: emailColours.surface,
	line: emailColours.line,
	ink: emailColours.ink,
	inkMuted: emailColours.inkMuted,
	inkSubtle: emailColours.inkSubtle,
	action: emailColours.action
} as const;

export const newsletterFonts = {
	display: emailFonts.text,
	body: emailFonts.text
} as const;

/** The inline styles each kind of block in an issue is drawn with. */
export const newsletterStyles = {
	paragraph: `margin:0 0 16px;font-family:${newsletterFonts.body};font-size:16px;line-height:1.65;color:${newsletterColours.inkMuted};`,
	heading: `margin:28px 0 12px;font-family:${newsletterFonts.display};font-size:20px;line-height:1.3;font-weight:bold;color:${newsletterColours.ink};`,
	link: `color:${newsletterColours.action};text-decoration:underline;`,
	list: `margin:0 0 16px;padding-left:22px;font-family:${newsletterFonts.body};font-size:16px;line-height:1.65;color:${newsletterColours.inkMuted};`,
	quote: `margin:0 0 16px;padding:4px 0 4px 16px;border-left:3px solid ${newsletterColours.action};color:${newsletterColours.inkSubtle};`,
	rule: `border:0;border-top:1px solid ${newsletterColours.line};margin:28px 0;`,
	footer: `margin:0;font-family:${newsletterFonts.body};font-size:12px;line-height:1.6;color:${newsletterColours.inkSubtle};`
} as const;
