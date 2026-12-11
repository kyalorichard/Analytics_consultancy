"use client";

import {useEffect} from "react";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (options: {
          pageLanguage: string;
          includedLanguages: string;
          autoDisplay: boolean;
          layout?: number;
        }, elementId: string) => unknown;
        InlineLayout?: {SIMPLE: number};
      };
    };
  }
}

export default function GoogleTranslate() {
  useEffect(() => {
    const elementId = "google_translate_element";
    const initialise = () => {
      const TranslateElement = window.google?.translate?.TranslateElement;
      if (!TranslateElement || document.getElementById(elementId)?.childElementCount) return;
      new TranslateElement({
        pageLanguage: "en",
        includedLanguages: "en,fr,es,pt",
        autoDisplay: false,
        layout: window.google?.translate?.InlineLayout?.SIMPLE
      }, elementId);
    };

    window.googleTranslateElementInit = initialise;
    if (window.google?.translate?.TranslateElement) {
      initialise();
    } else if (!document.querySelector('script[data-google-translate="true"]')) {
      const script = document.createElement("script");
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      script.dataset.googleTranslate = "true";
      document.head.appendChild(script);
    }

    return () => {
      delete window.googleTranslateElementInit;
    };
  }, []);

  return (
    <div className="language-switcher" aria-label="Website language">
      <span className="language-label">LANGUAGE</span>
      <div id="google_translate_element" />
    </div>
  );
}
