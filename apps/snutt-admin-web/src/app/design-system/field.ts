import { getContext, setContext } from 'svelte';

let counter = 0;
export const uid = (prefix: string) => `${prefix}-${++counter}`;

/**
 * Fields rendered inside a FilterBar Segment switch to the "bare" boarding-pass look
 * (no box, tracked label above a large value). FilterBar sets this context.
 */
const SEGMENT_KEY = Symbol('ds-segment');
export const setSegmentContext = () => setContext(SEGMENT_KEY, true);
export const inSegment = () => getContext<boolean | undefined>(SEGMENT_KEY) === true;
