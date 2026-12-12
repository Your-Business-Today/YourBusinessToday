import { payAccountInput, payAccountLabels, payAccountNames } from '$lib/data/staff/payBooks/payAccounts';
import type { PayAccountChoice, PayAccountChoices } from '$lib/server/staff/payBooks/readPayAccountChoices';

const accountInWords = (choice: PayAccountChoice) => `${choice.code} ${choice.name} (id: ${choice.id})`;

/** The accounts staff pay posts to now, and the accounts it may post to instead. */
export function describePayAccounts(accounts: PayAccountChoices): string {
	const { chosen, choices } = accounts;
	const named = new Map(choices.map((choice) => [choice.id, accountInWords(choice)]));
	const chosenLines =
		chosen === null
			? ['- none chosen yet']
			: payAccountNames.map((name) => `- ${payAccountInput(name)}, ${payAccountLabels[name]}: ${named.get(chosen[name]) ?? chosen[name]}`);
	const costs = choices.filter((choice) => choice.isCost).map((choice) => `- ${accountInWords(choice)}`);
	const owed = choices.filter((choice) => !choice.isCost).map((choice) => `- ${accountInWords(choice)}`);
	return ['Staff pay posts to:', ...chosenLines, 'Expense accounts for the costs:', ...costs, 'Liability accounts for what is owed:', ...owed].join(
		'\n'
	);
}
