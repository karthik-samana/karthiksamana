import type Lenis from "lenis";

let instance: Lenis | null = null;

export const lenisStore = {
  set(lenis: Lenis | null) {
    instance = lenis;
  },
  stop() {
    instance?.stop();
  },
  start() {
    instance?.start();
  },
};
