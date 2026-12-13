/** A tiny, private counter: one cup per tap on the hero cup. */
const KEY = "vl-cups-poured";
const EVENT = "cups:poured";

export const getCups = () => {
  try {
    return Number(window.localStorage.getItem(KEY) ?? 0) || 0;
  } catch {
    return 0;
  }
};

export const addCup = () => {
  const next = getCups() + 1;
  try {
    window.localStorage.setItem(KEY, String(next));
  } catch {
    // private mode: the counter simply stays at zero
  }
  window.dispatchEvent(new CustomEvent<number>(EVENT, { detail: next }));
  return next;
};

export const onCupChange = (handler: (cups: number) => void) => {
  const listener = (event: Event) => handler((event as CustomEvent<number>).detail ?? getCups());
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
};
