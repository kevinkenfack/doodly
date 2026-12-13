import { shapes, styles, type Settings, type Shape } from "@/lib/generate";
import { Graphic } from "./site";
import { useTranslations } from "next-intl";

export function StyleSwitch({
  options,
  onChange,
}: {
  options: Settings;
  onChange: (value: string) => void;
}) {
  const t = useTranslations("common");
  return (
    <div
      className="choice-group style-switch"
      role="group"
      aria-label={t("avatarStyle")}
    >
      {styles.map(({ id, name }) => (
        <button
          key={id}
          type="button"
          aria-pressed={options.style === id}
          onClick={() => onChange(id)}
        >
          <Graphic
            options={{
              seed: options.seed,
              traits: options.traits,
              style: id,
              motion: false,
            }}
          />
          {name}
        </button>
      ))}
    </div>
  );
}

export function ShapeSwitch({
  value,
  onChange,
}: {
  value: Shape;
  onChange: (value: Shape) => void;
}) {
  const t = useTranslations("common");
  return (
    <div
      className="choice-group shape-switch"
      role="group"
      aria-label={t("avatarShape")}
    >
      {shapes.map((shape) => {
        const label = t(shape);
        return (
          <button
            key={shape}
            type="button"
            aria-pressed={shape === value}
            aria-label={label}
            title={label}
            onClick={() => onChange(shape)}
          >
            <span className={shape} />
          </button>
        );
      })}
    </div>
  );
}
