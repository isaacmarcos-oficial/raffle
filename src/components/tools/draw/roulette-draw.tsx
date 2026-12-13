"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { ActionButton, ListField } from "../draw-fields";
import { DrawToolLayout } from "../draw-tool-layout";
import { DrawErrors, randomIndex, readList } from "../draw-utils";
import { useDrawAnimation } from "../use-draw-animation";
import { QuickTool } from "@/lib/quick-tools";

const WHEEL_COLORS = ["#c4f36a", "#153d32", "#e7f6d2", "#e99c62", "#b8dfe0", "#ab94de"];

export function RouletteDraw({ tool }: { tool: QuickTool }) {
  const [wheelOptions, setWheelOptions] = useState("");
  const [errors, setErrors] = useState<DrawErrors>({});
  const [results, setResults] = useState<string[]>([]);
  const [wheelRotation, setWheelRotation] = useState(0);
  const { animating, duration, startAnimation } = useDrawAnimation();
  const options = readList(wheelOptions);
  const wheelStyle: CSSProperties = {
    backgroundImage: `conic-gradient(${options.map((_, index) => `${WHEEL_COLORS[index % WHEEL_COLORS.length]} ${index * (360 / options.length)}deg ${(index + 1) * (360 / options.length)}deg`).join(", ")})`,
    transform: `rotate(${wheelRotation}deg)`,
    transition: `transform ${animating ? duration : 0}ms cubic-bezier(0.12, 0.72, 0.12, 1)`,
  };

  function update(value: string) {
    setWheelOptions(value);
    setErrors({});
  }

  function getContrastColor(hex: string) {
    const [r, g, b] = hex
      .replace("#", "")
      .match(/.{2}/g)!
      .map((v) => parseInt(v, 16));

    const brightness = (r * 299 + g * 587 + b * 114) / 1000;

    return brightness > 128 ? "#111827" : "#FFFFFF";
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const entries = readList(wheelOptions);
    if (entries.length < 2) return setErrors({ wheelOptions: "Adicione pelo menos duas opções, uma por linha." });
    if (entries.length > 100) return setErrors({ wheelOptions: "A roleta aceita até 100 opções." });
    try {
      const selectedIndex = randomIndex(entries.length);
      const segmentAngle = 360 / entries.length;
      const wantedAngle = (360 - (selectedIndex + 0.5) * segmentAngle + 360) % 360;
      const currentAngle = ((wheelRotation % 360) + 360) % 360;
      const alignment = (wantedAngle - currentAngle + 360) % 360;
      setWheelRotation(wheelRotation + 5 * 360 + alignment);
      setErrors({});
      startAnimation(() => {
        const selected = entries[selectedIndex];
        setResults((previous) => [selected, ...previous].slice(0, 10));
      });
    } catch {
      setErrors({ wheelOptions: "Não foi possível acessar a fonte aleatória segura deste navegador." });
    }
  }

  return (
    <DrawToolLayout
      tool={tool}
      result={results.length > 0 ? <p className="rounded-2xl bg-green-soft px-5 py-4 text-2xl font-extrabold text-forest">{results[0]}</p> : null}
      resultHeading="A roleta escolheu"
      animating={animating}
      animationMessage="A roleta está girando…"
    >
      <form onSubmit={submit} className="grid gap-6" noValidate>
        <ListField id="wheelOptions" label="Opções da roleta" value={wheelOptions} placeholder={"Pizza\nSushi\nHambúrguer"} hint="Adicione de 2 a 100 opções, uma por linha." error={errors.wheelOptions} onChange={update} />

        <div className="relative size-64 sm:size-72 mx-auto my-4">
          <div
            aria-hidden="true"
            className="absolute -top-3 left-1/2 z-20 -translate-x-1/2
               border-x-14
               border-t-22
               border-x-transparent
               border-t-forest
               drop-shadow-md"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-[7px] border-white shadow-lg ring-1 ring-forest/10"
            style={wheelStyle}
          ></div>

          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-[7px] border-white shadow-lg ring-1 ring-forest/10"
            style={wheelStyle}
          >
            {options.map((option, index) => {
              const segmentAngle = 360 / options.length;
              const angle = index * segmentAngle + segmentAngle / 2;
              const color = WHEEL_COLORS[index % WHEEL_COLORS.length];

              return (
                <div
                  key={`${option}-${index}`}
                  className="pointer-events-none absolute left-1/2 top-1/2"
                  style={{
                    transform: `
            translate(-50%, -50%)
            rotate(${angle}deg)
            translateY(-105px)
          `,
                  }}
                >
                  <span
                    className="block w-20 -translate-x-1/2 truncate text-center text-[10px] font-bold"
                    style={{
                      color: getContrastColor(color),
                      transform: `rotate(${-angle}deg)`,
                    }}
                  >
                    {option}
                  </span>
                </div>
              );
            })}
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-[42%] z-10 rounded-full border-4 border-white bg-forest shadow-md"
          />
        </div>
        <ActionButton animating={animating}>Girar a roleta</ActionButton>
      </form>
    </DrawToolLayout>
  );
}
