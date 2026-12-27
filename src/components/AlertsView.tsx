import React, { useState } from "react";
import {
  Activity,
  AlertTriangle,
  Bell,
  BellOff,
  CloudRain,
  Droplets,
  RefreshCw,
  ShieldAlert,
  Thermometer,
  Wind,
} from "lucide-react";
import { CityWeather, EarthquakeEvent } from "../types";
import { MEDIA_ASSETS } from "../data/campusData";

interface AlertsViewProps {
  earthquakes: EarthquakeEvent[];
  weatherCities: CityWeather[];
  onRefreshWeather: () => void;
  onSimulateDrill: () => void;
  rainAlertsEnabled: boolean;
  onToggleRainAlerts: () => void;
  onOpenRoutes: () => void;
}

export const AlertsView: React.FC<AlertsViewProps> = ({
  earthquakes,
  weatherCities,
  onRefreshWeather,
  onSimulateDrill,
  rainAlertsEnabled,
  onToggleRainAlerts,
  onOpenRoutes,
}) => {
  const [tab, setTab] = useState<"all" | "earthquake" | "flood">("all");
  const [selectedCityId, setSelectedCityId] = useState<CityWeather["id"]>("mansehra");
  const [minMag, setMinMag] = useState<number>(0);
  const [tipLang, setTipLang] = useState<"en" | "ur">("en");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const latestEq = earthquakes[0];
  const selectedCity =
    weatherCities.find((c) => c.id === selectedCityId) || weatherCities[0];
  const filteredEq = earthquakes.filter((e) => e.magnitude >= minMag);
  const maxRain = Math.max(...selectedCity.forecast.map((f) => f.mm), 1);

  const handleRefresh = () => {
    setIsRefreshing(true);
    onRefreshWeather();
    window.setTimeout(() => setIsRefreshing(false), 450);
  };

  return (
    <div className="space-y-6">
      {/* Header Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Earthquake &amp; Flood Alerts
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Regional seismic tremors and rain advisories for Mansehra, Abbottabad, and Balakot (Demo Feed).
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-xl shrink-0">
          {(
            [
              { id: "all", label: "All Hazards" },
              { id: "earthquake", label: "Earthquake" },
              { id: "flood", label: "Flood & Rain" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* EARTHQUAKE SECTION */}
      {(tab === "all" || tab === "earthquake") && (
        <section className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Highlighted Last Tremor */}
            <div className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 text-white p-6 flex flex-col justify-between gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <Activity className="w-4 h-4 text-red-400 shrink-0" />
                  <span>Latest Recorded Tremor · Mansehra Region</span>
                </div>
                <span className="text-xs font-mono text-slate-400 tabular-nums">
                  {latestEq.occurredAt}
                </span>
              </div>

              <div className="flex flex-wrap items-end gap-6">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Magnitude</div>
                  <div className="text-5xl font-extrabold font-mono tabular-nums text-white tracking-tight">
                    {latestEq.magnitude.toFixed(1)}
                  </div>
                </div>
                <div className="flex-1 min-w-[200px] space-y-1.5 pb-1">
                  <h2 className="text-lg font-bold text-white leading-snug">
                    {latestEq.location}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 font-mono tabular-nums">
                    <span>Intensity: {latestEq.intensity}</span>
                    <span aria-hidden="true">·</span>
                    <span>Depth: {latestEq.depthKm} km</span>
                    <span aria-hidden="true">·</span>
                    <span>Distance: {latestEq.distanceFromCampus}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed pt-3 border-t border-slate-800">
                {latestEq.advisory}
              </p>

              {/* Minimal SVG Epicenter Waveform */}
              <div className="pt-2">
                <svg
                  viewBox="0 0 600 68"
                  className="w-full h-14 overflow-visible"
                  role="img"
                  aria-label="Seismic waveform illustration for latest tremor"
                >
                  <line x1="0" y1="34" x2="600" y2="34" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
                  <path
                    d="M0 34 L70 34 L82 28 L94 40 L108 32 L120 36 L145 34 L165 20 L178 52 L190 10 L204 60 L218 6 L232 58 L246 16 L260 50 L274 24 L290 42 L308 30 L328 38 L352 33 L380 35 L420 34 L465 31 L485 37 L515 34 L600 34"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="218" cy="6" r="4" fill="#ef4444" />
                </svg>
                <div className="flex flex-wrap items-center justify-between gap-3 mt-2">
                  <button
                    type="button"
                    onClick={onSimulateDrill}
                    className="min-h-[40px] px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Run Earthquake Drill Alert
                  </button>
                  <button
                    type="button"
                    onClick={onOpenRoutes}
                    className="min-h-[40px] px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Open Evacuation Routes
                  </button>
                </div>
              </div>
            </div>

            {/* Bilingual Safety Tips */}
            <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-bold text-slate-900">
                  Earthquake Safety Protocol
                </h2>
                <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setTipLang("en")}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                      tipLang === "en" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setTipLang("ur")}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                      tipLang === "ur" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
                    }`}
                  >
                    اردو
                  </button>
                </div>
              </div>

              {tipLang === "en" ? (
                <ol className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <li className="flex gap-3">
                    <span className="font-mono font-bold text-red-600 tabular-nums shrink-0">01</span>
                    <span><strong>Drop, Cover, Hold On:</strong> Get under a sturdy desk inside classrooms and protect your head and neck.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono font-bold text-red-600 tabular-nums shrink-0">02</span>
                    <span><strong>Stay Away from Glass:</strong> Avoid corridor windows, lab chemical racks, and tall bookshelves in Central Library.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono font-bold text-red-600 tabular-nums shrink-0">03</span>
                    <span><strong>Evacuate After Shaking Stops:</strong> Walk calmly via stairwells to Cricket Ground or Main Central Lawn.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono font-bold text-red-600 tabular-nums shrink-0">04</span>
                    <span><strong>Expect Aftershocks:</strong> Keep shoes on, stay clear of brick walls and power lines, and check in with your warden.</span>
                  </li>
                </ol>
              ) : (
                <ol dir="rtl" className="space-y-2.5 text-sm text-slate-800 font-urdu text-right">
                  <li><strong>۱۔ جھکیں، چھپیں اور تھام لیں:</strong> کلاس روم میں مضبوط میز کے نیچے بیٹھ کر سر اور گردن کو بچائیں۔</li>
                  <li><strong>۲۔ شیشوں اور الماریوں سے دور رہیں:</strong> کھڑکیوں، لیب کے کیمیکلز اور لائبریری کے اونچے ریکس سے فاصلہ رکھیں۔</li>
                  <li><strong>۳۔ جھٹکے رکنے پر باہر نکلیں:</strong> سیڑھیوں سے سکون کے ساتھ کرکٹ گراؤنڈ یا مین لان میں جمع ہوں۔</li>
                  <li><strong>۴۔ آفٹر شاکس کا خیال رکھیں:</strong> بجلی کے کھمبوں اور دیواروں سے دور رہیں اور وارڈن یا گھر والوں کو اطلاع دیں۔</li>
                </ol>
              )}

              <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between gap-2">
                <span>Coordinates: {latestEq.coordinates}</span>
                <span className="font-semibold text-slate-700">PDMA KP · 1700</span>
              </div>
            </div>
          </div>

          {/* Regional Tremors Table */}
          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Recent Regional Tremors (Hazara &amp; Kohistan)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Demo seismic log centered on Mansehra &amp; surrounding fault lines
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {[
                  { label: "All", val: 0 },
                  { label: "M 3.5+", val: 3.5 },
                  { label: "M 4.0+", val: 4.0 },
                ].map((f) => (
                  <button
                    key={f.label}
                    type="button"
                    onClick={() => setMinMag(f.val)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                      minMag === f.val ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-5 font-semibold">Mag</th>
                    <th className="py-3 px-4 font-semibold">Location</th>
                    <th className="py-3 px-4 font-semibold">Distance</th>
                    <th className="py-3 px-4 font-semibold">Depth</th>
                    <th className="py-3 px-4 font-semibold">Intensity</th>
                    <th className="py-3 px-5 font-semibold text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredEq.map((eq) => (
                    <tr key={eq.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 px-5 font-mono font-bold tabular-nums text-slate-900">
                        {eq.magnitude.toFixed(1)}
                      </td>
                      <td className="py-3.5 px-4 text-slate-800 font-medium">{eq.location}</td>
                      <td className="py-3.5 px-4 font-mono tabular-nums text-slate-600">{eq.distanceFromCampus}</td>
                      <td className="py-3.5 px-4 font-mono tabular-nums text-slate-600">{eq.depthKm} km</td>
                      <td className="py-3.5 px-4 text-slate-700">
                        <span
                          className={
                            eq.magnitude >= 4.0
                              ? "text-amber-700 font-semibold"
                              : "text-slate-600"
                          }
                        >
                          {eq.intensity}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono tabular-nums text-xs text-slate-500 whitespace-nowrap">
                        {eq.occurredAt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* FLOOD & RAIN SECTION */}
      {(tab === "all" || tab === "flood") && (
        <section className="space-y-5 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                Flood &amp; Rain Alert — Regional Weather
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Live-style demo weather &amp; river levels for Mansehra, Abbottabad, and Balakot
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleRainAlerts}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                  rainAlertsEnabled
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                }`}
              >
                {rainAlertsEnabled ? (
                  <Bell className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <BellOff className="w-3.5 h-3.5 shrink-0" />
                )}
                {rainAlertsEnabled ? "Rain Alerts On" : "Enable Rain Alerts"}
              </button>

              <button
                type="button"
                onClick={handleRefresh}
                className="min-h-[40px] px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-800 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
                Refresh
              </button>
            </div>
          </div>

          {/* 3 City Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {weatherCities.map((city) => {
              const isSelected = city.id === selectedCityId;
              const statusColor =
                city.floodStatus === "High Alert"
                  ? "text-red-700"
                  : city.floodStatus === "Watch"
                    ? "text-amber-700"
                    : "text-emerald-700";

              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => setSelectedCityId(city.id)}
                  className={`text-left rounded-2xl p-5 border transition-colors cursor-pointer flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                    isSelected
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-900 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold tracking-tight">{city.name}</h3>
                      <p className={`text-xs mt-0.5 ${isSelected ? "text-slate-300" : "text-slate-500"}`}>
                        {city.condition}
                      </p>
                    </div>
                    <span className={`text-3xl font-extrabold font-mono tabular-nums ${isSelected ? "text-white" : "text-slate-900"}`}>
                      {city.tempC}°C
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-current/10 text-xs">
                    <div>
                      <div className={isSelected ? "text-slate-400" : "text-slate-500"}>Rain 24h</div>
                      <div className="font-mono font-bold tabular-nums mt-0.5">{city.rain24hMm} mm</div>
                    </div>
                    <div>
                      <div className={isSelected ? "text-slate-400" : "text-slate-500"}>Wind</div>
                      <div className="font-mono font-bold tabular-nums mt-0.5">{city.windKmh} km/h</div>
                    </div>
                    <div>
                      <div className={isSelected ? "text-slate-400" : "text-slate-500"}>Humidity</div>
                      <div className="font-mono font-bold tabular-nums mt-0.5">{city.humidityPct}%</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs pt-1">
                    <span className={isSelected ? "text-slate-300" : "text-slate-600"}>
                      {city.riverName}: {city.riverLevel}
                    </span>
                    <span
                      className={`font-bold flex items-center gap-1 ${
                        isSelected
                          ? city.floodStatus === "High Alert"
                            ? "text-red-400"
                            : city.floodStatus === "Watch"
                              ? "text-amber-400"
                              : "text-emerald-400"
                          : statusColor
                      }`}
                    >
                      {city.floodStatus !== "Normal" && <ShieldAlert className="w-3.5 h-3.5" />}
                      {city.floodStatus}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected City Detail + Visual Weather Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {selectedCity.name} — Next 10 Hours Rainfall Forecast
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{selectedCity.updatedAt}</p>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-600 font-mono tabular-nums">
                  <span className="flex items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5" /> Feels {selectedCity.feelsLikeC}°C
                  </span>
                  <span className="flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5" /> {selectedCity.humidityPct}%
                  </span>
                  <span className="flex items-center gap-1">
                    <Wind className="w-3.5 h-3.5" /> {selectedCity.windKmh} km/h
                  </span>
                </div>
              </div>

              {/* Clean Rainfall Bar Chart */}
              <div className="grid grid-cols-6 gap-3 items-end h-36 pt-4">
                {selectedCity.forecast.map((point) => {
                  const pct = Math.max(14, Math.round((point.mm / maxRain) * 100));
                  const barTone =
                    selectedCity.floodStatus === "High Alert"
                      ? "bg-red-600"
                      : selectedCity.floodStatus === "Watch"
                        ? "bg-amber-600"
                        : "bg-slate-800";
                  return (
                    <div key={point.hour} className="flex flex-col items-center gap-1.5 h-full justify-end">
                      <span className="text-[11px] font-mono tabular-nums text-slate-700 font-semibold">
                        {point.mm}
                      </span>
                      <div className="w-full max-w-[44px] h-24 bg-slate-100 rounded-lg flex items-end overflow-hidden">
                        <div
                          className={`w-full rounded-t-md transition-all duration-300 ${barTone}`}
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-mono text-slate-500">{point.hour}</span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-start gap-2.5 text-sm text-slate-700">
                <AlertTriangle
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    selectedCity.floodStatus === "High Alert"
                      ? "text-red-600"
                      : selectedCity.floodStatus === "Watch"
                        ? "text-amber-600"
                        : "text-emerald-600"
                  }`}
                />
                <span>{selectedCity.advisoryNote}</span>
              </div>
            </div>

            <div className="lg:col-span-5 relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 min-h-[240px] flex flex-col justify-end">
              <img
                src={MEDIA_ASSETS.mountainWeather}
                alt="Rain clouds over Mansehra and Balakot river valley"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
              <div className="relative z-10 p-6 space-y-2.5 text-white">
                <div className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                  <CloudRain className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Commuter &amp; Hostel Rain Guidance</span>
                </div>
                <h3 className="text-lg font-bold leading-snug">
                  Avoid river banks &amp; steep nullahs during heavy rain
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Students traveling between Balakot, Abbottabad, and Mansehra should confirm road clearance before dusk. On campus, Helipad Ridge is designated high ground.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
