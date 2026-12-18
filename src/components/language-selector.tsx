"use client";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { ignitionPath, ignitionPathForLocale } from "@/i18n/ignition-path";

export function LanguageSelector({ inline = false }: { inline?: boolean } = {}) {
  const locale = useLocale();
  const pathname = usePathname();
  const selectLanguage = (language: string) => {
    if (language === locale) return;
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = "superspace-locale=" + language + "; Path=/; Max-Age=31536000; SameSite=Lax" + secure;
    const destination = pathname === ignitionPath
      ? ignitionPathForLocale(language)
      : "/" + language + (pathname === "/" ? "" : pathname);
    window.location.assign(destination + location.search + location.hash);
  };

  if (inline) {
    return (
      <div
        className="editorial-footer-languages"
        role="group"
        aria-label={locale === "es" ? "Idioma del sitio" : "Website language"}
      >
        <button type="button" lang="en" aria-pressed={locale === "en"} onClick={() => selectLanguage("en")}>
          English
        </button>
        <button type="button" lang="es" aria-pressed={locale === "es"} onClick={() => selectLanguage("es")}>
          Español
        </button>
      </div>
    );
  }

  return (
    <label className="language">
      <span className="sr-only">{locale === "es" ? "Idioma" : "Language"}</span>
      <select
        aria-label={locale === "es" ? "Idioma del sitio" : "Website language"}
        value={locale}
        onChange={(event) => selectLanguage(event.target.value)}
        style={{
          font: "inherit",
          color: "inherit",
          background: "transparent",
          border: "1px solid currentColor",
          borderRadius: 6,
          padding: "8px 28px 8px 10px",
          cursor: "pointer",
        }}
      >
        <option value="en" lang="en" style={{ color: "#111", background: "#fff" }}>
          English
        </option>
        <option value="es" lang="es" style={{ color: "#111", background: "#fff" }}>
          Español
        </option>
      </select>
    </label>
  );
}
