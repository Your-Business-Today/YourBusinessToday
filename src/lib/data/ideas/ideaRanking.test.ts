import { describe, expect, it } from 'vitest';
import { rankingAfterMove } from './ideaRanking';

const ranked = ['racing-game', 'dog-walking', 'puzzle-game', 'harbour-site', 'card-game'];
const games = ['racing-game', 'puzzle-game', 'card-game'];

describe('moving an idea in the ranking', () => {
	it('moves an idea up past the one above it, down past the one below, or to the top', () => {
		expect(rankingAfterMove(ranked, ranked, 'puzzle-game', 'up')).toEqual(['racing-game', 'puzzle-game', 'dog-walking', 'harbour-site', 'card-game']);
		expect(rankingAfterMove(ranked, ranked, 'puzzle-game', 'down')).toEqual(['racing-game', 'dog-walking', 'harbour-site', 'puzzle-game', 'card-game']);
		expect(rankingAfterMove(ranked, ranked, 'card-game', 'top')).toEqual(['card-game', 'racing-game', 'dog-walking', 'puzzle-game', 'harbour-site']);
	});

	it('moves within one category past the idea of that category beside it, leaving the others in place', () => {
		expect(rankingAfterMove(ranked, games, 'card-game', 'up')).toEqual(['racing-game', 'dog-walking', 'card-game', 'puzzle-game', 'harbour-site']);
		expect(rankingAfterMove(ranked, games, 'racing-game', 'down')).toEqual(['dog-walking', 'puzzle-game', 'racing-game', 'harbour-site', 'card-game']);
		expect(rankingAfterMove(ranked, games, 'card-game', 'top')).toEqual(['card-game', 'racing-game', 'dog-walking', 'puzzle-game', 'harbour-site']);
	});

	it('gives nothing for an idea already as far as it goes, or one not shown', () => {
		expect(rankingAfterMove(ranked, ranked, 'racing-game', 'up')).toBeNull();
		expect(rankingAfterMove(ranked, ranked, 'racing-game', 'top')).toBeNull();
		expect(rankingAfterMove(ranked, ranked, 'card-game', 'down')).toBeNull();
		expect(rankingAfterMove(ranked, games, 'dog-walking', 'up')).toBeNull();
	});
});
