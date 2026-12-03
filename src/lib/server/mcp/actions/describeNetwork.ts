import { connectionPhrase, otherEnd } from '$lib/data/connectionDisplay';
import type { HeldConnection } from '$lib/server/network/connectionRecord';
import type { NamedRoute } from '$lib/server/network/readNetwork';
import type { RouteStep } from '$lib/data/networkRoute';

const ours = '(one of ours)';

/** Who the record is connected to, and the warmest way in from one of our own people, each fact naming its capture. */
export function describeNetwork(name: string, subjectId: string, connections: HeldConnection[], route: NamedRoute | null): string {
	return [`${name}'s network:`, describeConnections(subjectId, connections), describeRoute(name, route)].join('\n');
}

function describeConnections(subjectId: string, connections: HeldConnection[]): string {
	if (connections.length === 0) return 'Connected to: nobody recorded yet.';
	const lines = connections.map((connection) => {
		const other = otherEnd(connection, subjectId);
		return `- ${other.name} (${other.kind} ${other.id}): ${connectionPhrase(connection)} — capture ${connection.captureId}`;
	});
	return ['Connected to:', ...lines].join('\n');
}

export function describeRoute(name: string, route: NamedRoute | null): string {
	if (route === null) {
		return (
			`Warmest way in: no route yet from one of our own people to ${name}. A screenshot of their mutual ` +
			'connections with one of us, kept with record_capture and record_connections, makes one.'
		);
	}
	const { start, steps, names } = route;
	const nameOf = (key: string) => names.get(key) ?? 'someone unnamed';
	if (steps.length === 0) return `Warmest way in: ${nameOf(start)} is one of our own people.`;
	const stepLines = steps.map((step) => `  → ${phraseOf(step)} → ${nameOf(step.reached)}${sourceOf(step)}`);
	return [`Warmest way in, ${steps.length} step(s):`, `  ${nameOf(start)} ${ours}`, ...stepLines].join('\n');
}

function phraseOf({ link }: RouteStep): string {
	return link.phrase;
}

function sourceOf({ link }: RouteStep): string {
	if (link.captureId === null) return ' (from the register)';
	return ` (capture ${link.captureId})`;
}
