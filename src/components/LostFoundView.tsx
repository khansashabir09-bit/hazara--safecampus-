import React, { useState } from "react";
import {
  CheckCircle2,
  MapPin,
  PhoneCall,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { LostFoundItem, StudentProfile } from "../types";

interface LostFoundViewProps {
  items: LostFoundItem[];
  profile: StudentProfile;
  onAddItem: (item: LostFoundItem) => void;
  onToggleResolve: (id: string) => void;
  onDeleteItem: (id: string) => void;
  onToast: (message: string) => void;
}

export const LostFoundView: React.FC<LostFoundViewProps> = ({
  items,
  profile,
  onAddItem,
  onToggleResolve,
  onDeleteItem,
  onToast,
}) => {
  const [filter, setFilter] = useState<"all" | "lost" | "found" | "missing">("all");
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [type, setType] = useState<"lost" | "found" | "missing">("lost");
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [contactName, setContactName] = useState(profile.name);
  const [contactPhone, setContactPhone] = useState(profile.familyPhone);

  const filtered = items.filter((item) => {
    const matchType = filter === "all" || item.type === filter;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q);
    return matchType && matchQ;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim()) return;

    const newItem: LostFoundItem = {
      id: `lf-${Date.now()}`,
      type,
      title: title.trim(),
      description:
        description.trim() || "Please contact immediately if you have any information.",
      location: location.trim(),
      contactName: contactName.trim() || profile.name,
      contactPhone: contactPhone.trim() || profile.familyPhone,
      postedAt: "Just now",
      status: "open",
      isUserCreated: true,
    };

    onAddItem(newItem);
    setTitle("");
    setLocation("");
    setDescription("");
    setShowForm(false);
    onToast("Report posted to campus board.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Missing Person &amp; Lost &amp; Found
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Post lost student ID cards, mobile phones, backpacks, or urgent missing person notices.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4 shrink-0" />
          Post Report
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-xl">
          {(
            [
              { id: "all", label: "All Notices" },
              { id: "lost", label: "Lost" },
              { id: "found", label: "Found" },
              { id: "missing", label: "Missing Person" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                filter === t.id
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ID card, bag, phone..."
            className="w-full min-h-[42px] pl-9 pr-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>
      </div>

      {/* Items List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-slate-900">No notices found for this filter.</p>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer"
          >
            Post First Report
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const typeLabel =
              item.type === "missing"
                ? "Missing Person"
                : item.type === "lost"
                  ? "Lost Item"
                  : "Found Item";
            const typeColor =
              item.type === "missing"
                ? "text-red-700"
                : item.type === "lost"
                  ? "text-amber-700"
                  : "text-emerald-700";

            return (
              <div
                key={item.id}
                className={`rounded-2xl bg-white border p-5 flex flex-col justify-between gap-4 transition-opacity ${
                  item.status === "resolved"
                    ? "border-slate-200 opacity-70"
                    : item.type === "missing"
                      ? "border-red-300"
                      : "border-slate-200"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className={`font-bold ${typeColor}`}>{typeLabel}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-slate-500 font-mono tabular-nums">{item.postedAt}</span>
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        item.status === "resolved" ? "text-emerald-700" : "text-slate-600"
                      }`}
                    >
                      {item.status === "resolved" ? "Resolved" : "Open"}
                    </span>
                  </div>

                  <h2 className="text-base font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>

                  <div className="flex items-center gap-1.5 text-xs text-slate-700 pt-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`tel:${item.contactPhone.replace(/[^0-9+]/g, "")}`}
                    onClick={() =>
                      onToast(`Contacting ${item.contactName} (${item.contactPhone})`)
                    }
                    className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                    {item.contactName} · {item.contactPhone}
                  </a>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onToggleResolve(item.id)}
                      className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {item.status === "resolved" ? "Reopen" : "Mark Returned"}
                    </button>

                    {item.isUserCreated && (
                      <button
                        type="button"
                        onClick={() => onDeleteItem(item.id)}
                        aria-label="Delete report"
                        className="min-h-[38px] min-w-[38px] rounded-lg bg-red-50 hover:bg-red-100 text-red-700 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Post Report Modal */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Post Lost, Found or Missing Person Report"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <h2 className="text-base font-bold">Post Campus Safety Report</h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close report form"
                className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Report Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "lost", label: "Lost Item" },
                      { id: "found", label: "Found Item" },
                      { id: "missing", label: "Missing Person" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setType(opt.id)}
                      className={`min-h-[40px] px-2 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        type === opt.id
                          ? "bg-red-600 text-white border-red-600"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Title (ID card, mobile, bag, or student name)
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Lost Student ID Card — Block A"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Campus Location / Last Seen
                </label>
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Central Library, Cafeteria, Girls Hostel"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Details
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Color, distinguishing marks, time lost or found..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contact Name
                  </label>
                  <input
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contact Phone
                  </label>
                  <input
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-red-600"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold cursor-pointer"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
