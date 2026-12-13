"use client";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  Search,
  Moon,
  Sun,
  ArrowRight,
  Check,
  Copy,
  Dices,
  Menu,
  X,
  BookOpen,
  Download,
} from "lucide-react";
import { Modal } from "./ui";
import { Connect } from "./integrations";
import Stars from "./stars";
import {
  avatarPath,
  createAvatar,
  styles,
  playPath,
  type Settings,
} from "@/lib/generate";

import { examples } from "@/lib/gallery";
export { examples };
const linkKeys = [
  ["gallery", "/gallery"],
  ["showcase", "/showcase"],
  ["playground", "/playground"],
  ["styles", "/styles"],
  ["docs", "/docs"],
] as const;
export function useOrigin() {
  const [origin, set] = useState("");
  useEffect(() => {
    const frame = requestAnimationFrame(() => set(location.origin));
    return () => cancelAnimationFrame(frame);
  }, []);
  return origin;
}
export function Graphic({
  options,
  alt = "",
  lazy = false,
}: {
  options: Settings;
  alt?: string;
  lazy?: boolean;
}) {
  const src =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(createAvatar(options));
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      draggable="false"
      width="160"
      height="160"
      loading={lazy ? "lazy" : "eager"}
    />
  );
}
export function Seed({
  value,
  set,
}: {
  value: string;
  set: (value: string) => void;
}) {
  const t = useTranslations("common");
  function roll() {
    const choices = examples.filter((name) => name !== value);
    set(choices[Math.floor(Math.random() * choices.length)]);
  }
  return (
    <div className="seedline">
        <label>
        {t("seedLabel")}
        <input
          type="text"
          placeholder={t("seedPlaceholder")}
          spellCheck={false}
          autoComplete="off"
          maxLength={128}
          value={value}
          onChange={(e) => set(e.target.value)}
          onBlur={() => {
            if (!value.trim()) set("Kevin Kenfack");
          }}
        />
      </label>
      <button
        type="button"
        onClick={roll}
        aria-label={t("randomSeed")}
        title={t("randomSeed")}
      >
        <Dices />
      </button>
    </div>
  );
}
export function CopyButton({
  value,
  label = "",
}: {
  value: string;
  label?: string;
}) {
  const [status, setStatus] = useState("");
  const t = useTranslations("common");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(t("copied"));
    } catch {
      setStatus(t("copyFailed"));
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 1700);
  }
  return (
    <button
      className={label ? "act secondary" : "icon-copy"}
      onClick={copy}
      aria-label={status || label || t("copyCode")}
      title={status || label || t("copyCode")}
    >
      {status === t("copied") ? <Check /> : <Copy />}
      {(label || status) && <span>{status || label}</span>}
    </button>
  );
}
export function Site({
  children,
  settings,
  gallery,
  bare,
}: {
  children: ReactNode;
  settings?: Settings;
  gallery?: boolean;
  bare?: boolean;
}) {
  const current = usePathname();
  const locale = useLocale();
  const t = useTranslations("common");
  const links = linkKeys.map(([key, url]) => [t(key), url] as const);
  const origin = useOrigin();
  const [modal, setModal] = useState("");
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);
  const [toast, setToast] = useState("");
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        setDark(localStorage.getItem("odd-theme") === "dark");
      } catch {}
    });
    const shortcut = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setModal("search");
        setQuery("");
      }
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", shortcut);
    return () => {
      window.removeEventListener("keydown", shortcut);
      cancelAnimationFrame(frame);
    };
  }, []);
  function theme() {
    setDark(!dark);
    try {
      localStorage.setItem("odd-theme", dark ? "light" : "dark");
    } catch {}
  }
  async function copy(value: string, note = "Copied") {
    try {
      await navigator.clipboard.writeText(value);
      setToast(note);
    } catch {
      setToast(t("allowClipboard"));
    }
    setTimeout(() => setToast(""), 2000);
  }
  const choices = styles.filter((s) =>
    (s.name + " " + s.id + " " + s.category)
      .toLowerCase()
      .includes(query.toLowerCase().trim()),
  );
  return (
    <div
      className={
        "site" +
        (dark ? " night" : "") +
        (gallery ? " wall-site" : "") +
        (bare ? " bare-site" : "")
      }
    >
      {!bare && (
        <header>
          <div className="wide mast">
            <Link href="/" className="brand" aria-label="Doodly">
              <span />
              Doodly
            </Link>
            <nav
              className={menu ? "opened" : ""}
              id="navigation"
              aria-label={t("mainNavigation")}
            >
              {links.map(([name, url]) => (
                <Link
                  onClick={() => setMenu(false)}
                  key={name}
                  href={
                    gallery && settings && url === "/playground"
                      ? playPath(settings)
                      : url
                  }
                  aria-current={
                    current === url
                      ? "page"
                      : current.startsWith(url + "/")
                        ? "location"
                        : undefined
                  }
                >
                  {name}
                </Link>
              ))}
            </nav>
            <div className="mast-actions">
              <Stars compact />
              <Link
                className="locale-toggle"
                href={current || "/"}
                locale={locale === "fr" ? "en" : "fr"}
                aria-label={t("switchLanguage", { language: locale === "fr" ? t("english") : t("french") })}
                title={t("switchLanguage", { language: locale === "fr" ? t("english") : t("french") })}
              >
                {locale === "fr" ? "EN" : "FR"}
              </Link>
              <button
                onClick={theme}
                aria-label={dark ? t("lightTheme") : t("darkTheme")}
                className="theme"
              >
                {dark ? <Sun /> : <Moon />}
              </button>
              <button
                className="hamburger"
                aria-label={t("navigationMenu")}
                aria-controls="navigation"
                aria-expanded={menu}
                onClick={() => setMenu(!menu)}
              >
                {menu ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </header>
      )}
      <main>{children}</main>
      {!bare && (
        <footer>
          <div className="wide">
            <Link className="brand" href="/">
              <span />
              Doodly
            </Link>
            <a href="/license.txt">{t("mitLicense")}</a>
            <Link href="/styles">{t("styles")}</Link>
            <Link href="/docs">{t("developerDocs")}</Link>
            <button onClick={() => setModal("connect")}>{t("mcpServer")}</button>
          </div>
        </footer>
      )}
      {modal && (
        <Modal
          title={modal === "connect" ? t("connectMcp") : t("search")}
          close={() => setModal("")}
          variant="site-modal"
        >
          {modal === "connect" ? (
            <Connect
              origin={origin}
              design={settings ?? { style: "folk", seed: "Kevin Kenfack" }}
              copy={copy}
            />
          ) : (
            <>
              <h2>{t("searchDoodly")}</h2>
              <label className="searchbox">
                <Search size={19} />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("searchPlaceholder")}
                  aria-label={t("search")}
                />
              </label>
              <div className="matches">
                {[
                  ...links,
                  [t("httpApi"), "/docs#api"],
                  [t("javascriptLibrary"), "/docs#javascript"],
                  [t("mcpServer"), "/docs#mcp"],
                ]
                  .filter(([name]) =>
                    name.toLowerCase().includes(query.toLowerCase()),
                  )
                  .map(([name, url]) => (
                    <Link key={url} onClick={() => setModal("")} href={url}>
                      <BookOpen size={18} />
                      {name}
                      <ArrowRight />
                    </Link>
                  ))}
                {choices.map((s) => (
                  <Link
                    key={s.id}
                    onClick={() => setModal("")}
                    href={playPath({
                      style: s.id,
                      seed: settings?.seed ?? "Kevin Kenfack",
                    })}
                  >
                    <Graphic
                      options={{ style: s.id, seed: "Kevin Kenfack", motion: false }}
                    />
                    {s.name}
                    <ArrowRight />
                  </Link>
                ))}
                <p>{t("noMatches")}</p>
              </div>
            </>
          )}
          {toast && (
            <div role="status" className="toast">
              {toast}
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}

const snippets = ["HTTP API", "HTML", "JavaScript", "MCP"] as const;
export function Snippets({
  options,
  format = "svg",
}: {
  options: Settings;
  format?: "png" | "svg";
}) {
  const t = useTranslations("common");
  const [tab, setTab] = useState<(typeof snippets)[number]>("HTTP API");
  const origin = useOrigin();
  const url = origin + avatarPath(options, format);
  const data = JSON.stringify(options, null, 2);
  const source = {
    "HTTP API": url,
    HTML: `<img src="${url.replaceAll("&", "&amp;")}"\n  alt="Avatar" width="64" height="64" />`,
    JavaScript:
      format === "png"
        ? `const image = await fetch(${JSON.stringify(url)});\nconst png = await image.blob();`
        : `import { createAvatar } from "doodly-avatars";\n\nconst svg = createAvatar(${data});`,
    MCP: JSON.stringify(
      { name: "generate_avatar", arguments: { ...options, format } },
      null,
      2,
    ),
  }[tab];
  return (
    <div className="samples">
      <div>
        {snippets.map((item) => (
          <button
            key={item}
            aria-pressed={tab === item}
            onClick={() => setTab(item)}
          >
            {item}
          </button>
        ))}
        <CopyButton value={source} />
      </div>
      <pre>
        <code>{source}</code>
      </pre>
      {tab === "JavaScript" && format === "svg" && (
        <Link href="/docs#javascript">
          {t("installPackage")} <Download size={15} />
        </Link>
      )}
    </div>
  );
}
