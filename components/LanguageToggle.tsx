"use client";

import { useEffect, useState } from "react";

/**
 * EN / ES through Google Translate, as the current site does: the choice
 * lives in the googtrans cookie and the translate script only loads once
 * Spanish has been asked for.
 */
export default function LanguageToggle() {
  const [es, setEs] = useState(false);

  useEffect(() => {
    const on = /googtrans=\/en\/es/.test(document.cookie);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the cookie after hydration
    setEs(on);
    if (!on || document.getElementById("gt-script")) return;
    const w = window as unknown as Record<string, unknown>;
    w.googleTranslateInit = () => {
      const g = (w.google as { translate: { TranslateElement: new (o: object, id: string) => unknown } }).translate;
      new g.TranslateElement({ pageLanguage: "en", includedLanguages: "en,es", autoDisplay: false }, "gt-mount");
    };
    const mount = document.createElement("div");
    mount.id = "gt-mount";
    mount.hidden = true;
    document.body.append(mount);
    const s = document.createElement("script");
    s.id = "gt-script";
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateInit";
    document.body.append(s);
  }, []);

  const set = (lang: "en" | "es") => {
    const host = location.hostname;
    const value = lang === "es" ? "/en/es" : "/en/en";
    document.cookie = `googtrans=${value}; path=/`;
    document.cookie = `googtrans=${value}; path=/; domain=${host}`;
    location.reload();
  };

  return (
    <button className="lang notranslate" onClick={() => set(es ? "en" : "es")} aria-label={es ? "View in English" : "Ver en español"}>
      {es ? "English" : "Español"}
    </button>
  );
}
