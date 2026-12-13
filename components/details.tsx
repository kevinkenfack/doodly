"use client";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getStyle, playPath } from "@/lib/generate";
import { Graphic, Site, Snippets, Seed, examples } from "./site";

export default function Details({
  id,
  initial,
}: {
  id: string;
  initial: string;
}) {
  const s = getStyle(id);
  const t = useTranslations("details");
  const common = useTranslations("common");
  const traitT = useTranslations("playground");
  const locale = useLocale();
  const [name, set] = useState(initial);
  const options = { style: id, seed: name.trim() || "Kevin Kenfack" };
  const traitLabels: Record<string, string> = {
    gender: traitT("traitLabels.gender"),
    hair: traitT("traitLabels.hair"),
    glasses: traitT("traitLabels.glasses"),
    mouth: traitT("traitLabels.mouth"),
    extra: traitT("traitLabels.extra"),
  };
  const optionLabels = Object.keys(s.options)
    .map((option) => traitLabels[option] ?? option)
    .join(", ");
  return (
    <Site settings={options}>
      <div className="wide inner-page gallery">
        <Link href="/styles" className="textlink">
          <ArrowLeft size={17} />
          {common("allStyles")}
        </Link>
        <div className="section-title">
          <h1>{s.name}</h1>
          <Link className="act primary" href={playPath(options)}>
            {t("openPlayground")} <ArrowRight size={18} />
          </Link>
        </div>
        <p>
          {locale === "fr" ? t(id === "folk" ? "folkDescription" : "inkDescription") : s.description} &nbsp; {s.author} ·{" "}
          <a href="/license.txt">{s.license}</a>
          {s.animated ? ` · ${t("animated")}` : ""}
        </p>
        <div className="variations">
          {examples.slice(0, 16).map((seed) => (
            <button
              key={seed}
              onClick={() => set(seed)}
              aria-pressed={seed === name}
            >
              <Graphic options={{ style: id, seed }} />
              {seed}
            </button>
          ))}
        </div>
        <div className="start-code">
          <div>
            <h2>{t("trySeed")}</h2>
            <div className="single-sample">
              <Graphic options={options} />
              <Seed value={name} set={set} />
            </div>
            {Object.keys(s.options).length > 0 && (
              <p>{t("customize", { options: optionLabels })}</p>
            )}
          </div>
          <Snippets options={options} />
        </div>
      </div>
    </Site>
  );
}
