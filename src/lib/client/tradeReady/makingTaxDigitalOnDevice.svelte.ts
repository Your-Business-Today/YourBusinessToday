import type { QualifyingIncome } from '$lib/data/tradeReady/makingTaxDigital/makingTaxDigitalCheck';
import type { ReadinessStep, ReadinessTicks } from '$lib/data/tradeReady/makingTaxDigital/readinessSteps';
import { amountTypedIn } from '$lib/data/tradeReady/tradeReadyFormatting';
import type { RememberedMakingTaxDigital } from './rememberedTradeReady';

/** The Making Tax Digital figures and readiness ticks, kept on the person's own device. */
export class MakingTaxDigitalOnDevice {
	turnover = $state('');
	rent = $state('');
	taxYear = $state<string | undefined>(undefined);
	ticks = $state<ReadinessTicks>({});

	recall(remembered: RememberedMakingTaxDigital, paidInRefundCheck: string): void {
		this.turnover = remembered.turnover === '' ? paidInRefundCheck : remembered.turnover;
		this.rent = remembered.rent;
		this.taxYear = remembered.taxYear;
		this.ticks = { ...remembered.ticks };
	}

	get remembered(): RememberedMakingTaxDigital {
		const { turnover, rent, taxYear, ticks } = this;
		return { turnover, rent, taxYear, ticks };
	}

	get typedIncome(): QualifyingIncome {
		return { turnover: amountTypedIn(this.turnover), rent: amountTypedIn(this.rent) };
	}

	tick(step: ReadinessStep, isReady: boolean): void {
		this.ticks = { ...this.ticks, [step]: isReady };
	}
}
