/** Head Office's palette (docs/design/brand.md) written out, since a mail program reads no stylesheet and no theme. */
export const emailColours = {
	page: '#eef1f4',
	surface: '#ffffff',
	raised: '#f4f6f8',
	line: '#d5dbe1',
	lineStrong: '#98a3af',
	ink: '#111b26',
	inkMuted: '#364250',
	inkSubtle: '#586472',
	inkFaint: '#6b7682',
	action: '#1a5fb4',
	actionInk: '#ffffff',
	band: '#10294a',
	bandInk: '#ffffff',
	bandMuted: '#b4c2d3',
	positive: '#1b7a4e',
	negative: '#b3261e',
	mark: '#d6402f',
	markOnBand: '#ff6b5e'
} as const;

/** Libre Franklin and IBM Plex Mono where a mail program has them, then the business-form faces every machine has. */
export const emailFonts = {
	text: "'Libre Franklin', 'Franklin Gothic Medium', 'Franklin Gothic', Arial, Helvetica, sans-serif",
	figures: "'IBM Plex Mono', Consolas, 'Courier New', monospace"
} as const;

const colours = emailColours;

/** The inline styles every YBT email draws its words with: the brand's type roles, sized and ranked by weight. */
export const emailStyles = {
	heading: `margin:0 0 12px;font-family:${emailFonts.text};font-size:24px;line-height:32px;font-weight:bold;color:${colours.ink};`,
	text: `margin:0 0 16px;font-size:15px;line-height:1.6;color:${colours.inkMuted};`,
	label: `margin:24px 0 8px;font-size:13px;font-weight:600;color:${colours.inkSubtle};`,
	itemTitle: `margin:0 0 4px;font-size:16px;font-weight:bold;color:${colours.ink};`,
	strong: `color:${colours.ink};`,
	list: `margin:0 0 24px;padding-left:20px;font-size:15px;line-height:1.6;color:${colours.inkMuted};`,
	link: `color:${colours.action};`,
	smallPrint: `margin:24px 0 0;font-size:12px;line-height:1.6;color:${colours.inkFaint};`,
	button: `display:inline-block;background-color:${colours.action};color:${colours.actionInk};text-decoration:none;font-family:${emailFonts.text};font-size:15px;font-weight:600;padding:10px 20px;border-radius:4px;`,
	prompt: `margin:0;padding:16px;white-space:pre-wrap;font-family:${emailFonts.figures};font-size:13px;line-height:1.5;color:${colours.ink};background-color:${colours.raised};border:1px solid ${colours.line};border-radius:4px;`
} as const;
