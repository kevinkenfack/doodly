import type { Settings } from "@/lib/generate";
import { useState } from "react";
import { Activity, Check, Copy, LoaderCircle } from "lucide-react";
import { McpMark } from "./ui";
import { useTranslations } from "next-intl";

type Props = {
  design: Settings;
  origin: string;
  copy: (value: string, success?: string) => void;
};
function CodeBlock({ value, copy }: { value: string; copy: Props["copy"] }) {
  return (
    <div className="snippet">
      <pre>
        <code>{value}</code>
      </pre>
      <button
        className="round"
        aria-label="Copy code"
        title="Copy code"
        onClick={() => copy(value)}
      >
        <Copy size={17} />
      </button>
    </div>
  );
}
export function Connect({ origin, copy, design }: Props) {
  const t = useTranslations("connect");
  const [tab, setTab] = useState(t("endpoint"));
  const [status, setStatus] = useState("idle");
  const [toolCount, setToolCount] = useState(0);
  const url = origin + "/api/mcp";
  const examples: Record<string, string> = {
    [t("endpoint")]: url,
    [t("codex")]: `[mcp_servers.doodly]\nurl = "${url}"`,
    [t("json")]: JSON.stringify({ mcpServers: { doodly: { url } } }, null, 2),
  };
  async function test() {
    setStatus("pending");
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json, text/event-stream",
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "tools/list",
          params: {},
        }),
      });
      const data = await response.json();
      if (
        !response.ok ||
        !data.result?.tools?.some(
          (t: { name: string }) => t.name === "generate_avatar",
        )
      )
        throw new Error();
      setToolCount(data.result.tools.length);
      setStatus("ok");
    } catch {
      setStatus("failed");
    }
  }
  const prompt = `Use Doodly's generate_avatar tool to create an SVG with these settings ${JSON.stringify(design)}`;
  return (
    <>
      <h2>
        <McpMark size={26} />
        {t("title")}
      </h2>
      <p>
        {t("description")}
      </p>
      <div className="segments">
        {Object.keys(examples).map((t) => (
          <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      <p className="caption">
        {tab === t("endpoint")
          ? t("endpointHint")
          : tab === t("codex")
            ? t("codexHint")
            : t("jsonHint")}
      </p>
      <CodeBlock value={examples[tab]} copy={copy} />
      <button
        className="button black"
        onClick={test}
        disabled={status === "pending"}
      >
        {status === "ok" ? (
          <Check />
        ) : status === "pending" ? (
          <LoaderCircle className="spin" />
        ) : (
          <Activity />
        )}
        {
          {
            idle: t("test"),
            pending: t("connecting"),
            ok: t("connected", { count: toolCount }),
            failed: t("retry"),
          }[status]
        }
      </button>
      {status === "failed" && (
        <p role="alert">
          {t("failed")}
        </p>
      )}
      <hr />
      <h3>{t("tryDesign")}</h3>
      <p>{t("promptBody")}</p>
      <button className="button" onClick={() => copy(prompt, t("promptCopied"))}>
        <Copy />
        {t("copyPrompt")}
      </button>
    </>
  );
}
