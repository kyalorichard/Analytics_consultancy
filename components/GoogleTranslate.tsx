"use client";

import {useCallback, useEffect, useRef, useState} from "react";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (options: {
          pageLanguage: string;
          includedLanguages: string;
          autoDisplay: boolean;
        }, elementId: string) => unknown;
      };
    };
  }
}

const languages = [
  {code: "en", label: "English"},
  {code: "fr", label: "Français"},
  {code: "es", label: "Español"},
  {code: "pt", label: "Português"}
];

export default function GoogleTranslate() {
  const [language, setLanguage] = useState("en");
  const pendingLanguage = useRef("en");

  const applyLanguage = useCallback((code: string) => {
    pendingLanguage.current = code;
    const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (!combo) return;
    combo.value = code;
    combo.dispatchEvent(new Event("change", {bubbles: true}));
  }, []);

  useEffect(() => {
    const elementId = "google_translate_element";
    let disposed = false;

    const initialise = () => {
      if (disposed) return;
      const TranslateElement = window.google?.translate?.TranslateElement;
      const mount = document.getElementById(elementId);
      if (!TranslateElement || !mount || mount.dataset.initialised === "true") return;
      mount.dataset.initialised = "true";
      new TranslateElement({
        pageLanguage: "en",
        includedLanguages: "en,fr,es,pt",
        autoDisplay: false
      }, elementId);

      // Google creates its select asynchronously after constructing the widget.
      window.setTimeout(() => {
        const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
        if (combo && pendingLanguage.current !== "en") {
          combo.value = pendingLanguage.current;
          combo.dispatchEvent(new Event("change", {bubbles: true}));
        }
      }, 500);
    };

    window.googleTranslateElementInit = initialise;
    if (window.google?.translate?.TranslateElement) {
      initialise();
    } else {
      let script = document.querySelector<HTMLScriptElement>('script[data-google-translate="true"]');
      if (!script) {
        script = document.createElement("script");
        script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        script.dataset.googleTranslate = "true";
        document.head.appendChild(script);
      } else {
        script.addEventListener("load", initialise, {once: true});
      }
    }

    return () => {
      disposed = true;
      if (window.googleTranslateElementInit === initialise) {
        delete window.googleTranslateElementInit;
      }
    };
  }, []);

  return (
    <div className="language-switcher">
      <label className="language-label" htmlFor="site-language">LANGUAGE</label>
      <select
        id="site-language"
        className="language-select"
        aria-label="Select website language"
        value={language}
        onChange={(event) => {
          const code = event.target.value;
          setLanguage(code);
          applyLanguage(code);
        }}
      >
        {languages.map((item) => (
          <option key={item.code} value={item.code}>{item.label}</option>
        ))}
      </select>
      <div id="google_translate_element" aria-hidden="true" />
    </div>
  );
}
