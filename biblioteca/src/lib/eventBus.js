let nextId = 1;
const listeners = new Set();
export function subscribe(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
export function emit(event) {
  const payload = { id: nextId++, at: new Date(), ...event };
  listeners.forEach((listener) => listener(payload));
}
