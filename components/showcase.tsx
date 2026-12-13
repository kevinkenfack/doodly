"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Search } from "lucide-react";
import { avatarPath, playPath, type Shape } from "@/lib/generate";
import { ShapeSwitch, StyleSwitch } from "./avatar-controls";
import { CopyButton, Graphic, Site, useOrigin } from "./site";
import css from "./showcase.module.css";

const people = [
  {
    name: "Kevin Kenfack",
    role: "Design lead",
    online: true,
    week: [18, 24, 21, 32, 26, 12, 9],
  },
  {
    name: "Amina Mbarga",
    role: "Engineer",
    online: true,
    week: [20, 15, 28, 16, 23, 14, 12],
  },
  {
    name: "Brice Nguemo",
    role: "Engineer",
    online: false,
    week: [9, 22, 14, 11, 19, 14, 8],
  },
  {
    name: "Chantal Ngono",
    role: "Product",
    online: true,
    week: [13, 10, 11, 15, 21, 8, 3],
  },
  {
    name: "Sasha Ivanova",
    role: "Research",
    online: false,
    week: [7, 12, 9, 15, 11, 6, 4],
  },
  {
    name: "Ravi Rao",
    role: "Support",
    online: true,
    week: [8, 5, 6, 10, 6, 3, 5],
  },
];
type Person = (typeof people)[number];
const online = people.filter((person) => person.online);
const englishDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const frenchDays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
type ChatMessage = {
  who: Person;
  text: string;
  textKey?: "messageOne" | "messageTwo" | "messageThree";
  time: string;
};
const conversation: ChatMessage[] = [
  {
    who: people[0],
    text: "New onboarding screens are ready for review.",
    textKey: "messageOne",
    time: "9:41",
  },
  {
    who: people[1],
    text: "I like the new portraits. Can we use them in chat too?",
    textKey: "messageTwo",
    time: "9:43",
  },
  {
    who: people[3],
    text: "Yes! I’ll add them to the team page.",
    textKey: "messageThree",
    time: "9:46",
  },
];

function Activity({
  week,
  days,
  commits,
  thisWeek,
}: {
  week: number[];
  days: string[];
  commits: string;
  thisWeek: string;
}) {
  const peak = Math.max(...week);
  return (
    <figure className={css.activity}>
      <figcaption>
        {week.reduce((total, n) => total + n, 0)} {commits}
        <small>{thisWeek}</small>
      </figcaption>
      <div className={css.bars}>
        {week.map((count, i) => (
          <div
            className={css.day}
            key={days[i]}
            title={`${days[i]} · ${count} commits`}
          >
            <small>{count}</small>
            <span
              style={{ height: (63 * count) / peak }}
              data-peak={peak === count}
            />
            <small>{days[i]}</small>
          </div>
        ))}
      </div>
    </figure>
  );
}

type TeamProps = {
  person: Person;
  choose: (person: Person) => void;
  style: string;
  shape: Shape;
};

function Team({ person, choose, style, shape }: TeamProps) {
  const t = useTranslations("showcase");
  const [query, setQuery] = useState("");
  const filter = query.trim().replace(/^@/, "").toLowerCase();
  const matches = people.filter((p) => p.name.toLowerCase().includes(filter));
  function select(p: Person) {
    choose(p);
    setQuery("");
  }
  return (
    <section className={css.team} aria-label={t("teamMembers")}>
      <div className={css.heading}>
        <h2>{t("team")}</h2>
        <span>{online.length} {t("online")}</span>
      </div>
      <label className={css.search}>
        <Search size={16} />
        <input
          type="search"
          placeholder={t("findTeammate")}
          aria-label={t("findTeammate")}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              matches.length > 0 &&
              !e.nativeEvent.isComposing
            )
              select(matches[0]);
          }}
        />
      </label>
      {matches.length > 0 ? (
        <ul>
          {matches.map((p) => (
            <li key={p.name}>
              <button
                type="button"
                className={css.person}
                aria-pressed={person === p}
                aria-label={
                  p.name + ", " + t(p.role === "Design lead" ? "roleDesign" : p.role === "Engineer" ? "roleEngineer" : p.role === "Product" ? "roleProduct" : p.role === "Research" ? "roleResearch" : "roleSupport") + (p.online ? ", " + t("onlineStatus") : ", " + t("awayStatus"))
                }
                data-shape={shape}
                title={p.name}
                onClick={() => select(p)}
              >
                <span className={css.presence} data-online={p.online}>
                  <Graphic
                    options={{ style, shape, seed: p.name, motion: false }}
                  />
                </span>
                <span className={css.identity}>
                  {p.name}
                  <small>{t(p.role === "Design lead" ? "roleDesign" : p.role === "Engineer" ? "roleEngineer" : p.role === "Product" ? "roleProduct" : p.role === "Research" ? "roleResearch" : "roleSupport")}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className={css.none} role="status">
          {t("noTeammates")}
        </p>
      )}
    </section>
  );
}

function Chat({ person, choose, style, shape }: TeamProps) {
  const t = useTranslations("showcase");
  const [messages, setMessages] = useState(conversation);
  const [draft, setDraft] = useState("");
  const log = useRef<HTMLUListElement>(null);
  const firstName = person.name.split(" ")[0];
  return (
    <section className={css.chat} aria-label={t("exampleChat")}>
      <div className={css.heading}>
        <h2>{t("teamChat")}</h2>
        <div
          className={css.stack}
          data-shape={shape}
          title={online.map((p) => p.name).join(", ") + " · " + t("online")}
        >
          {online.map((p) => (
            <Graphic
              key={p.name}
              options={{ style, shape, seed: p.name, motion: false }}
            />
          ))}
        </div>
      </div>
      <ul className={css.messages} role="log" ref={log} aria-label={t("messages")}>
        {messages.map(({ who, text, textKey, time }, i) => (
          <li key={i} className={who === person ? css.mine : undefined}>
            <button
              type="button"
              onClick={() => choose(who)}
              aria-label={t("viewPerson", { name: who.name })}
            >
              <Graphic
                options={{ style, shape, seed: who.name, motion: false }}
              />
            </button>
            <div>
              <div className={css.meta}>
                {who.name}
                <small>{time}</small>
              </div>
              <p>{textKey ? t(textKey) : text}</p>
            </div>
          </li>
        ))}
      </ul>
      <form
        className={css.composer}
        onSubmit={(e) => {
          e.preventDefault();
          if (!draft.trim()) return;
          const time = new Date().toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
          });
          setMessages([...messages, { who: person, text: draft.trim(), time }]);
          setDraft("");
          requestAnimationFrame(() => {
            if (log.current) log.current.scrollTop = log.current.scrollHeight;
          });
        }}
      >
        <Graphic options={{ style, shape, seed: person.name, motion: false }} />
        <input
          aria-label={t("replyAs", { name: person.name })}
          placeholder={t("replyAs", { name: firstName })}
          value={draft}
          maxLength={500}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button type="submit" aria-label={t("send")} disabled={!draft.trim()}>
          <ArrowUp size={17} />
        </button>
      </form>
    </section>
  );
}

export default function Showcase() {
  const t = useTranslations("showcase");
  const locale = useLocale();
  const [person, choose] = useState(people[0]);
  const [style, setStyle] = useState("folk");
  const [shape, setShape] = useState<Shape>("circle");
  const origin = useOrigin();
  const options = { style, seed: person.name, shape };
  const team = { person, choose, style, shape };
  const url = origin + avatarPath({ ...options, size: 128 });
  const code = `<img src="${url.replaceAll("&", "&amp;")}" alt="${person.name}" width="128" height="128" />`;

  return (
    <Site settings={options}>
      <div className="wide page-body">
        <div className="page-top">
          <div className={css.title}>
            <h1>{t("title")}</h1>
            <p>{t("subtitle")}</p>
          </div>
          <div className="avatar-toolbar">
            <StyleSwitch options={options} onChange={setStyle} />
            <ShapeSwitch value={shape} onChange={setShape} />
          </div>
        </div>
        <div className={css.example}>
          <Team {...team} />
          <section className={css.profile} aria-label={t("profile")}>
            <div className={css.portrait}>
              <Graphic
                key={person.name}
                options={options}
                alt={person.name + " avatar"}
              />
            </div>
            <h2 aria-live="polite">{person.name}</h2>
            <p>{t(person.role === "Design lead" ? "roleDesign" : person.role === "Engineer" ? "roleEngineer" : person.role === "Product" ? "roleProduct" : person.role === "Research" ? "roleResearch" : "roleSupport")}</p>
            <div className={css.actions}>
              <CopyButton value={code} label={t("copyHtml")} />
              <Link className="act primary" href={playPath(options)}>
                {t("customize")} <ArrowUpRight size={15} />
              </Link>
            </div>
            <Activity week={person.week} days={locale === "fr" ? frenchDays : englishDays} commits={t("commits")} thisWeek={t("thisWeek")} />
          </section>
          <Chat {...team} />
        </div>
      </div>
    </Site>
  );
}
