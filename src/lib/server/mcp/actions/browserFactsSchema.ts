import { browserFactLimits } from '$lib/data/books/hmrc/browserFacts';
import { objectSchema, textField } from '../actionTypes';

const wholeNumber = (description: string, largest: number) => ({ type: 'integer', minimum: 1, maximum: largest, description });
const { largestPixelCount, deepestColour, largestScalingFactor, longestUserAgent } = browserFactLimits;

/** The facts the VAT page reads from the person's browser for HMRC, with the limits validateBrowserFacts holds them to. */
export const browserFactsSchema = {
	...objectSchema(
		{
			deviceId: textField("The id the VAT page keeps in the person's browser for HMRC"),
			userAgent: { type: 'string', maxLength: longestUserAgent, description: "The browser's own user agent, as its JavaScript reports it" },
			timezone: textField("The browser's offset from UTC, written as UTC+01:00"),
			screenWidth: wholeNumber('The screen width in pixels', largestPixelCount),
			screenHeight: wholeNumber('The screen height in pixels', largestPixelCount),
			scalingFactor: { type: 'number', exclusiveMinimum: 0, maximum: largestScalingFactor, description: "The screen's device pixel ratio" },
			colourDepth: wholeNumber("The screen's colour depth in bits", deepestColour),
			windowWidth: wholeNumber('The browser window width in pixels', largestPixelCount),
			windowHeight: wholeNumber('The browser window height in pixels', largestPixelCount),
			isDoNotTrackOn: { type: 'boolean', description: "Whether the browser's Do Not Track is on" }
		},
		['deviceId', 'userAgent', 'timezone', 'screenWidth', 'screenHeight', 'scalingFactor', 'colourDepth', 'windowWidth', 'windowHeight', 'isDoNotTrackOn']
	),
	description: "Facts read from the person's own browser on the VAT page; never made up"
};
