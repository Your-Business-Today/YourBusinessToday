import type { BusinessForm, GrossQuestion, GrossReplies, GrossReply, GrossStatusAnswers } from '$lib/data/tradeReady/grossStatus/grossStatusAnswers';
import { amountTypedIn } from '$lib/data/tradeReady/tradeReadyFormatting';
import type { RememberedGrossStatus } from './rememberedTradeReady';

/** The gross payment status answers, kept on the person's own device. */
export class GrossStatusOnDevice {
	form = $state<BusinessForm | undefined>(undefined);
	people = $state('');
	turnover = $state('');
	replies = $state<GrossReplies>({});

	recall(remembered: RememberedGrossStatus): void {
		this.form = remembered.form;
		this.people = remembered.people;
		this.turnover = remembered.turnover;
		this.replies = { ...remembered.replies };
	}

	get remembered(): RememberedGrossStatus {
		const { form, people, turnover, replies } = this;
		return { form, people, turnover, replies };
	}

	answersAs(form: BusinessForm): GrossStatusAnswers {
		const people = amountTypedIn(this.people) ?? 1;
		return { form, people, turnover: amountTypedIn(this.turnover), replies: this.replies };
	}

	reply(question: GrossQuestion, reply: GrossReply): void {
		this.replies = { ...this.replies, [question]: reply };
	}
}
