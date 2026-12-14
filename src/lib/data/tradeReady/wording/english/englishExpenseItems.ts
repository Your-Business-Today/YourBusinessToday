import type { ExpenseItemId } from '../../expenses/expenseItems';
import type { Choice } from '../refundWordingType';
import { englishTradeExpenseItems } from './englishTradeExpenseItems';

const item = (label: string, detail: string): Choice => ({ label, detail });

export const englishExpenseItems: Record<ExpenseItemId, Choice> = {
	tools: item('Hand and power tools', 'Tools you buy for work, and repairs to them.'),
	ppe: item('Safety gear (PPE)', 'Hard hat, safety boots, gloves, hi-vis, eye and ear protection.'),
	workwear: item('Workwear', 'Overalls, protective clothing, or clothes with your business logo on. Not everyday clothes.'),
	materials: item(
		'Materials and consumables you pay for',
		'Only when the contractor does not supply them. Show materials on their own line on your invoice: CIS is only taken off the labour.'
	),
	phone: item('Phone and internet', 'The work share of your bill.'),
	training: item('Training and site card fees', 'Courses that keep your current trade skills up to date, and card fees such as CSCS.'),
	insurance: item('Business insurance', 'Public liability and tool insurance.'),
	admin: item(
		'Accountant, software and bank charges',
		'Fees for your books and tax return, Making Tax Digital software, and charges on your work bank account.'
	),
	vanRunning: item(
		'Van running costs',
		'Fuel, insurance, repairs, servicing, MOT and road tax. Use this or the mileage rate for the same van, not both.'
	),
	vanBought: item(
		'Van bought this year',
		'A van (not a car) bought for work can usually be claimed in the year you buy it. Not if you use the mileage rate for it.'
	),
	parking: item('Parking, tolls and congestion charges', 'On work trips. Allowed on top of the mileage rate. Not fines.'),
	...englishTradeExpenseItems
};
