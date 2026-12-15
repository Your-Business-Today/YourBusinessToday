import { validateIsoDate } from '$lib/data/books/isoDate';
import { validateMoney } from '$lib/data/books/moneyColumn';
import { validateRecordId } from '$lib/data/isUuid';
import { isServiceKey, type ServiceKey } from './registerServices';
import { isServiceCostSource, serviceCostLimits, serviceCostRefusals, type ServiceCost } from './serviceCostRules';

type CostFields = Record<string, unknown>;

const nothing = 0;

const textOf = (fields: CostFields, name: string) => String(fields[name] ?? '').trim();

function amountOf(fields: CostFields): number | string {
	const amount = validateMoney('amount', fields.amount);
	if (amount === nothing) return serviceCostRefusals.amountNothing;
	return amount;
}

/** The service named, or null when it is not one on the register. */
export function readServiceKey(fields: CostFields): ServiceKey | null {
	const service = textOf(fields, 'service');
	return isServiceKey(service) ? service : null;
}

/** A service's bill as given, each value checked against its column, or the first refusal naming the field. */
export function readServiceCost(fields: CostFields): ServiceCost | string {
	const service = readServiceKey(fields);
	const payerOrganisationId = textOf(fields, 'payerOrganisationId');
	const billedOn = textOf(fields, 'billedOn');
	const source = textOf(fields, 'source');
	const billReference = textOf(fields, 'billReference');
	const amount = amountOf(fields);
	const refusals = [
		service === null ? serviceCostRefusals.serviceNotKnown : null,
		typeof amount === 'string' ? amount : null,
		validateRecordId('payerOrganisationId', payerOrganisationId),
		validateIsoDate('billedOn', billedOn),
		isServiceCostSource(source) ? null : serviceCostRefusals.sourceNotKnown,
		billReference.length > serviceCostLimits.longestBillReference ? serviceCostRefusals.referenceTooLong : null
	];
	const refusal = refusals.find((found) => found !== null);
	if (refusal !== undefined) return refusal;
	return { service: service as ServiceKey, payerOrganisationId, billedOn, amount: amount as number, source: source as ServiceCost['source'], billReference };
}
