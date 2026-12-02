"use client";

/*
 * TEMPORARY FEATURE: Remove this component and its `.type-tuner*` styles in globals.css
 * once optimal markdown font sizes have been selected.
 */

import { useEffect, useState } from "react";

type ElementKey = "h1" | "h2" | "h3" | "h4" | "text";

interface ElementConfig {
  key: ElementKey;
  label: string;
  cssVar: string;
  defaultRem: number;
  minRem: number;
  maxRem: number;
  stepRem: number;
}

const ELEMENT_CONFIGS: ElementConfig[] = [
  { key: "h1", label: "Header 1", cssVar: "--prose-h1-size", defaultRem: 2.25, minRem: 1.5, maxRem: 4.0, stepRem: 0.05 },
  { key: "h2", label: "Header 2", cssVar: "--prose-h2-size", defaultRem: 1.75, minRem: 1.25, maxRem: 3.0, stepRem: 0.05 },
  { key: "h3", label: "Header 3", cssVar: "--prose-h3-size", defaultRem: 1.375, minRem: 1.0, maxRem: 2.5, stepRem: 0.05 },
  { key: "h4", label: "Header 4", cssVar: "--prose-h4-size", defaultRem: 1.125, minRem: 0.875, maxRem: 2.0, stepRem: 0.025 },
  { key: "text", label: "Text", cssVar: "--prose-text-size", defaultRem: 1.0625, minRem: 0.875, maxRem: 1.5, stepRem: 0.025 },
];

type TunerState = Record<ElementKey, { enabled: boolean; value: number }>;

const STORAGE_KEY = "article-type-tuner-v1";

function getDefaultState(): TunerState {
  return {
    h1: { enabled: true, value: 2.25 },
    h2: { enabled: true, value: 1.75 },
    h3: { enabled: true, value: 1.375 },
    h4: { enabled: true, value: 1.125 },
    text: { enabled: true, value: 1.0625 },
  };
}

export default function ArticleTypeTuner() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [state, setState] = useState<TunerState>(getDefaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<TunerState>;
        setState((prev) => {
          const next = { ...prev };
          for (const cfg of ELEMENT_CONFIGS) {
            const entry = parsed[cfg.key];
            if (entry && typeof entry.enabled === "boolean" && typeof entry.value === "number") {
              next[cfg.key] = entry;
            }
          }
          return next;
        });
      }
    } catch {
      // Ignore malformed localStorage state.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    const root = document.documentElement;
    for (const cfg of ELEMENT_CONFIGS) {
      const entry = state[cfg.key];
      if (entry.enabled) {
        root.style.setProperty(cfg.cssVar, `${entry.value}rem`);
      } else {
        root.style.removeProperty(cfg.cssVar);
      }
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors.
    }
  }, [state, hydrated]);

  useEffect(() => {
    return () => {
      const root = document.documentElement;
      for (const cfg of ELEMENT_CONFIGS) {
        root.style.removeProperty(cfg.cssVar);
      }
    };
  }, []);

  const handleToggle = (key: ElementKey) => {
    setState((prev) => ({
      ...prev,
      [key]: { ...prev[key], enabled: !prev[key].enabled },
    }));
  };

  const handleSliderChange = (key: ElementKey, value: number) => {
    setState((prev) => ({
      ...prev,
      [key]: { enabled: true, value },
    }));
  };

  const handleReset = () => {
    setState(getDefaultState());
  };

  const handleCopyCss = async () => {
    const lines = ELEMENT_CONFIGS.map((cfg) => {
      const entry = state[cfg.key];
      const val = entry.enabled ? entry.value : cfg.defaultRem;
      return `${cfg.cssVar}: ${val}rem; /* ${Math.round(val * 16)}px */`;
    });
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable.
    }
  };

  return (
    <div className="type-tuner" role="region" aria-label="Temporary typography size tuner">
      {open && (
        <div className="type-tuner__panel" id="type-tuner-panel">
          <div className="type-tuner__head">
            <div>
              <p className="type-tuner__title">Type Size Tuner</p>
              <p className="type-tuner__subtitle">Temporary calibration menu</p>
            </div>
            <div className="type-tuner__actions">
              <button type="button" className="type-tuner__btn" onClick={handleCopyCss}>
                {copied ? "Copied" : "Copy CSS"}
              </button>
              <button type="button" className="type-tuner__btn" onClick={handleReset}>
                Reset
              </button>
              <button
                type="button"
                className="type-tuner__close"
                aria-label="Close typography tuner"
                onClick={() => setOpen(false)}
              >
                ×
              </button>
            </div>
          </div>

          <div className="type-tuner__rows">
            {ELEMENT_CONFIGS.map((cfg) => {
              const entry = state[cfg.key];
              const px = Math.round(entry.value * 16);
              return (
                <div
                  key={cfg.key}
                  className={`type-tuner__row${entry.enabled ? "" : " is-disabled"}`}
                >
                  <div className="type-tuner__row-top">
                    <label className="type-tuner__toggle-label">
                      <input
                        type="checkbox"
                        checked={entry.enabled}
                        onChange={() => handleToggle(cfg.key)}
                        className="type-tuner__checkbox"
                      />
                      <span>{cfg.label}</span>
                    </label>
                    <span className="type-tuner__readout num">
                      {entry.value.toFixed(3).replace(/0+$/, "").replace(/\.$/, "")}rem · {px}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={cfg.minRem}
                    max={cfg.maxRem}
                    step={cfg.stepRem}
                    value={entry.value}
                    aria-label={`${cfg.label} font size`}
                    onChange={(e) => handleSliderChange(cfg.key, parseFloat(e.target.value))}
                    className="type-tuner__slider"
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        className="pill type-tuner__trigger"
        aria-expanded={open}
        aria-controls="type-tuner-panel"
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true">Aa</span>
        <span>Type sizes</span>
      </button>
    </div>
  );
}
