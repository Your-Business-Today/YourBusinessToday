import type { TradeExpenseId } from '../../expenses/tradeExpenses';
import type { Choice } from '../refundWordingType';

const item = (label: string, detail: string): Choice => ({ label, detail });

export const englishTradeExpenseItems: Record<TradeExpenseId, Choice> = {
	plantHire: item('Plant and small machinery hire', 'Breakers, wacker plates, saws and mini diggers you hire for a job.'),
	plantCards: item('CPCS or NPORS card renewals', 'Renewing the plant cards you already hold for your work.'),
	groundConsumables: item('Blades and consumables', 'Diamond blades, cutting discs, string lines and marker paint.'),
	testEquipment: item('Test equipment and calibration', 'Multifunction tester, voltage indicator, proving unit, and yearly calibration.'),
	schemeFees: item('Scheme and card fees', 'Competent person scheme membership and your ECS card.'),
	wiringRegulations: item('Wiring Regulations updates', 'The current BS 7671 book and update courses, when you are already qualified.'),
	gasSafe: item('Gas Safe registration and assessments', 'Yearly registration, ID card and ACS reassessments.'),
	plumbingTools: item(
		'Specialist tools and calibration',
		'Press-fit tools, pipe freezing kit, flue gas analyser and its yearly calibration.'
	),
	fittings: item('Fittings and consumables', 'Solder, flux, PTFE and fittings you pay for yourself.'),
	mixers: item('Mixers, stilts and hop-ups', 'Paddle mixers, stilts, hop-ups and trestles.'),
	finishingTools: item('Trowels, hawks and spatulas', 'Replacing worn finishing tools.'),
	beads: item('Beads, scrim and buckets', 'Consumables you pay for yourself.'),
	saws: item('Saws, blades and sharpening', 'Mitre and track saws, replacement blades and sharpening.'),
	nailGun: item('Nail gun gas, nails and fixings', 'Gas cells, nails, screws and fixings you pay for yourself.'),
	jigs: item('Router bits, jigs and templates', 'Door hanging and worktop jigs, and router bits.'),
	brickTools: item('Trowels, levels, lines and pins', 'Replacing worn hand tools.'),
	brickMixers: item('Mixers and block splitters', 'Bought or hired for a job.'),
	cutterBlades: item('Disc cutter blades', 'Diamond blades and cutting discs.'),
	brushes: item('Brushes, rollers and sprayers', 'Including sprayer servicing and tips.'),
	dustSheets: item('Dust sheets, tape and masking', 'Consumables you pay for yourself.'),
	decoratorAccess: item('Ladders, steps and towers', 'Access kit you buy or hire for a job.'),
	harness: item('Harnesses and fall-arrest kit', 'Including the yearly inspection.'),
	roofAccess: item('Roof ladders and tower hire', 'Access kit you buy or hire for a job.'),
	torchOn: item('Torch-on kit, gas and cutters', 'Burners, gas, slate cutters and rippers.')
};
