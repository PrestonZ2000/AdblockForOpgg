(() => {
  "use strict";

  // Runs in the page's MAIN world before OP.GG scripts. The signature and
  // 2000 ms delay are deliberately narrow so ordinary timers are untouched.
  let active = true;
  let lifeOwnerValue;

  document.addEventListener("opgg-light-adblock-state", (event) => {
    active = event.detail !== false;
  });

  const nativeSetTimeout = window.setTimeout;
  window.setTimeout = new Proxy(nativeSetTimeout, {
    apply(target, thisArg, args) {
      const [callback, delay] = args;
      if (active && Number(delay) === 2000) {
        let source = "";
        try {
          source = typeof callback === "function"
            ? Function.prototype.toString.call(callback)
            : String(callback);
        } catch (_) {}

        if (/adblock|ad.?blocker|lifeOnwer/i.test(source)) return 0;
      }
      return Reflect.apply(target, thisArg, args);
    }
  });

  try {
    Object.defineProperty(window, "lifeOnwer", {
      configurable: false,
      enumerable: false,
      get() {
        return active ? undefined : lifeOwnerValue;
      },
      set(value) {
        if (!active) lifeOwnerValue = value;
      }
    });
  } catch (_) {}
})();
