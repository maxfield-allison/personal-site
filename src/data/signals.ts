// The status vocabulary. Every coloured light on the site is one of these and
// always sits beside its label.
export type Signal = 'live' | 'done' | 'testing';

export const SIGNAL_LABEL: Record<Signal, string> = {
  live: 'Live',
  done: 'Complete',
  testing: 'In testing',
};
