import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Copy,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Siren,
  X,
} from "lucide-react";
import { SosLogEntry, StudentProfile } from "../types";

interface SosModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: StudentProfile;
  onSaveProfile: (profile: StudentProfile) => void;
  onRecordSos: (entry: SosLogEntry) => void;
  onMarkResolved: (id: string) => void;
  history: SosLogEntry[];
}

export const SosModal: React.FC<SosModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  onRecordSos,
  onMarkResolved,
  history,
}) => {
  const [phase, setPhase] = useState<"countdown" | "sent">("countdown");
  const [secondsLeft, setSecondsLeft] = useState<number>(3);
  const [coords, setCoords] = useState<string>("34.4266° N, 73.2491° E");
  const [locationLabel, setLocationLabel] = useState<string>(profile.hostelOrBlock);
  const [editingProfile, setEditingProfile] = useState<boolean>(false);
  const [draftProfile, setDraftProfile] = useState<StudentProfile>(profile);
  const [currentSosId, setCurrentSosId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setPhase("countdown");
    setSecondsLeft(3);
    setLocationLabel(profile.hostelOrBlock);
    setDraftProfile(profile);
    setEditingProfile(false);
    setCopied(false);

    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoords(
            `${pos.coords.latitude.toFixed(4)}° N, ${pos.coords.longitude.toFixed(4)}° E`
          );
        },
        () => {
          setCoords("34.4266° N, 73.2491° E (Campus default)");
        },
        { timeout: 3000 }
      );
    }
  }, [isOpen, profile]);

  const sendSosNow = () => {
    if (phase === "sent") return;
    const id = `SOS-${Date.now().toString().slice(-5)}`;
    const now = new Date().toLocaleTimeString("en-PK", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const entry: SosLogEntry = {
      id,
      timestamp: `Today, ${now}`,
      locationLabel: locationLabel || "Hazara University Garden Campus",
      coordinates: coords,
      studentName: profile.name,
      recipients: [
        "HU Security Control Room (+92-997-414136)",
        "Rescue 1122 Dispatch (Demo)",
        `${profile.familyName} (${profile.familyPhone})`,
      ],
      status: "Dispatched",
    };
    setCurrentSosId(id);
    setPhase("sent");
    onRecordSos(entry);
  };

  useEffect(() => {
    if (!isOpen || phase !== "countdown" || editingProfile) return;
    if (secondsLeft <= 0) {
      sendSosNow();
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, phase, secondsLeft, editingProfile]);

  if (!isOpen) return null;

  const smsText = `EMERGENCY SOS — ${profile.name} (${profile.rollNo}, ${profile.department}) needs urgent help at ${locationLabel}, Hazara University Mansehra. GPS: ${coords}.`;

  const handleCopyLocation = async () => {
    try {
      await navigator.clipboard.writeText(smsText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(draftProfile);
    setLocationLabel(draftProfile.hostelOrBlock);
    setEditingProfile(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Emergency SOS Dispatch"
    >
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-700 text-white shadow-2xl overflow-hidden my-auto">
        {/* Top Header */}
        <div
          className={`px-6 py-4 flex items-center justify-between gap-3 ${
            phase === "sent" ? "bg-red-700" : "bg-red-600"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Siren className="w-5 h-5 text-white shrink-0" />
            <h2 className="text-base font-extrabold tracking-tight text-white">
              {phase === "countdown" ? "SOS Alert Activating" : "SOS Alert Sent (Demo)"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close SOS modal"
            className="w-9 h-9 rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {phase === "countdown" ? (
            <>
              {editingProfile ? (
                <form onSubmit={handleSaveDraft} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Student Name</label>
                      <input
                        value={draftProfile.name}
                        onChange={(e) => setDraftProfile({ ...draftProfile, name: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Roll Number</label>
                      <input
                        value={draftProfile.rollNo}
                        onChange={(e) => setDraftProfile({ ...draftProfile, rollNo: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Campus Location / Hostel</label>
                    <input
                      value={draftProfile.hostelOrBlock}
                      onChange={(e) =>
                        setDraftProfile({ ...draftProfile, hostelOrBlock: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Family Contact Name</label>
                      <input
                        value={draftProfile.familyName}
                        onChange={(e) =>
                          setDraftProfile({ ...draftProfile, familyName: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Family Phone</label>
                      <input
                        value={draftProfile.familyPhone}
                        onChange={(e) =>
                          setDraftProfile({ ...draftProfile, familyPhone: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white font-mono focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingProfile(false)}
                      className="min-h-[40px] px-4 py-2 rounded-lg bg-slate-800 text-xs font-semibold text-slate-200 cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="min-h-[40px] px-4 py-2 rounded-lg bg-white text-slate-900 text-xs font-bold cursor-pointer"
                    >
                      Save Details
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="text-center space-y-2 py-2">
                    <div className="w-24 h-24 mx-auto rounded-full bg-red-600/20 border-2 border-red-500 flex items-center justify-center">
                      <span className="text-4xl font-extrabold font-mono tabular-nums text-white">
                        {secondsLeft}
                      </span>
                    </div>
                    <p className="text-sm text-slate-200 pt-2">
                      Sending emergency alert automatically in {secondsLeft}s…
                    </p>
                    <p className="text-xs text-slate-400">
                      This demo logs the alert locally without sending real SMS messages.
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-4 space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">Student</span>
                      <span className="font-semibold text-white">
                        {profile.name} · {profile.rollNo}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">Location</span>
                      <span className="font-semibold text-white truncate max-w-[65%]">
                        {locationLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">GPS</span>
                      <span className="font-mono text-slate-200 tabular-nums">{coords}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">Family Contact</span>
                      <span className="font-mono text-slate-200">{profile.familyPhone}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={sendSosNow}
                      className="min-h-[48px] px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold cursor-pointer transition-colors"
                    >
                      Send SOS Now
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-sm font-semibold cursor-pointer transition-colors"
                    >
                      Cancel
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditingProfile(true)}
                    className="w-full text-center text-xs text-slate-400 hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Pause &amp; Edit Name, Hostel or Family Contact
                  </button>
                </>
              )}
            </>
          ) : (
            <>
              <div className="flex items-start gap-3 rounded-xl bg-emerald-950/60 border border-emerald-700/60 p-4">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-sm">
                  <p className="font-bold text-white">
                    Alert Dispatched · Ref {currentSosId}
                  </p>
                  <p className="text-xs text-emerald-200 leading-relaxed">
                    Your name, location, and emergency coordinates were queued to HU Security, 1122 Dispatch, and {profile.familyName}.
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="text-slate-400 font-medium">Preview Message Sent</div>
                <div className="rounded-xl bg-slate-800 border border-slate-700 p-3.5 text-slate-200 leading-relaxed font-mono">
                  {smsText}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:1122"
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  Call Rescue 1122
                </a>
                <button
                  type="button"
                  onClick={handleCopyLocation}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Copy className="w-4 h-4 shrink-0" />
                  {copied ? "Copied!" : "Copy Alert SMS"}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate max-w-[210px]">{coords}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (currentSosId) onMarkResolved(currentSosId);
                    onClose();
                  }}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  I Am Safe Now
                </button>
              </div>

              {history.length > 0 && (
                <div className="pt-2 space-y-2">
                  <div className="text-xs text-slate-400 font-medium">Recent SOS Log</div>
                  <div className="max-h-28 overflow-y-auto divide-y divide-slate-800 rounded-xl border border-slate-800">
                    {history.slice(0, 3).map((item) => (
                      <div key={item.id} className="px-3 py-2 flex items-center justify-between text-xs gap-2">
                        <span className="text-slate-200 truncate">
                          {item.id} · {item.locationLabel}
                        </span>
                        <span
                          className={`font-mono shrink-0 ${
                            item.status === "Dispatched" ? "text-red-400" : "text-emerald-400"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
