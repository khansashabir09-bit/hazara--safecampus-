import React, { useState } from "react";
import {
  AlertTriangle,
  Clock,
  Footprints,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { ASSEMBLY_POINTS, CAMPUS_BUILDINGS } from "../data/campusData";

export const SafeRoutesView: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>("block-a");
  const [mode, setMode] = useState<"earthquake" | "flood">("earthquake");

  const building =
    CAMPUS_BUILDINGS.find((b) => b.id === selectedId) || CAMPUS_BUILDINGS[0];
  const targetAssemblyId =
    mode === "earthquake" ? building.assemblyId : building.floodAssemblyId;
  const assembly =
    ASSEMBLY_POINTS.find((a) => a.id === targetAssemblyId) || ASSEMBLY_POINTS[0];
  const routePath =
    mode === "earthquake" ? building.pathToAssembly : building.pathToFloodSafe;
  const walkMin =
    mode === "earthquake" ? building.walkTimeMin : building.floodWalkMin;
  const distM =
    mode === "earthquake" ? building.distanceMeters : building.floodDistanceMeters;
  const steps =
    mode === "earthquake" ? building.earthquakeSteps : building.floodSteps;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Safe Exit Routes — Garden Campus
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tap any building to highlight the fastest evacuation path to an open assembly zone.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-xl shrink-0">
          <button
            type="button"
            onClick={() => setMode("earthquake")}
            className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              mode === "earthquake"
                ? "bg-red-600 text-white shadow-sm"
                : "text-slate-700 hover:text-slate-900"
            }`}
          >
            Earthquake Exit
          </button>
          <button
            type="button"
            onClick={() => setMode("flood")}
            className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              mode === "flood"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-700 hover:text-slate-900"
            }`}
          >
            Flood High-Ground
          </button>
        </div>
      </div>

      {/* Building Quick Selector Bar */}
      <div className="flex flex-wrap gap-2">
        {CAMPUS_BUILDINGS.map((b) => {
          const active = b.id === selectedId;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
              }`}
            >
              {b.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Interactive Map + Route Guidance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Crisp Architectural SVG Map */}
        <div className="lg:col-span-8 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
            <span className="font-semibold text-white">
              Hazara University Schematic Map (Not to exact scale)
            </span>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-1 rounded bg-emerald-400 inline-block" /> Safe Zone
              </span>
              <span className="flex items-center gap-1.5">
                <span
                  className={`w-3 h-1 rounded inline-block ${
                    mode === "earthquake" ? "bg-red-500" : "bg-amber-400"
                  }`}
                />
                Exit Route
              </span>
            </div>
          </div>

          <div className="p-3 sm:p-4 flex-1 flex items-center justify-center bg-[#0f172a]">
            <svg
              viewBox="0 0 820 480"
              className="w-full h-auto max-h-[460px] select-none"
              role="img"
              aria-label="Interactive evacuation map of Hazara University Mansehra"
            >
              {/* Campus Ground Grid */}
              <rect x="16" y="16" width="788" height="448" rx="18" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />

              {/* Walkways / Campus Roads */}
              <path
                d="M 40 235 L 760 235 M 265 75 L 265 445 M 410 68 L 410 385 M 690 120 L 690 420 M 140 95 L 635 95"
                stroke="#334155"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 40 235 L 760 235 M 265 75 L 265 445 M 410 68 L 410 385 M 690 120 L 690 420 M 140 95 L 635 95"
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="6 8"
                fill="none"
              />

              {/* Main Gate Marker */}
              <rect x="36" y="212" width="38" height="46" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
              <text x="55" y="232" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">
                MAIN
              </text>
              <text x="55" y="244" textAnchor="middle" fill="#94a3b8" fontSize="8">
                GATE
              </text>

              {/* Safe Open Assembly Zones */}
              {ASSEMBLY_POINTS.map((zone) => {
                const isTarget = zone.id === targetAssemblyId;
                return (
                  <g key={zone.id}>
                    <rect
                      x={zone.x - 58}
                      y={zone.y - 30}
                      width="116"
                      height="60"
                      rx="14"
                      fill={isTarget ? "#065f46" : "#064e3b"}
                      fillOpacity={isTarget ? "0.95" : "0.55"}
                      stroke={isTarget ? "#34d399" : "#10b981"}
                      strokeWidth={isTarget ? "3" : "1.5"}
                    />
                    <text
                      x={zone.x}
                      y={zone.y - 4}
                      textAnchor="middle"
                      fill="#ecfdf5"
                      fontSize="10"
                      fontWeight="700"
                    >
                      {zone.id === "cricket-ground"
                        ? "CRICKET GROUND"
                        : zone.id === "main-lawn"
                          ? "MAIN LAWN"
                          : "HELIPAD RIDGE"}
                    </text>
                    <text
                      x={zone.x}
                      y={zone.y + 12}
                      textAnchor="middle"
                      fill="#a7f3d0"
                      fontSize="9"
                      fontWeight="500"
                    >
                      {zone.id === "helipad-zone" ? "High Ground" : "Assembly Zone"}
                    </text>
                  </g>
                );
              })}

              {/* Highlighted Active Evacuation Route */}
              <path
                d={routePath}
                fill="none"
                stroke={mode === "earthquake" ? "#ef4444" : "#f59e0b"}
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.28"
              />
              <path
                d={routePath}
                fill="none"
                stroke={mode === "earthquake" ? "#f87171" : "#fbbf24"}
                strokeWidth="3.5"
                strokeDasharray="10 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Campus Buildings */}
              {CAMPUS_BUILDINGS.map((b) => {
                const isSelected = b.id === selectedId;
                return (
                  <g
                    key={b.id}
                    onClick={() => setSelectedId(b.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(b.id);
                      }
                    }}
                    aria-label={`Select ${b.name}`}
                  >
                    <rect
                      x={b.x}
                      y={b.y}
                      width={b.w}
                      height={b.h}
                      rx="10"
                      fill={isSelected ? "#dc2626" : "#f8fafc"}
                      stroke={isSelected ? "#fca5a5" : "#94a3b8"}
                      strokeWidth={isSelected ? "3" : "1.5"}
                    />
                    <text
                      x={b.x + b.w / 2}
                      y={b.y + b.h / 2 - 4}
                      textAnchor="middle"
                      fill={isSelected ? "#ffffff" : "#0f172a"}
                      fontSize="11.5"
                      fontWeight="700"
                    >
                      {b.shortLabel}
                    </text>
                    <text
                      x={b.x + b.w / 2}
                      y={b.y + b.h / 2 + 12}
                      textAnchor="middle"
                      fill={isSelected ? "#fee2e2" : "#475569"}
                      fontSize="9.5"
                      fontWeight="500"
                    >
                      {b.zone}
                    </text>
                  </g>
                );
              })}

              {/* Compass */}
              <g transform="translate(768, 52)">
                <circle r="18" fill="#0f172a" stroke="#475569" strokeWidth="1.2" />
                <text y="-3" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700">
                  N
                </text>
                <polygon points="0,-15 -3,-9 3,-9" fill="#ef4444" />
                <text y="11" textAnchor="middle" fill="#64748b" fontSize="8">
                  S
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Route Details Panel */}
        <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <div className="text-xs font-semibold text-red-600">
                {mode === "earthquake" ? "Earthquake Evacuation Route" : "Flood High-Ground Route"}
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 mt-1">
                {building.name}
              </h2>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold text-slate-900">{assembly.name}</div>
                  <div className="text-xs text-slate-600 mt-0.5">{assembly.elevationNote}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200 text-xs">
                <div className="flex items-center gap-1.5 text-slate-700 font-mono tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>~{walkMin} min walk</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700 font-mono tabular-nums">
                  <Footprints className="w-3.5 h-3.5 text-slate-500" />
                  <span>{distM} meters</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold text-slate-900">Step-by-Step Exit Plan</h3>
              <ol className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {steps.map((step, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-mono font-bold text-red-600 tabular-nums shrink-0 text-xs mt-0.5">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              <strong>Hazard Note:</strong> {building.hazardNote}
            </span>
          </div>
        </div>
      </div>

      {/* Assembly Points Directory Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ASSEMBLY_POINTS.map((zone) => (
          <div
            key={zone.id}
            className="rounded-xl bg-white border border-slate-200 p-4 space-y-1.5"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <MapPin className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{zone.name}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{zone.description}</p>
            <div className="text-xs text-slate-500 font-mono tabular-nums pt-1">
              Capacity: {zone.capacity}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
