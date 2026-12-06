import { cubicOut } from 'svelte/easing';
import type { FlipParams } from 'svelte/animate';
import type { FadeParams, FlyParams, SlideParams } from 'svelte/transition';

const lessMotionQuery = '(prefers-reduced-motion: reduce)';

/** A device that asks for less motion gets a plain fade: every distance below is nothing there. */
const isLessMotionAsked = typeof window !== 'undefined' && window.matchMedia(lessMotionQuery).matches;

function distance(pixels: number): number {
	return isLessMotionAsked ? 0 : pixels;
}

/** How the site's surfaces move: quick enough never to wait for, slow enough to read as a change of place. */
export const backdropFade: FadeParams = { duration: 150 };

export const progressLineEnd: FadeParams = { duration: 240 };

export const dialogRise: FlyParams = { y: distance(12), duration: 200, easing: cubicOut };

export const sheetSlide: FlyParams = { x: distance(64), duration: 240, easing: cubicOut };

/** The phone's side bar slides in from the left edge, as wide as the drawer. */
export const drawerSlide: FlyParams = { x: distance(-288), duration: 200, easing: cubicOut, opacity: isLessMotionAsked ? 0 : 1 };

export const menuDrop: FlyParams = { y: distance(-6), duration: 150, easing: cubicOut };

export const foldOpen: SlideParams = { duration: 200, easing: cubicOut };

export const rowMove: FlipParams = { duration: 250, easing: cubicOut };

export const tabSwap: FadeParams = { duration: 150 };

/** How a view arrives: a short rise and fade, so a click reads as a replace rather than a page load. */
export const viewEntrance: FlyParams = { y: distance(10), duration: 220, easing: cubicOut };

/** A button giving slightly under the finger: scaled to 97% for the press, back as it lifts. */
export const pressDown = { scale: 0.97, duration: 80 };

/** One turn of the working spinner, linear and looping; the only thing besides the skeleton that loops. */
export const spinnerTurn = { duration: 700 };

/** The 3px line under the band while a page loads: it shows after 150ms and runs most of the way in 2.4s. */
export const progressLine = { delay: 150, duration: 2400 };

/** A skeleton's slow breath while it stands in for a page or a list that is loading. */
export const skeletonBreath = { duration: 1400 };

/** A notice rising into the bottom corner. */
export const noticeArrive: FlyParams = { y: distance(12), duration: 200, easing: cubicOut };

/** A notice leaving, after five seconds or when it is dismissed. */
export const noticeLeave: FadeParams = { duration: 150 };

/** The tick drawing itself as a button turns to Saved. */
export const tickDraw = { duration: 240 };

/** The tint fading from a row that has just arrived in a list: the one colour that is allowed to fade. */
export const rowSettle = { duration: 1200 };
