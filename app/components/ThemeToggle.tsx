"use client";

import { useEffect, useState } from "react";

import { applyChoice, pullChoiceFromAccount, readChoice, saveChoice, type ThemeChoice } from "@/lib/theme";

const OPTIONS: { value: ThemeChoice; label: string }[] = [
  { value: "light", label: "فاتح" },
  { value: "dark", label: "غامق" },
  { value: "system", label: "حسب الجهاز" },
];

export default function ThemeToggle() {
  const [choice, setChoice] = useState<ThemeChoice>("system");

  useEffect(() => {
    const saved = readChoice();
    setChoice(saved);
    if (saved === "system") {
      void pullChoiceFromAccount().then((remote) => {
        if (remote && remote !== "system") {
          setChoice(remote);
          applyChoice(remote);
        }
      });
    }
  }, []);

  async function pick(value: ThemeChoice) {
    setChoice(value);
    await saveChoice(value);
  }

  return (
    <div className="theme-switch" role="group" aria-label="شكل المنصة">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => void pick(option.value)}
          className={`theme-option${choice === option.value ? " is-on" : ""}`}
          aria-pressed={choice === option.value}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
