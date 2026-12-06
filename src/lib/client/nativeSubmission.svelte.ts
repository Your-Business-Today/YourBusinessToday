/**
 * A button that sends a form the browser posts by itself (no use:enhance) shows
 * that it is working from the moment it is pressed until the next page arrives.
 * A form whose submit is taken over by use:enhance stops the browser's own
 * send, so it is left to its own tracker. Whether the send was taken over is read
 * only once every listener has had the event: the browser runs microtasks between
 * listeners, so marking the button sooner disabled it before use:enhance read the
 * form, and the button's own name and value were left out of what was sent.
 */
export class NativeSubmission {
	isSending = $state(false);

	watch(button: HTMLButtonElement): () => void {
		const form = button.form;
		if (form === null) return () => {};
		const markSending = (event: SubmitEvent) => {
			if (event.submitter !== button) return;
			setTimeout(() => (this.isSending = !event.defaultPrevented));
		};
		const markReturned = () => (this.isSending = false);
		form.addEventListener('submit', markSending);
		window.addEventListener('pageshow', markReturned);
		return () => {
			form.removeEventListener('submit', markSending);
			window.removeEventListener('pageshow', markReturned);
		};
	}
}
