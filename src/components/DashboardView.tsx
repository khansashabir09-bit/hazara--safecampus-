import React from "react";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  CheckCircle2,
  CloudRain,
  HeartPulse,
  Map,
  PhoneCall,
  Search,
  ShieldCheck,
  Siren,
} from "lucide-react";
import {
  CityWeather,
  EarthquakeEvent,
  NavSection,
  SosLogEntry,
  StudentProfile,
} from "../types";
import { MEDIA_ASSETS } from "../data/campusData";

interface DashboardViewProps {
  profile: StudentProfile;
  latestEarthquake: EarthquakeEvent;
  mansehraWeather: CityWeather;
  balakotWeather: CityWeather;
  isSafeCheckedIn: boolean;
  lastCheckInTime: string | null;
  onCheckInSafe: () => void;
  onTriggerSos: () => void;
  onNavigate: (section: NavSection) => void;
  sosHistoryCount: number;
  latestSos: SosLogEntry | null;
  openLostCount: number;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  latestEarthquake,
  mansehraWeather,
  balakotWeather,
  isSafeCheckedIn,
  lastCheckInTime,
  onCheckInSafe,
  onTriggerSos,
  onNavigate,
  sosHistoryCount,
  latestSos,
  openLostCount,
}) => {
  return (
    <div className="space-y-6">
      {/* Primary Hero Row: Safe Status + Campus Scene + Dominant SOS Action */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Campus Status Hero Card */}
        <div className="lg:col-span-8 relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between min-h-[270px]">
          <img
            src={MEDIA_ASSETS.campusHero}
            alt="Hazara University Mansehra Garden Campus"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/35" />

          <div className="relative z-10 p-6 sm:p-7 flex flex-col h-full justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-200 tracking-wide">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Hazara University Mansehra</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>Garden Campus, Dhodial</span>
              </div>
              <span className="text-xs font-mono text-slate-300 tabular-nums">
                {lastCheckInTime ? `Checked in ${lastCheckInTime}` : "Demo Status Feed"}
              </span>
            </div>

            <div className="space-y-3 max-w-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600/25 border border-emerald-500/40 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                    You Are Safe
                  </h1>
                  <p className="text-sm text-emerald-300 font-medium">
                    آپ محفوظ ہیں — Campus operating normally
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed max-w-lg">
                No active campus evacuation order. Minor tremor recorded {latestEarthquake.distanceFromCampus} away and rain watch active across Mansehra valley.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onCheckInSafe}
                className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isSafeCheckedIn
                    ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                    : "bg-white hover:bg-slate-100 text-slate-900"
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {isSafeCheckedIn ? "Marked Safe — Family Notified" : "I'm Safe — Notify Family"}
              </button>
              <button
                type="button"
                onClick={() => onNavigate("routes")}
                className="min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-slate-800/85 hover:bg-slate-700 border border-slate-600/70 transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>View Safe Routes</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Big Emergency SOS Button Panel */}
        <div className="lg:col-span-4 rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col items-center justify-between text-center gap-5">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white tracking-tight">
              Emergency SOS Dispatch
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Sends your live location and name to HU Security, 1122, and {profile.familyName.split(" (")[0]}.
            </p>
          </div>

          <button
            type="button"
            onClick={onTriggerSos}
            aria-label="Trigger Emergency SOS Alert"
            className="group relative w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-red-600 hover:bg-red-500 active:scale-95 text-white shadow-xl shadow-red-900/45 border-4 border-red-400/50 transition-all duration-150 flex flex-col items-center justify-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-300"
          >
            <Siren className="w-9 h-9 group-hover:scale-105 transition-transform" />
            <span className="text-2xl font-extrabold tracking-tight leading-none">SOS</span>
            <span className="text-[11px] font-medium text-red-100">Tap for Help</span>
          </button>

          <div className="w-full pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span className="truncate max-w-[60%]">ID: {profile.rollNo}</span>
            <span className="font-mono tabular-nums text-slate-300">
              {sosHistoryCount > 0 && latestSos ? latestSos.status : "Ready"}
            </span>
          </div>
        </div>
      </div>

      {/* Live Status Strip (4-Column Balanced Row) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate("alerts")}
          className="text-left rounded-xl bg-white border border-slate-200 hover:border-slate-300 p-5 transition-colors flex flex-col justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
        >
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-medium text-slate-700">Last Earthquake</span>
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
              M {latestEarthquake.magnitude.toFixed(1)}
            </div>
            <p className="text-xs text-slate-600 mt-1 line-clamp-1">
              {latestEarthquake.distanceFromCampus} from campus · {latestEarthquake.intensity}
            </p>
          </div>
          <div className="text-xs text-slate-500 font-mono tabular-nums">
            {latestEarthquake.occurredAt}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("alerts")}
          className="text-left rounded-xl bg-white border border-slate-200 hover:border-slate-300 p-5 transition-colors flex flex-col justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
        >
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-medium text-slate-700">Mansehra Weather</span>
            <CloudRain className="w-4 h-4 text-slate-700 shrink-0" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
              {mansehraWeather.tempC}°C
            </div>
            <p className="text-xs text-slate-600 mt-1">
              {mansehraWeather.condition} · Rain Watch
            </p>
          </div>
          <div className="text-xs text-slate-500 font-mono tabular-nums">
            {mansehraWeather.rain24hMm} mm in 24h · Siran {mansehraWeather.riverLevel}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("alerts")}
          className="text-left rounded-xl bg-white border border-slate-200 hover:border-slate-300 p-5 transition-colors flex flex-col justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
        >
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-medium text-slate-700">Balakot Flood Alert</span>
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          </div>
          <div>
            <div className="text-2xl font-bold text-amber-700">
              {balakotWeather.floodStatus}
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Kunhar River {balakotWeather.riverLevel}
            </p>
          </div>
          <div className="text-xs text-slate-500 font-mono tabular-nums">
            {balakotWeather.rain24hMm} mm rain · {balakotWeather.windKmh} km/h wind
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("contacts")}
          className="text-left rounded-xl bg-white border border-slate-200 hover:border-slate-300 p-5 transition-colors flex flex-col justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
        >
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-medium text-slate-700">Direct Helplines</span>
            <PhoneCall className="w-4 h-4 text-red-600 shrink-0" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
              1122 / 15
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Rescue Ambulance &amp; Police
            </p>
          </div>
          <div className="text-xs text-slate-500 font-mono tabular-nums">
            HU Security · +92-997-414136
          </div>
        </button>
      </div>

      {/* Quick Action Directory */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">
            Campus Safety Tools
          </h2>
          <span className="text-xs text-slate-500">One-tap access · Hazara University</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => onNavigate("assistant")}
            className="text-left rounded-xl bg-white border border-slate-200 hover:border-red-300 p-5 transition-colors flex flex-col gap-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-900 text-white flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors">
                AI Safety Assistant
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Ask &ldquo;Earthquake aaye to kya karun?&rdquo; and receive clear answers in Urdu and English.
              </p>
            </div>
            <span className="text-xs font-semibold text-red-600 flex items-center gap-1 mt-auto pt-1">
              Open Assistant <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("routes")}
            className="text-left rounded-xl bg-white border border-slate-200 hover:border-red-300 p-5 transition-colors flex flex-col gap-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            <div className="w-10 h-10 rounded-lg bg-emerald-700 text-white flex items-center justify-center">
              <Map className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors">
                Safe Exit Routes
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Interactive map of Garden Campus showing earthquake exits and flood high-ground zones.
              </p>
            </div>
            <span className="text-xs font-semibold text-red-600 flex items-center gap-1 mt-auto pt-1">
              Open Campus Map <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("first-aid")}
            className="text-left rounded-xl bg-white border border-slate-200 hover:border-red-300 p-5 transition-colors flex flex-col gap-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            <div className="w-10 h-10 rounded-lg bg-red-600 text-white flex items-center justify-center">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors">
                First Aid Guide
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Step-by-step checklists in Urdu and English for bleeding, fainting, injury, and burns.
              </p>
            </div>
            <span className="text-xs font-semibold text-red-600 flex items-center gap-1 mt-auto pt-1">
              View Instructions <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("lost-found")}
            className="text-left rounded-xl bg-white border border-slate-200 hover:border-red-300 p-5 transition-colors flex flex-col gap-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-900 border border-slate-200 flex items-center justify-center">
              <Search className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors">
                Missing Person &amp; Lost &amp; Found
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Report lost student ID cards, phones, bags, or family check-in requests. {openLostCount} active notices.
              </p>
            </div>
            <span className="text-xs font-semibold text-red-600 flex items-center gap-1 mt-auto pt-1">
              Browse Board <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("contacts")}
            className="text-left rounded-xl bg-white border border-slate-200 hover:border-red-300 p-5 transition-colors flex flex-col gap-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-900 border border-slate-200 flex items-center justify-center">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors">
                Emergency Contacts
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                One-tap calling for Rescue 1122, Police 15, HU Security, Hostel Wardens, and Hospital.
              </p>
            </div>
            <span className="text-xs font-semibold text-red-600 flex items-center gap-1 mt-auto pt-1">
              View Directory <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("alerts")}
            className="text-left rounded-xl bg-white border border-slate-200 hover:border-red-300 p-5 transition-colors flex flex-col gap-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-900 border border-slate-200 flex items-center justify-center">
              <CloudRain className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors">
                Earthquake &amp; Flood Alerts
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Regional tremors and live weather watch for Mansehra, Abbottabad, and Balakot.
              </p>
            </div>
            <span className="text-xs font-semibold text-red-600 flex items-center gap-1 mt-auto pt-1">
              Inspect Alerts <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
