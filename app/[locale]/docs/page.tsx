"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Download } from "lucide-react";
import { StyleSwitch } from "@/components/avatar-controls";
import {
  CopyButton,
  Graphic,
  Seed,
  Site,
  Snippets,
  useOrigin,
} from "@/components/site";
import { avatarPath, playPath } from "@/lib/generate";
import css from "./docs.module.css";


const chapterKeys = [
  ["start", "quickStart"],
  ["api", "httpApi"],
  ["javascript", "javascript"],
  ["mcp", "mcpServer"],
  ["credits", "licenses"],
] as const;
const fields = [
  ["seed", "fieldSeed"],
  ["size", "fieldSize"],
  ["gender", "fieldGender"],
  ["shape", "fieldShape"],
  ["background", "fieldBackground"],
  ["scale", "fieldScale"],
  ["rotate", "fieldRotate"],
  ["flip", "fieldFlip"],
  ["motion", "fieldMotion"],
  ["download", "fieldDownload"],
] as const;
const jsExample = `import { createAvatar } from "doodly-avatars";

const svg = createAvatar({
  style: "folk",
  seed: "Kevin Kenfack",
  traits: { glasses: "round" }
});

const src = "data:image/svg+xml," + encodeURIComponent(svg);`;

function Contents() {
  const [current, setCurrent] = useState("start");
  useEffect(() => {
    const sections = chapterKeys.map(([id]) => document.getElementById(id)!);
    function update() {
      const end =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const visible = sections.filter(
        (el) => el.getBoundingClientRect().top <= 100,
      );
      setCurrent(end ? "credits" : (visible.at(-1)?.id ?? "start"));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const t = useTranslations("docs");
  return (
    <>
      <aside className={css.index} aria-label={t("onThisPage")}>
        <strong>{t("title")}</strong>
        {chapterKeys.map(([id, key]) => (
          <a
            href={"#" + id}
            key={id}
            aria-current={id === current ? "location" : undefined}
          >
            {t(key)}
          </a>
        ))}
      </aside>
      <label className={css.jump}>
        {t("title")}
        <select
          aria-label={t("jumpToSection")}
          value={current}
          onChange={(e) => {
            window.location.hash = e.target.value;
          }}
        >
          {chapterKeys.map(([id, key]) => (
            <option value={id} key={id}>
              {t(key)}
            </option>
          ))}
        </select>
        <ChevronDown size={16} />
      </label>
    </>
  );
}
function Code({ value }: { value: string }) {
  return (
    <div className={css.block}>
      <pre>
        <code>{value}</code>
      </pre>
      <CopyButton value={value} />
    </div>
  );
}

export default function Guide() {
  const origin = useOrigin();
  const t = useTranslations("docs");
  const common = useTranslations("common");
  const [name, setName] = useState("Kevin Kenfack");
  const [style, setStyle] = useState("folk");
  const settings = { style, seed: name.trim() || "Kevin Kenfack" };
  const url = origin + avatarPath(settings);
  return (
    <Site settings={settings}>
      <div className={"wide page-body " + css.guide}>
        <Contents />
        <article className={css.article}>
          <section id="start">
            <h1>{t("firstAvatar")}</h1>
            <p>
              {t("firstAvatarBody")} <Link href="/styles">{common("styles")}</Link>.
            </p>
            <div className={css.try}>
              <Graphic options={settings} alt={settings.seed + " avatar"} />
              <Seed value={name} set={setName} />
              <StyleSwitch options={settings} onChange={setStyle} />
            </div>
            <Snippets options={settings} />
            <div className={css.actions}>
              <Link className="act primary" href={playPath(settings)}>
                {t("openPlayground")} <ArrowUpRight size={16} />
              </Link>
              <a href={url} target="_blank" rel="noreferrer">
                {t("viewImage")} <ArrowUpRight size={15} />
              </a>
            </div>
          </section>
          <section id="api">
            <h2>{t("httpApi")}</h2>
            <p>
              {t("httpBody")} {" "}
              <code>
                /api/v1/{"{style}"}/{"{format}"}
              </code>
            </p>
            <Code
              value={origin + "/api/v1/ink/png?seed=Kai&size=128&glasses=round"}
            />
            <p>
              {t("publicLinks")}
            </p>
            <h3>{t("queryParameters")}</h3>
            <table>
              <thead>
                <tr>
                  <th scope="col">{t("option")}</th>
                  <th scope="col">{t("acceptedValues")}</th>
                </tr>
              </thead>
              <tbody>
                {fields.map(([key, value]) => (
                  <tr key={key}>
                    <th scope="row">{key}</th>
                    <td>{t(value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              {t("traitsUrl")} <code>&amp;hair=bun</code> or <code>&amp;glasses=round</code>. The {" "}
              <Link href="/api/styles">style manifest</Link> lists all supported
              values. Invalid options return HTTP 400.
            </p>
          </section>
          <section id="javascript">
            <h2>{t("javascript")}</h2>
            <p>
              {t("javascriptBody")}
            </p>
            <a
              className="act secondary"
              href="/doodly-avatars-1.0.0.tgz"
              download
            >
              <Download size={16} /> {t("downloadPackage")}
            </a>
            <Code value="npm install ./doodly-avatars-1.0.0.tgz" />
            <Code value={jsExample} />
            <p>
              {t("traitsReact")}
            </p>
          </section>
          <section id="mcp">
            <h2>{t("mcpServer")}</h2>
            <p>
              {t("connectAssistant")}
            </p>
            <Code value={origin + "/api/mcp"} />
            <h3>Codex</h3>
            <Code
              value={"codex mcp add doodly --url " + origin + "/api/mcp"}
            />
            <h3>{t("localStdio")}</h3>
            <p>
              {t("stdioBody")}
            </p>
            <Code value="node server/mcp.mjs" />
            <h3>{t("tryPrompt")}</h3>
            <Code value={t("promptExample")} />
            <p>
              {t("toolsBody")}
            </p>
          </section>
          <section id="credits">
            <h2>{t("licenses")}</h2>
            <p>
              {t("licenseBody")}
            </p>
          </section>
        </article>
      </div>
    </Site>
  );
}
