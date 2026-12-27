import React, { useState } from "react";
import {
  AlertTriangle,
  CheckSquare,
  PhoneCall,
  Square,
  XCircle,
} from "lucide-react";
import { FIRST_AID_GUIDES, MEDIA_ASSETS } from "../data/campusData";

export const FirstAidView: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>("bleeding");
  const [lang, setLang] = useState<"en" | "ur" | "both">("both");
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const guide =
    FIRST_AID_GUIDES.find((g) => g.id === selectedId) || FIRST_AID_GUIDES[0];

  const toggleStep = (guideId: string, stepIdx: number) => {
    const key = `${guideId}-${stepIdx}`;
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const completedCount = guide.steps.filter(
    (_, idx) => checkedSteps[`${guide.id}-${idx}`]
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            First Aid Guide
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Step-by-step emergency actions for bleeding, fainting, injury, choking, and burns.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-xl shrink-0">
          {(
            [
              { id: "both", label: "Both" },
              { id: "en", label: "English" },
              { id: "ur", label: "اردو" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setLang(opt.id)}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                lang === opt.id
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {FIRST_AID_GUIDES.map((g) => {
          const active = g.id === selectedId;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedId(g.id)}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? "bg-red-600 text-white border-red-600"
                  : "bg-white text-slate-800 border-slate-200 hover:border-red-300"
              }`}
            >
              {g.title}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Main Step-by-Step Checklist */}
        <div className="lg:col-span-8 rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="space-y-1">
              <h2 className="text-xl font-extrabold text-slate-900">{guide.title}</h2>
              {lang !== "en" && (
                <p dir="rtl" className="text-base font-urdu text-red-700 text-right">
                  {guide.titleUr}
                </p>
              )}
              <p className="text-sm text-slate-600">{guide.summary}</p>
            </div>
            <span className="text-xs font-mono font-bold tabular-nums text-slate-600 shrink-0">
              {completedCount} / {guide.steps.length} done
            </span>
          </div>

          <div className="space-y-3">
            {guide.steps.map((step, idx) => {
              const key = `${guide.id}-${idx}`;
              const isDone = Boolean(checkedSteps[key]);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleStep(guide.id, idx)}
                  className={`w-full text-left rounded-xl border p-4 transition-colors flex items-start gap-3.5 cursor-pointer ${
                    isDone
                      ? "bg-emerald-50/70 border-emerald-200"
                      : "bg-slate-50/70 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="mt-0.5 shrink-0 text-slate-500">
                    {isDone ? (
                      <CheckSquare className="w-5 h-5 text-emerald-700" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-red-600 tabular-nums">
                        Step {idx + 1}
                      </span>
                      <span
                        className={`text-sm font-bold ${
                          isDone ? "line-through text-slate-500" : "text-slate-900"
                        }`}
                      >
                        {step.title}
                      </span>
                    </div>
                    {lang !== "ur" && (
                      <p className="text-sm text-slate-700 leading-relaxed">{step.en}</p>
                    )}
                    {lang !== "en" && (
                      <p dir="rtl" className="text-sm text-slate-800 font-urdu text-right">
                        {step.ur}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Side Column: Visual First Aid Card + Urgent Red Flags */}
        <div className="lg:col-span-4 space-y-5 flex flex-col">
          <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
            <img
              src={MEDIA_ASSETS.firstAidKit}
              alt="Clean red and white emergency first aid medical kit"
              referrerPolicy="no-referrer"
              className="w-full h-44 object-cover"
            />
            <div className="p-5 space-y-3 text-white">
              <div className="text-xs font-semibold text-red-400">
                HU Campus Medical Center
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Located beside Admin Block walkway. For serious trauma or unconsciousness, call Rescue 1122 immediately.
              </p>
              <a
                href="tel:1122"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                Call Rescue 1122
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-red-50 border border-red-200 p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-red-900">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
              <span>Call 1122 Immediately If</span>
            </div>
            <ul className="space-y-2 text-xs text-red-900 leading-relaxed list-disc pl-4">
              {guide.urgentIf.map((flag, i) => (
                <li key={i}>{flag}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <XCircle className="w-4 h-4 text-slate-700 shrink-0" />
              <span>Important: Do Not</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed list-disc pl-4">
              {guide.doNot.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
