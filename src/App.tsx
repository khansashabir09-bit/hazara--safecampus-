import React, { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Bot,
  HeartPulse,
  Home,
  Map,
  Menu,
  PhoneCall,
  Search,
  Shield,
  Siren,
  X,
} from "lucide-react";
import {
  DEFAULT_STUDENT_PROFILE,
  INITIAL_EARTHQUAKES,
  INITIAL_LOST_FOUND,
  INITIAL_WEATHER_CITIES,
} from "./data/campusData";
import {
  CityWeather,
  EarthquakeEvent,
  LostFoundItem,
  NavSection,
  SosLogEntry,
  StudentProfile,
} from "./types";
import { DashboardView } from "./components/DashboardView";
import { AlertsView } from "./components/AlertsView";
import { SafeRoutesView } from "./components/SafeRoutesView";
import { AssistantView } from "./components/AssistantView";
import { ContactsView } from "./components/ContactsView";
import { LostFoundView } from "./components/LostFoundView";
import { FirstAidView } from "./components/FirstAidView";
import { SosModal } from "./components/SosModal";

const STORAGE_KEYS = {
  profile: "hu_safecampus_profile_v1",
  lostFound: "hu_safecampus_lostfound_v1",
  sosLog: "hu_safecampus_soslog_v1",
  safeCheckIn: "hu_safecampus_safe_checkin_v1",
  rainAlerts: "hu_safecampus_rain_alerts_v1",
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const NAV_ITEMS: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "alerts", label: "Alerts", icon: Activity },
  { id: "routes", label: "Safe Routes", icon: Map },
  { id: "assistant", label: "AI Assistant", icon: Bot },
  { id: "contacts", label: "Contacts", icon: PhoneCall },
  { id: "lost-found", label: "Lost & Found", icon: Search },
  { id: "first-aid", label: "First Aid", icon: HeartPulse },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>("dashboard");
  const [sosOpen, setSosOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [drillBannerOpen, setDrillBannerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [profile, setProfile] = useState<StudentProfile>(() =>
    readStorage(STORAGE_KEYS.profile, DEFAULT_STUDENT_PROFILE)
  );
  const [lostFoundItems, setLostFoundItems] = useState<LostFoundItem[]>(() =>
    readStorage(STORAGE_KEYS.lostFound, INITIAL_LOST_FOUND)
  );
  const [sosHistory, setSosHistory] = useState<SosLogEntry[]>(() =>
    readStorage(STORAGE_KEYS.sosLog, [])
  );
  const [checkInState, setCheckInState] = useState<{ safe: boolean; time: string | null }>(() =>
    readStorage(STORAGE_KEYS.safeCheckIn, { safe: false, time: null })
  );
  const [rainAlertsEnabled, setRainAlertsEnabled] = useState<boolean>(() =>
    readStorage(STORAGE_KEYS.rainAlerts, true)
  );

  const [earthquakes] = useState<EarthquakeEvent[]>(INITIAL_EARTHQUAKES);
  const [weatherCities, setWeatherCities] = useState<CityWeather[]>(INITIAL_WEATHER_CITIES);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.lostFound, JSON.stringify(lostFoundItems));
    } catch {
      // ignore
    }
  }, [lostFoundItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.sosLog, JSON.stringify(sosHistory));
    } catch {
      // ignore
    }
  }, [sosHistory]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.safeCheckIn, JSON.stringify(checkInState));
    } catch {
      // ignore
    }
  }, [checkInState]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.rainAlerts, JSON.stringify(rainAlertsEnabled));
    } catch {
      // ignore
    }
  }, [rainAlertsEnabled]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3000);
  };

  const navigate = (section: NavSection) => {
    setActiveSection(section);
    setMobileMoreOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCheckInSafe = () => {
    const time = new Date().toLocaleTimeString("en-PK", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setCheckInState({ safe: true, time });
    showToast(`Safety check-in sent to ${profile.familyName} (demo).`);
  };

  const handleRefreshWeather = () => {
    const time = new Date().toLocaleTimeString("en-PK", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setWeatherCities((prev) =>
      prev.map((city) => ({
        ...city,
        updatedAt: `Refreshed at ${time} (demo feed)`,
      }))
    );
    showToast("Regional weather advisories refreshed.");
  };

  const handleRecordSos = (entry: SosLogEntry) => {
    setSosHistory((prev) => [entry, ...prev].slice(0, 15));
  };

  const handleMarkSosResolved = (id: string) => {
    setSosHistory((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, status: "Resolved — Safe" } : entry
      )
    );
    handleCheckInSafe();
  };

  const handleAddLostFound = (item: LostFoundItem) => {
    setLostFoundItems((prev) => [item, ...prev]);
  };

  const handleToggleResolveItem = (id: string) => {
    setLostFoundItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "resolved" ? "open" : "resolved" }
          : item
      )
    );
    showToast("Notice status updated.");
  };

  const handleDeleteLostFound = (id: string) => {
    setLostFoundItems((prev) => prev.filter((item) => item.id !== id));
    showToast("Report removed.");
  };

  const handleToggleRainAlerts = () => {
    setRainAlertsEnabled((prev) => {
      const next = !prev;
      showToast(
        next ? "Rain & flood watch alerts enabled." : "Rain & flood watch alerts muted."
      );
      return next;
    });
  };

  const currentNav = NAV_ITEMS.find((n) => n.id === activeSection) || NAV_ITEMS[0];
  const mansehraWeather =
    weatherCities.find((c) => c.id === "mansehra") || weatherCities[0];
  const balakotWeather =
    weatherCities.find((c) => c.id === "balakot") || weatherCities[2];
  const openLostCount = lostFoundItems.filter((i) => i.status === "open").length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:fixed lg:inset-y-0 bg-slate-900 text-white border-r border-slate-800 z-30">
        <div className="h-16 px-5 flex items-center gap-2.5 border-b border-slate-800">
          <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center shrink-0">
            <Shield className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="font-display font-extrabold text-base tracking-tight whitespace-nowrap truncate">
            Hazara SafeCampus
          </span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`w-full min-h-[42px] px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? "bg-red-600 text-white font-semibold"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-3">
          <div className="text-xs space-y-0.5">
            <div className="font-semibold text-white truncate">{profile.name}</div>
            <div className="text-slate-400 truncate font-mono text-[11px]">{profile.rollNo}</div>
          </div>
          <a
            href="tel:1122"
            onClick={() => showToast("Dialing Rescue 1122…")}
            className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center justify-center gap-2 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-red-400 shrink-0" />
            <span>Rescue 1122</span>
          </a>
        </div>
      </aside>

      {/* Main Layout Shell */}
      <div className="flex-1 lg:pl-60 flex flex-col min-w-0">
        {/* Top Bar (1-row contract, 56px mobile / 64px desktop) */}
        <header className="sticky top-0 z-20 h-14 lg:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="lg:hidden w-7 h-7 rounded-lg bg-red-600 flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-base text-slate-900 truncate whitespace-nowrap">
              <span className="lg:hidden">Hazara SafeCampus</span>
              <span className="hidden lg:inline">{currentNav.label}</span>
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSosOpen(true)}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 active:scale-95 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              <Siren className="w-4 h-4 shrink-0" />
              <span>SOS</span>
            </button>
          </div>
        </header>

        {/* Simulated Earthquake Drill Banner */}
        {drillBannerOpen && (
          <div className="bg-red-700 text-white px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm font-semibold">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <span>
                DRILL ALERT: Earthquake simulation active. Drop, Cover, Hold On — then exit to Main Lawn or Cricket Ground.
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setDrillBannerOpen(false);
                  navigate("routes");
                }}
                className="min-h-[34px] px-3 py-1 rounded-lg bg-white text-red-700 text-xs font-bold cursor-pointer"
              >
                Safe Routes
              </button>
              <button
                type="button"
                onClick={() => setDrillBannerOpen(false)}
                aria-label="Dismiss drill alert"
                className="min-h-[34px] px-2 py-1 rounded-lg hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Active View Content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-mobile-nav">
          {activeSection === "dashboard" && (
            <DashboardView
              profile={profile}
              latestEarthquake={earthquakes[0]}
              mansehraWeather={mansehraWeather}
              balakotWeather={balakotWeather}
              isSafeCheckedIn={checkInState.safe}
              lastCheckInTime={checkInState.time}
              onCheckInSafe={handleCheckInSafe}
              onTriggerSos={() => setSosOpen(true)}
              onNavigate={navigate}
              sosHistoryCount={sosHistory.length}
              latestSos={sosHistory[0] || null}
              openLostCount={openLostCount}
            />
          )}

          {activeSection === "alerts" && (
            <AlertsView
              earthquakes={earthquakes}
              weatherCities={weatherCities}
              onRefreshWeather={handleRefreshWeather}
              onSimulateDrill={() => {
                setDrillBannerOpen(true);
                showToast("Earthquake drill alert activated.");
              }}
              rainAlertsEnabled={rainAlertsEnabled}
              onToggleRainAlerts={handleToggleRainAlerts}
              onOpenRoutes={() => navigate("routes")}
            />
          )}

          {activeSection === "routes" && <SafeRoutesView />}

          {activeSection === "assistant" && <AssistantView />}

          {activeSection === "contacts" && (
            <ContactsView
              profile={profile}
              onSaveProfile={setProfile}
              onToast={showToast}
            />
          )}

          {activeSection === "lost-found" && (
            <LostFoundView
              items={lostFoundItems}
              profile={profile}
              onAddItem={handleAddLostFound}
              onToggleResolve={handleToggleResolveItem}
              onDeleteItem={handleDeleteLostFound}
              onToast={showToast}
            />
          )}

          {activeSection === "first-aid" && <FirstAidView />}

          <footer className="mt-10 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>Hazara University Mansehra · Student Safety Portal (Demo Data)</span>
            <span>Emergency: 1122 (Rescue) · 15 (Police) · 1700 (PDMA KP)</span>
          </footer>
        </main>
      </div>

      {/* Mobile Bottom Tab Bar (56px high, well under 15% viewport cap with 56px header) */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-5 items-center"
        aria-label="Mobile navigation"
      >
        {(
          [
            { id: "dashboard", label: "Home", icon: Home },
            { id: "alerts", label: "Alerts", icon: Activity },
            { id: "routes", label: "Routes", icon: Map },
            { id: "assistant", label: "AI Chat", icon: Bot },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigate(tab.id)}
              className={`h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold cursor-pointer ${
                active ? "text-red-600" : "text-slate-500"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMobileMoreOpen(true)}
          className={`h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold cursor-pointer ${
            ["contacts", "lost-found", "first-aid"].includes(activeSection)
              ? "text-red-600"
              : "text-slate-500"
          }`}
        >
          <Menu className="w-5 h-5" />
          <span>More</span>
        </button>
      </nav>

      {/* Mobile "More" Bottom Sheet */}
      {mobileMoreOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-slate-950/55 backdrop-blur-xs flex items-end"
          onClick={() => setMobileMoreOpen(false)}
        >
          <div
            className="w-full rounded-t-3xl bg-white p-5 pb-8 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-slate-300 mx-auto mb-2" />
            <div className="flex items-center justify-between px-1 pb-1">
              <h2 className="text-sm font-bold text-slate-900">More Safety Tools</h2>
              <button
                type="button"
                onClick={() => setMobileMoreOpen(false)}
                className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-4 h-4 text-slate-600" />
              </button>
            </div>
            {(
              [
                {
                  id: "contacts" as const,
                  label: "Emergency Contacts",
                  sub: "1122, Police 15, Security & Wardens",
                  icon: PhoneCall,
                },
                {
                  id: "lost-found" as const,
                  label: "Missing Person & Lost & Found",
                  sub: "Post ID cards, phones, bags, notices",
                  icon: Search,
                },
                {
                  id: "first-aid" as const,
                  label: "First Aid Guide",
                  sub: "Step-by-step Urdu & English checklists",
                  icon: HeartPulse,
                },
              ]
            ).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className="w-full min-h-[56px] px-4 py-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center gap-3 text-left cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{item.label}</div>
                    <div className="text-xs text-slate-500">{item.sub}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* SOS Dispatch Modal */}
      <SosModal
        isOpen={sosOpen}
        onClose={() => setSosOpen(false)}
        profile={profile}
        onSaveProfile={setProfile}
        onRecordSos={handleRecordSos}
        onMarkResolved={handleMarkSosResolved}
        history={sosHistory}
      />

      {/* Lightweight Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-xl border border-slate-700 whitespace-nowrap max-w-[92vw] truncate"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
