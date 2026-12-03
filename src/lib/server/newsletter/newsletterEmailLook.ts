/** YBT's palette (src/app.css) as an email needs it: written out, since an inbox reads no stylesheet. */
export const newsletterColours = {
	night: '#0b0e16',
	carriage: '#141927',
	chalk: '#eef1f8',
	signal: '#ff4d5e',
	go: '#2fd48a',
	paper: '#fbfbf7',
	sheet: '#ffffff',
	ink: '#1c1c1b',
	inkQuiet: '#5b6070'
} as const;

export const newsletterFonts = {
	display: "'Space Grotesk', 'Inter', Arial, sans-serif",
	body: "'Inter', Arial, sans-serif"
} as const;

/** The inline styles each kind of block in an issue is drawn with. */
export const newsletterStyles = {
	paragraph: `margin:0 0 16px;font-family:${newsletterFonts.body};font-size:16px;line-height:1.65;color:${newsletterColours.ink};`,
	heading: `margin:28px 0 12px;font-family:${newsletterFonts.display};font-size:21px;line-height:1.3;font-weight:600;color:${newsletterColours.night};`,
	link: `color:${newsletterColours.night};text-decoration:underline;text-decoration-color:${newsletterColours.signal};`,
	list: `margin:0 0 16px;padding-left:22px;font-family:${newsletterFonts.body};font-size:16px;line-height:1.65;color:${newsletterColours.ink};`,
	quote: `margin:0 0 16px;padding:4px 0 4px 16px;border-left:3px solid ${newsletterColours.signal};color:${newsletterColours.inkQuiet};`,
	rule: `border:0;border-top:1px solid ${newsletterColours.inkQuiet};margin:28px 0;opacity:0.3;`,
	footer: `margin:0;font-family:${newsletterFonts.body};font-size:12px;line-height:1.6;color:${newsletterColours.inkQuiet};`
} as const;
