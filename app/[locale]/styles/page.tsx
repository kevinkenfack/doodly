"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { playPath, styles } from "@/lib/generate";
import { Graphic, Seed, Site, examples } from "@/components/site";
import css from "./styles.module.css";

export default function Styles() {
  const t = useTranslations("stylesPage");
  const common = useTranslations("common");
  const [name, setName] = useState("Kevin Kenfack");
  const seed = name.trim() || "Kevin Kenfack";
  const index = examples.indexOf(seed);
  const left =
    index < 0
      ? examples[0]
      : examples[(index + examples.length - 1) % examples.length];
  const right =
    index < 0 ? examples[1] : examples[(index + 1) % examples.length];

  return (
    <Site settings={{ seed, style: "folk" }}>
      <div className="wide page-body">
        <div className="page-top">
          <div>
            <h1>{t("title")}</h1>
            <p>{t("subtitle")}</p>
          </div>
          <div className={css.seed}>
            <Seed value={name} set={setName} />
          </div>
        </div>
        <div className={css.pair}>
          {styles.map((style) => {
            const options = {
              style: style.id,
              seed,
              shape: "rounded",
            } as const;
            const details =
              "/styles/" + style.id + "?seed=" + encodeURIComponent(seed);
            const side = (other: string) => (
              <button
                type="button"
                onClick={() => setName(other)}
                aria-label={t("compare", { name: other })}
                title={other}
              >
                <Graphic options={{ ...options, seed: other, motion: false }} />
              </button>
            );
            return (
              <article key={style.id}>
                <div className={css.scene} data-style={style.id}>
                  {side(left)}
                  <Link
                    href={details}
                    aria-label={
                      t("explore", { style: style.name, name: seed })
                    }
                  >
                    <Graphic
                      options={options}
                      alt={seed + " in " + style.name}
                    />
                  </Link>
                  {side(right)}
                </div>
                <div className={css.info}>
                  <div>
                    <h2>
                      <Link href={details}>
                        {style.name} <ArrowRight size={19} />
                      </Link>
                    </h2>
                    <p>
                      {style.id === "folk"
                        ? t("folkDescription")
                        : t("inkDescription")}
                    </p>
                  </div>
                  <Link
                    className={"act secondary " + css.edit}
                    href={playPath(options)}
                    aria-label={t("open", { style: style.name })}
                  >
                    {common("playground")} <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <div className={css.traits}>
          {Object.entries(styles[0].options).map(([key, values]) => (
            <span key={key}>
              <strong>{values.length}</strong> {t(`features.${key}`)}
            </span>
          ))}
          <a href="/license.txt">
            {t("license")} <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </Site>
  );
}
