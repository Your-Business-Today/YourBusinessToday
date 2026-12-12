import { afterEach, describe, expect, it, vi } from 'vitest';
import { putIntoStorage, putOutcomes } from './storagePut.js';

type Listener = () => void;

/** A stand-in request that settles however the test says, and reports progress on the way. */
class StandInRequest {
	static settleWith: (request: StandInRequest) => void = () => {};
	upload: { onprogress: ((progress: ProgressEvent) => void) | null } = { onprogress: null };
	onload: Listener | null = null;
	onerror: Listener | null = null;
	onabort: Listener | null = null;
	status = 0;
	sentHeaders: Record<string, string> = {};
	open = vi.fn();
	setRequestHeader(name: string, value: string) {
		this.sentHeaders[name] = value;
	}
	reportProgress(loaded: number, total: number) {
		this.upload.onprogress?.({ lengthComputable: true, loaded, total } as ProgressEvent);
	}
	send() {
		StandInRequest.settleWith(this);
	}
	abort() {
		this.onabort?.();
	}
}

const picture = new File([new Uint8Array([1, 2, 3, 4])], 'grid.png', { type: 'image/png' });
const storageAddress = 'https://store.example/put';

function sendThePicture(settleWith: (request: StandInRequest) => void, watching = {}) {
	StandInRequest.settleWith = settleWith;
	vi.stubGlobal('XMLHttpRequest', StandInRequest);
	return putIntoStorage(storageAddress, picture, 'image/png', watching);
}

describe('sending a file into storage', () => {
	afterEach(() => vi.unstubAllGlobals());

	it('says how far it has got, and that it arrived', async () => {
		const fractions: number[] = [];
		const arriving = (request: StandInRequest) => {
			request.reportProgress(2, 4);
			request.status = 200;
			request.onload?.();
		};
		const outcome = await sendThePicture(arriving, { onProgress: (fraction: number) => fractions.push(fraction) });
		expect(outcome).toBe(putOutcomes.arrived);
		expect(fractions).toEqual([0.5]);
	});

	it('tells a refusal from a host that forbids the address', async () => {
		const refusing = (request: StandInRequest) => {
			request.status = 403;
			request.onload?.();
		};
		expect(await sendThePicture(refusing)).toBe(putOutcomes.refused);
		expect(await sendThePicture((request) => request.onerror?.())).toBe(putOutcomes.unreachable);
	});

	it('stops when it is cancelled, and never starts once it already was', async () => {
		const stopper = new AbortController();
		const cancelledMidway = () => stopper.abort();
		expect(await sendThePicture(cancelledMidway, { signal: stopper.signal })).toBe(putOutcomes.stopped);
		const neverStarted = vi.fn();
		expect(await sendThePicture(neverStarted, { signal: stopper.signal })).toBe(putOutcomes.stopped);
		expect(neverStarted).not.toHaveBeenCalled();
	});
});
