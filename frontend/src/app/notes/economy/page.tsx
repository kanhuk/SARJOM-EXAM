"use client";

import React, { useState } from "react";
import NotesModuleShell from "../../../components/NotesModuleShell";
import { ECONOMY_CHAINS } from "../../../data/notesCatalog";
import { recordMistake, toggleBookmark } from "../../../lib/notesLoop";

const EXTRA_CHAINS = [
  {
    id: "import-duty",
    title: "Import duty",
    group: "Rupee and the world",
    definition: "An import duty is a tax on goods coming from abroad (customs duty / tariff).",
    pyqTags: ["UPSC 2016", "UPSC 2019", "Customs"],
    scenarios: [
      {
        label: "Government raises an import duty",
        steps: [
          { direction: "up", title: "Price of the imported good rises", detail: "The tax is added to the landed price." },
          { direction: "down", title: "Imports of that good falls", detail: "Some buyers shift to domestic makers or skip buying." },
          { direction: "up", title: "Sales of Indian makers rises", detail: "Less foreign competition in domestic market." },
          { direction: "up", title: "What buyers pay rises", detail: "Domestic producers can also raise prices." },
          { direction: "up", title: "Cost for factories using it as input rises", detail: "Steel duty makes machinery/auto costs heavier." },
        ],
        realLife: "Retaliatory tariffs or sharp import drops can reduce total customs revenue.",
        examTrap: "Cutting import duty does not automatically fix a fiscal deficit; revenue impact depends on elasticity.",
      },
      {
        label: "Government cuts an import duty",
        steps: [
          { direction: "down", title: "Price of the imported good falls", detail: "Lower tariff cushion at the border." },
          { direction: "up", title: "Imports of that good rises", detail: "Cheaper foreign supply enters." },
          { direction: "down", title: "Pricing power of domestic makers falls", detail: "Margin pressure on local units." },
        ],
        realLife: "Used selectively to cool food/edible-oil inflation or speed up capital goods.",
        examTrap: "Lower duty helps consumers short-term, but can hurt MSMEs if safeguard duties are absent.",
      },
    ],
  },
];

export default function EconomyNotesPage() {
  const allChains = [
    ...EXTRA_CHAINS,
    ...ECONOMY_CHAINS.map((c, i) => ({
      ...c,
      group: i === 0 ? "RBI and money" : "Fiscal & prices",
    })),
  ];

  const [mode, setMode] = useState<"Learn" | "Problems" | "Deficits" | "Words" | "Test">("Learn");
  const [chainId, setChainId] = useState(allChains[0].id);
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [guessEachStep, setGuessEachStep] = useState(false);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [saved, setSaved] = useState(false);

  const chainIdx = Math.max(0, allChains.findIndex((c) => c.id === chainId));
  const chain = allChains[chainIdx];
  const scenario = chain.scenarios[scenarioIdx] || chain.scenarios[0];

  const handleBookmark = () => {
    const isNowSaved = toggleBookmark({
      id: "eco-" + chain.id + "-" + scenarioIdx,
      moduleSlug: "economy",
      title: chain.title + " ? " + scenario.label,
      detail: scenario.examTrap,
      examTag: chain.pyqTags[0] || "Economy",
    });
    setSaved(isNowSaved);
  };

  return (
    <NotesModuleShell
      moduleId="economy"
      title="Economy: what leads to what"
      subtitle="Pick a change and follow it step by step, with the reason for each step."
      pyqTags={chain.pyqTags}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex flex-wrap gap-1.5 text-xs font-bold">
            {(["Learn", "Problems", "Deficits", "Words", "Test"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setMode(tab)}
                className={
                  "rounded-lg px-3 py-1.5 " +
                  (mode === tab ? "bg-emerald-600 text-white" : "text-text-secondary hover:bg-background")
                }
              >
                {tab}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleBookmark}
            className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-bold hover:border-emerald-500"
          >
            {saved ? "Bookmarked ?" : "Bookmark chain"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <aside className="lg:col-span-3 space-y-2 rounded-xl border border-border bg-background p-3 h-fit">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-text-secondary px-2">
              {allChains.length} chains
            </div>
            {allChains.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setChainId(c.id);
                  setScenarioIdx(0);
                  setRevealed({});
                  setSaved(false);
                }}
                className={
                  "w-full text-left rounded-lg px-2.5 py-2 text-xs font-bold transition " +
                  (c.id === chain.id
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40"
                    : "text-text-secondary hover:bg-surface")
                }
              >
                <div>{c.title}</div>
                <div className="text-[10px] font-normal opacity-75">{c.group}</div>
              </button>
            ))}
          </aside>

          <div className="lg:col-span-9 space-y-4 rounded-2xl border border-border bg-background p-5">
            <div className="space-y-1">
              <div className="text-[11px] text-text-secondary">
                {chainIdx + 1} of {allChains.length} ? {chain.group}
              </div>
              <h2 className="text-xl font-black">{chain.title}</h2>
              <p className="text-xs text-text-secondary">{chain.definition}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {chain.scenarios.map((sc, idx) => (
                <button
                  key={sc.label}
                  type="button"
                  onClick={() => {
                    setScenarioIdx(idx);
                    setRevealed({});
                  }}
                  className={
                    "rounded-xl border px-3 py-2.5 text-xs font-extrabold transition " +
                    (idx === scenarioIdx
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-border bg-surface text-text-primary hover:border-emerald-500")
                  }
                >
                  {sc.label}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={guessEachStep}
                onChange={(e) => {
                  setGuessEachStep(e.target.checked);
                  setRevealed({});
                }}
              />
              Let me guess each step
            </label>

            <div className="space-y-2.5">
              {scenario.steps.map((st, idx) => {
                const hidden = guessEachStep && !revealed[idx];
                const arrow = st.direction === "up" ? "?" : st.direction === "down" ? "?" : "?";
                return (
                  <div
                    key={st.title}
                    className="rounded-xl border border-border bg-surface p-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="text-xs font-extrabold">
                        <span className="mr-2 text-emerald-600">{arrow}</span>
                        {hidden ? "Step " + (idx + 1) + " (Hidden)" : st.title}
                      </div>
                      {!hidden && <p className="text-xs text-text-secondary">{st.detail}</p>}
                    </div>
                    {guessEachStep && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = !revealed[idx];
                          setRevealed((p) => ({ ...p, [idx]: next }));
                          if (next) {
                            recordMistake({
                              id: "eco-step-" + chain.id + "-" + idx,
                              moduleSlug: "economy",
                              title: chain.title + ": " + st.title,
                              detail: st.detail,
                              examTag: mode,
                            });
                          }
                        }}
                        className="rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-bold"
                      >
                        {hidden ? "Reveal" : "Hide"}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-surface p-3.5 text-xs space-y-1">
                <div className="font-extrabold">But in real life</div>
                <p className="text-text-secondary">{scenario.realLife}</p>
              </div>
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs space-y-1">
                <div className="font-extrabold text-amber-800 dark:text-amber-300">Exam trap</div>
                <p className="text-text-secondary">{scenario.examTrap}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border text-xs font-bold">
              <button
                type="button"
                disabled={chainIdx === 0}
                onClick={() => {
                  const prev = allChains[chainIdx - 1];
                  setChainId(prev.id);
                  setScenarioIdx(0);
                }}
                className="rounded-lg border border-border bg-surface px-3 py-1.5 disabled:opacity-40"
              >
                ? Previous
              </button>
              <button
                type="button"
                disabled={chainIdx === allChains.length - 1}
                onClick={() => {
                  const next = allChains[chainIdx + 1];
                  setChainId(next.id);
                  setScenarioIdx(0);
                }}
                className="rounded-lg bg-emerald-600 px-3 py-1.5 text-white disabled:opacity-40"
              >
                Next: {allChains[Math.min(allChains.length - 1, chainIdx + 1)].title} ?
              </button>
            </div>
          </div>
        </div>
      </div>
    </NotesModuleShell>
  );
}
