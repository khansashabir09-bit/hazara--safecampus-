import React, { useState } from "react";
import {
  Check,
  Copy,
  Pencil,
  PhoneCall,
  Search,
  UserCheck,
} from "lucide-react";
import { EMERGENCY_CONTACTS } from "../data/campusData";
import { EmergencyContact, StudentProfile } from "../types";

interface ContactsViewProps {
  profile: StudentProfile;
  onSaveProfile: (profile: StudentProfile) => void;
  onToast: (message: string) => void;
}

export const ContactsView: React.FC<ContactsViewProps> = ({
  profile,
  onSaveProfile,
  onToast,
}) => {
  const [category, setCategory] = useState<"all" | EmergencyContact["category"]>("all");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingFamily, setEditingFamily] = useState(false);
  const [familyName, setFamilyName] = useState(profile.familyName);
  const [familyPhone, setFamilyPhone] = useState(profile.familyPhone);

  const filtered = EMERGENCY_CONTACTS.filter((c) => {
    const matchCat = category === "all" || c.category === category;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q) ||
      c.number.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const handleCopy = async (id: string, num: string, name: string) => {
    try {
      await navigator.clipboard.writeText(num);
      setCopiedId(id);
      onToast(`Copied ${name}: ${num}`);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      onToast(`Number: ${num}`);
    }
  };

  const handleSaveFamily = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({ ...profile, familyName, familyPhone });
    setEditingFamily(false);
    onToast("Family emergency contact saved.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Emergency Contacts
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tap any helpline to call or copy numbers for Ambulance 1122, Police 15, HU Security, and Hostels.
          </p>
        </div>
      </div>

      {/* Priority Family Emergency Contact */}
      <div className="rounded-2xl bg-slate-900 text-white border border-slate-800 p-5 sm:p-6">
        {editingFamily ? (
          <form onSubmit={handleSaveFamily} className="space-y-4">
            <div className="text-sm font-bold text-white">Edit Family Emergency Contact</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                value={familyName}
                onChange={(e) => setFamilyName(e.target.value)}
                placeholder="Contact name & relation"
                className="min-h-[44px] px-3.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
              <input
                value={familyPhone}
                onChange={(e) => setFamilyPhone(e.target.value)}
                placeholder="+92-300-XXXXXXX"
                className="min-h-[44px] px-3.5 rounded-xl bg-slate-800 border border-slate-700 text-sm font-mono text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>
            <div className="flex items-center gap-2 justify-end">
              <button
                type="button"
                onClick={() => setEditingFamily(false)}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-slate-800 text-xs font-semibold text-slate-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[40px] px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-xs font-bold text-white cursor-pointer"
              >
                Save Contact
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Saved Family SOS Contact</div>
                <div className="text-base font-bold text-white">{profile.familyName}</div>
                <div className="text-sm font-mono text-slate-300 tabular-nums">
                  {profile.familyPhone}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={`tel:${profile.familyPhone.replace(/\s+/g, "")}`}
                onClick={() => onToast(`Dialing ${profile.familyName}…`)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-2 whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                Call Family
              </a>
              <button
                type="button"
                onClick={() => {
                  setFamilyName(profile.familyName);
                  setFamilyPhone(profile.familyPhone);
                  setEditingFamily(true);
                }}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Pencil className="w-3.5 h-3.5 shrink-0" />
                Edit
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-xl">
          {(
            [
              { id: "all", label: "All" },
              { id: "emergency", label: "Emergency" },
              { id: "campus", label: "Campus" },
              { id: "hostel", label: "Hostel" },
              { id: "medical", label: "Medical" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                category === tab.id
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search contacts or numbers"
            className="w-full min-h-[42px] pl-9 pr-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>
      </div>

      {/* Contacts Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-900">No contacts match your search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((contact) => {
            const isPriority = contact.category === "emergency";
            return (
              <div
                key={contact.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="text-xs text-slate-500">
                      <span className={isPriority ? "text-red-600 font-semibold" : ""}>
                        {contact.category.charAt(0).toUpperCase() + contact.category.slice(1)}
                      </span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{contact.availability}</span>
                    </div>
                    <h2 className="text-base font-bold text-slate-900 leading-snug">
                      {contact.name}
                    </h2>
                    <p className="text-xs text-slate-600">{contact.role}</p>
                  </div>
                  <span className="text-lg font-extrabold font-mono tabular-nums text-slate-900 shrink-0">
                    {contact.number}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{contact.note}</p>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                  <a
                    href={`tel:${contact.number.replace(/[^0-9+]/g, "")}`}
                    onClick={() => onToast(`Opening dialer for ${contact.name} (${contact.number})`)}
                    className={`flex-1 min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                      isPriority
                        ? "bg-red-600 hover:bg-red-500 text-white"
                        : "bg-slate-900 hover:bg-slate-800 text-white"
                    }`}
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    Call {contact.number}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(contact.id, contact.number, contact.name)}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    {copiedId === contact.id ? (
                      <Check className="w-4 h-4 text-emerald-700" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    {copiedId === contact.id ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
