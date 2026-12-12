import type { ContractPosition } from '$lib/projectDocuments/positions/contractPosition';

function describePosition(position: ContractPosition): string {
	const fallback = position.fallback === null ? '' : `\n   At a push: ${position.fallback}`;
	return `${position.position}. ${position.topic} (position id: ${position.id})\n   We want: ${position.stance}${fallback}`;
}

/** The company's positions as the connector says them, in its own order. */
export function describeContractPositions(positions: ContractPosition[]): string {
	if (positions.length === 0) return 'The company keeps no contract positions yet. use_starter_contract_positions gives it a starter set to edit.';
	return positions.map(describePosition).join('\n');
}
