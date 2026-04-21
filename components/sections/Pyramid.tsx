"use client";

import { useState } from "react";
import { pyramidLevels, type PyramidLevel } from "@/lib/data/pyramid";
import { IconChevronDown } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

function trapezoidPoints(widthTop: number, widthBottom: number, height = 100) {
  const vbWidth = 720;
  const halfTop = (widthTop * vbWidth) / 2 / 100;
  const halfBottom = (widthBottom * vbWidth) / 2 / 100;
  const cx = vbWidth / 2;
  return `${cx - halfTop},4 ${cx + halfTop},4 ${cx + halfBottom},${height - 4} ${cx - halfBottom},${height - 4}`;
}

function trianglePoints() {
  const vbWidth = 720;
  return `${vbWidth / 2},4 530,76 190,76`;
}

// Width percentages per level (top-down, narrowest → widest)
const levelShapes: { top: number; bottom: number; height: number; isTriangle?: boolean }[] = [
  { top: 0, bottom: 0, height: 80, isTriangle: true },
  { top: 47, bottom: 67, height: 84 },
  { top: 67, bottom: 80, height: 90 },
  { top: 80, bottom: 91, height: 94 },
  { top: 91, bottom: 100, height: 100 },
];

function LevelShape({
  level,
  idx,
  open,
  onToggle,
}: {
  level: PyramidLevel;
  idx: number;
  open: boolean;
  onToggle: () => void;
}) {
  const shape = levelShapes[idx];
  const points = shape.isTriangle
    ? trianglePoints()
    : trapezoidPoints(shape.top, shape.bottom, shape.height);

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={`pyr-panel-${level.id}`}
      className={cn(
        "group relative block w-full max-w-[720px] mx-auto cursor-pointer transition-[filter,transform] duration-200",
        "hover:brightness-[1.04] active:scale-[0.997]",
      )}
    >
      <svg
        viewBox={`0 0 720 ${shape.height}`}
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full"
        preserveAspectRatio="none"
      >
        <polygon
          points={points}
          fill={level.palette.bg}
          stroke={level.palette.eyebrow}
          strokeWidth="1.2"
        />
      </svg>

      {/* Text overlay — HTML for crisp scaling */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
        <div
          className="font-display font-medium text-[0.95rem] md:text-[1.05rem] leading-tight"
          style={{ color: level.palette.text }}
        >
          {level.title}
        </div>
        <div
          className="mt-1 text-[0.7rem] md:text-[0.78rem]"
          style={{ color: level.palette.eyebrow }}
        >
          {level.subtitle}
        </div>
        {level.note && (
          <div
            className="mt-1 text-[0.65rem] md:text-[0.72rem] opacity-70"
            style={{ color: level.palette.eyebrow }}
          >
            {level.note}
          </div>
        )}
      </div>

      <span
        aria-hidden
        className={cn(
          "absolute top-1/2 right-3 md:right-6 -translate-y-1/2 grid h-7 w-7 place-items-center rounded-full bg-white/50 transition-transform duration-300",
          open && "rotate-180",
        )}
        style={{ color: level.palette.text }}
      >
        <IconChevronDown className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}

function LevelPanel({
  level,
  open,
}: {
  level: PyramidLevel;
  open: boolean;
}) {
  return (
    <div
      id={`pyr-panel-${level.id}`}
      role="region"
      aria-labelledby={`pyr-level-${level.id}`}
      className={cn(
        "mx-auto w-full max-w-[780px] overflow-hidden transition-all duration-400",
        open ? "max-h-[1600px] my-3" : "max-h-0 my-0",
      )}
      style={{
        background: level.palette.bg,
        border: open ? `1px solid ${level.palette.border}` : "1px solid transparent",
        borderRadius: "1rem",
      }}
    >
      <div className="p-5 md:p-6">
        <h3
          id={`pyr-level-${level.id}`}
          className="font-display text-lg md:text-xl font-medium"
          style={{ color: level.palette.text }}
        >
          {level.title}
        </h3>

        <div
          className={cn(
            "mt-4 grid gap-5",
            level.blocks.length > 2 && "md:grid-cols-2",
          )}
        >
          {level.blocks.map((block) => (
            <div key={block.title}>
              <div
                className="text-[0.68rem] font-medium uppercase tracking-[0.15em] opacity-80"
                style={{ color: level.palette.eyebrow }}
              >
                {block.title}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {block.tags.map((t) => {
                  const isFirm = t.accent === "firm";
                  const bg = isFirm
                    ? level.palette.tagFirmBg ?? level.palette.tagBg
                    : level.palette.tagBg;
                  const color = isFirm
                    ? level.palette.tagFirmText ?? level.palette.tagText
                    : level.palette.tagText;
                  return (
                    <span
                      key={t.label}
                      className={cn(
                        "inline-flex items-center rounded-full px-3 py-1 text-[0.78rem] leading-snug",
                        isFirm ? "font-medium" : "font-normal",
                      )}
                      style={{ background: bg, color }}
                    >
                      {t.label}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const legend: { dot: string; label: string }[] = [
  { dot: "#D85A30", label: "Vizibil proprietarilor" },
  { dot: "#BA7517", label: "Vizibil comitetului" },
  { dot: "#0F6E56", label: "Financiar" },
  { dot: "#185FA5", label: "Operațional" },
  { dot: "#534AB7", label: "Tehnic și ALA" },
  { dot: "#AFA9EC", label: "Firmă autorizată" },
  { dot: "#CECBF6", label: "Administrator" },
];

export function Pyramid() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="w-full">
      <div className="flex flex-col items-center gap-0.5">
        {pyramidLevels.map((level, idx) => {
          const open = openIdx === idx;
          return (
            <div key={level.id} className="w-full">
              <LevelShape
                level={level}
                idx={idx}
                open={open}
                onToggle={() =>
                  setOpenIdx((cur) => (cur === idx ? null : idx))
                }
              />
              <LevelPanel level={level} open={open} />
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        {legend.map((l) => (
          <div
            key={l.label}
            className="flex items-center gap-2 text-xs text-navy-500"
          >
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{ background: l.dot }}
            />
            {l.label}
          </div>
        ))}
      </div>
    </div>
  );
}
