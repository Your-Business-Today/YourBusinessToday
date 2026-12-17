/**
 * What the person's own browser says about itself when they press for HMRC, gathered on the VAT page: HMRC's fraud
 * prevention rules have every call carry them, read from the device the person is using, never made up.
 */
export type BrowserFacts = {
	deviceId: string;
	userAgent: string;
	timezone: string;
	screenWidth: number;
	screenHeight: number;
	scalingFactor: number;
	colourDepth: number;
	windowWidth: number;
	windowHeight: number;
	isDoNotTrackOn: boolean;
};

/** The names the VAT page's form gives each fact, so the page and the press read the same fields. */
export const BrowserFactFieldNames = {
	deviceId: 'deviceId',
	userAgent: 'userAgent',
	timezone: 'timezone',
	screenWidth: 'screenWidth',
	screenHeight: 'screenHeight',
	scalingFactor: 'scalingFactor',
	colourDepth: 'colourDepth',
	windowWidth: 'windowWidth',
	windowHeight: 'windowHeight',
	isDoNotTrackOn: 'isDoNotTrackOn'
} as const satisfies Record<keyof BrowserFacts, string>;

export const browserFactLimits = { longestUserAgent: 1000, largestPixelCount: 100000, largestScalingFactor: 10, deepestColour: 64 } as const;

const deviceIdShape = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const timezoneShape = /^UTC[+-]\d{2}:\d{2}$/;

type Measure = 'screenWidth' | 'screenHeight' | 'windowWidth' | 'windowHeight' | 'colourDepth';
const pixelMeasures: Measure[] = ['screenWidth', 'screenHeight', 'windowWidth', 'windowHeight'];

/** The facts as given, or why they cannot be HMRC's fraud prevention data: each is refused by name, never guessed or repaired. */
export function validateBrowserFacts(given: unknown): BrowserFacts | string {
	if (typeof given !== 'object' || given === null) return 'browser is missing: HMRC needs the facts the VAT page reads from the browser.';
	const facts = given as Record<string, unknown>;
	const refusal = textRefusal(facts) ?? measureRefusal(facts);
	if (refusal !== null) return refusal;
	return facts as unknown as BrowserFacts;
}

function textRefusal(facts: Record<string, unknown>): string | null {
	const { deviceId, userAgent, timezone, isDoNotTrackOn, scalingFactor } = facts;
	if (typeof deviceId !== 'string' || !deviceIdShape.test(deviceId)) return 'browser.deviceId is not the device id the VAT page keeps.';
	const isUserAgentKept = typeof userAgent === 'string' && userAgent.length > 0 && userAgent.length <= browserFactLimits.longestUserAgent;
	if (!isUserAgentKept) return `browser.userAgent is 1 to ${browserFactLimits.longestUserAgent} characters.`;
	if (typeof timezone !== 'string' || !timezoneShape.test(timezone)) return 'browser.timezone is written as UTC+01:00.';
	if (typeof isDoNotTrackOn !== 'boolean') return 'browser.isDoNotTrackOn is true or false.';
	const isScalingKept = typeof scalingFactor === 'number' && scalingFactor > 0 && scalingFactor <= browserFactLimits.largestScalingFactor;
	if (!isScalingKept) return `browser.scalingFactor is above 0 and at most ${browserFactLimits.largestScalingFactor}.`;
	return null;
}

function measureRefusal(facts: Record<string, unknown>): string | null {
	const limits: [Measure, number][] = [...pixelMeasures.map((name): [Measure, number] => [name, browserFactLimits.largestPixelCount]), ['colourDepth', browserFactLimits.deepestColour]];
	const outOfRange = limits.find(([name, largest]) => !isWholeNumberUpTo(facts[name], largest));
	if (outOfRange === undefined) return null;
	const [name, largest] = outOfRange;
	return `browser.${name} is a whole number from 1 to ${largest}.`;
}

function isWholeNumberUpTo(value: unknown, largest: number): boolean {
	return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= largest;
}
