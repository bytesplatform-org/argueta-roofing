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
    // Google Translate writes its own copy of googtrans on the parent domain
    // (.example.com when served from www.example.com). One left there keeps
    // the page in Spanish, so clear every level before setting ours.
    const host = location.hostname;
    const parts = host.split(".");
    const domains = ["", host];
    for (let i = 0; i < parts.length - 1; i++) domains.push(`.${parts.slice(i).join(".")}`);
    for (const d of domains) {
      document.cookie = `googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${d ? `; domain=${d}` : ""}`;
    }
    // no cookie at all is English, the page's own language
    if (lang === "es") document.cookie = "googtrans=/en/es; path=/";
    location.reload();
  };

  return (
    <button className="lang notranslate" onClick={() => set(es ? "en" : "es")} aria-label={es ? "View in English" : "Ver en español"}>
      {es ? "English" : "Español"}
    </button>
  );
}
