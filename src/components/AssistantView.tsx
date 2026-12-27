import React, { useEffect, useRef, useState } from "react";
import {
  Bot,
  Send,
  Trash2,
  User,
} from "lucide-react";
import { ChatMessage } from "../types";
import { INITIAL_AI_SUGGESTIONS } from "../data/campusData";
import {
  AssistantLanguageMode,
  getSafetyAssistantReply,
} from "../utils/safetyAssistant";

type LanguageMode = AssistantLanguageMode;

function containsUrduScript(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome-1",
  role: "assistant",
  timestamp: "Ready",
  text:
    "Assalam-o-Alaikum! I am the Hazara University Mansehra Safety Assistant.\n\n" +
    "Ask me anything about earthquakes, floods, campus exit routes, hostel safety, or first aid — in English, Roman Urdu, or Urdu.\n\n" +
    "السلام علیکم! آپ زلزلے، سیلاب، کیمپس کے محفوظ راستوں یا ابتدائی طبی امداد کے بارے میں اردو یا انگریزی میں سوال پوچھ سکتے ہیں۔",
};

export const AssistantView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [languageMode, setLanguageMode] = useState<LanguageMode>("both");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const nowTime = new Date().toLocaleTimeString("en-PK", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
      timestamp: nowTime,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    window.setTimeout(() => {
      const replyText = getSafetyAssistantReply(trimmed, languageMode);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: replyText,
          timestamp: new Date().toLocaleTimeString("en-PK", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
      setIsLoading(false);
    }, 320);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleClear = () => {
    setMessages([WELCOME_MESSAGE]);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            AI Safety Assistant
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Bilingual emergency guidance in Urdu and English for Hazara University students.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-xl">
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
                onClick={() => setLanguageMode(opt.id)}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  languageMode === opt.id
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleClear}
            title="Clear conversation"
            aria-label="Clear conversation"
            className="min-h-[40px] min-w-[40px] rounded-xl bg-white border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Prompt Buttons */}
      <div className="flex flex-wrap gap-2">
        {INITIAL_AI_SUGGESTIONS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isLoading}
            onClick={() => void sendMessage(prompt)}
            className="min-h-[38px] px-3.5 py-2 rounded-lg bg-white hover:bg-red-50 border border-slate-200 hover:border-red-300 text-xs font-medium text-slate-800 transition-colors cursor-pointer disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Main Chat Container */}
      <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col h-[540px] sm:h-[580px]">
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-slate-50/60">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            const lines = msg.text.split("\n");
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 bg-slate-900 text-white">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-1.5 ${
                    isUser
                      ? "bg-red-600 text-white"
                      : msg.isError
                        ? "bg-red-50 border border-red-200 text-red-900"
                        : "bg-white border border-slate-200 text-slate-800"
                  }`}
                >
                  {lines.map((line, i) => {
                    if (!line.trim()) {
                      return <div key={i} className="h-1" />;
                    }
                    const isUrduLine = !isUser && containsUrduScript(line);
                    const formatted = line.replace(/\*\*/g, "");
                    return (
                      <p
                        key={i}
                        dir={isUrduLine ? "rtl" : "ltr"}
                        className={
                          isUrduLine
                            ? "font-urdu text-[15px] text-right leading-[2]"
                            : "whitespace-pre-wrap"
                        }
                      >
                        {formatted}
                      </p>
                    );
                  })}
                  <div
                    className={`text-[10px] font-mono pt-1 ${
                      isUser ? "text-red-100 text-right" : "text-slate-400"
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 px-4 py-3.5 flex items-center gap-2 text-xs text-slate-600">
                <span className="inline-block w-2 h-2 rounded-full bg-red-600 animate-bounce" />
                <span
                  className="inline-block w-2 h-2 rounded-full bg-red-600 animate-bounce"
                  style={{ animationDelay: "120ms" }}
                />
                <span
                  className="inline-block w-2 h-2 rounded-full bg-red-600 animate-bounce"
                  style={{ animationDelay: "240ms" }}
                />
                <span className="ml-1">Preparing safety guidance…</span>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="p-3 sm:p-4 bg-white border-t border-slate-200 flex items-center gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask in English or Urdu (e.g. Earthquake aaye to kya karun?)"
            className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="min-h-[46px] px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 disabled:bg-slate-300 text-white text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Ask</span>
          </button>
        </form>
      </div>
    </div>
  );
};
