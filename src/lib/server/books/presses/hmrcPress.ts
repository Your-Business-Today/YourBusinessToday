import { fail } from '@sveltejs/kit';
import { BrowserFactFieldNames, type BrowserFacts } from '$lib/data/books/hmrc/browserFacts';
import { vendorPublicIpOf } from '../hmrc/vendorPublicIp';
import { readBooksPress, type BooksPressDefinition, type PressEvent } from './booksPress';
import { pressConnectorAction } from './pressConnectorAction';

type HmrcPressEvent = PressEvent & { url: URL; getClientAddress: () => string };

const httpBadRequest = 400;
const numberFacts: (keyof BrowserFacts)[] = ['screenWidth', 'screenHeight', 'scalingFactor', 'colourDepth', 'windowWidth', 'windowHeight'];
const yes = 'true';

/**
 * A press on the VAT page that calls HMRC: its own fields, the browser's facts from the form, and the person's address and
 * YBT's as the server sees them, run through the connector action, which checks every one before HMRC is called.
 */
export function pressingWithHmrc(definition: BooksPressDefinition) {
	return async (event: HmrcPressEvent) => {
		const fieldsOf: BooksPressDefinition['fieldsOf'] = (form, params) => {
			const own = definition.fieldsOf(form, params);
			return typeof own === 'string' ? own : { ...own, browser: browserFactsOf(form) };
		};
		const press = await readBooksPress(event, { ...definition, fieldsOf });
		if (typeof press === 'string') return fail(httpBadRequest, { message: press });
		const { url } = event;
		const vendorPublicIp = await vendorPublicIpOf(url.hostname);
		const connection = { clientPublicIp: event.getClientAddress(), ...(vendorPublicIp === null ? {} : { vendorPublicIp }) };
		return pressConnectorAction({ ...press, fields: { ...press.fields, ...connection } });
	};
}

function browserFactsOf(form: FormData): Record<string, unknown> {
	const textOf = (name: string) => String(form.get(name) ?? '');
	const numbers = Object.fromEntries(numberFacts.map((fact) => [fact, Number(textOf(BrowserFactFieldNames[fact]))]));
	const { deviceId, userAgent, timezone, isDoNotTrackOn } = BrowserFactFieldNames;
	return { ...numbers, deviceId: textOf(deviceId), userAgent: textOf(userAgent), timezone: textOf(timezone), isDoNotTrackOn: textOf(isDoNotTrackOn) === yes };
}
