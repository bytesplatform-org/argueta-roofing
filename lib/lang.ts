/**
 * Spanish is Google Translate over the English page (see LanguageToggle).
 * It swaps the text in a while after load, so anything that reveals the
 * page waits for it rather than showing English first.
 */

/** the longest the page is held for a translation that never comes */
const TRANSLATE_MAX = 4500;

export const isSpanish = () => typeof document !== "undefined" && /googtrans=\/en\/es/.test(document.cookie);

/** Resolves once Google Translate has put the page in Spanish (at once in English). */
export function whenTranslated(): Promise<void> {
  if (!isSpanish()) return Promise.resolve();
  const html = document.documentElement;
  const done = () => html.classList.contains("translated-ltr");
  if (done()) return Promise.resolve();
  return new Promise((resolve) => {
    const finish = () => {
      mo.disconnect();
      clearTimeout(timer);
      // the class goes on as it starts; give the text nodes a moment to follow
      setTimeout(resolve, 250);
    };
    const mo = new MutationObserver(() => done() && finish());
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    const timer = setTimeout(finish, TRANSLATE_MAX);
  });
}
