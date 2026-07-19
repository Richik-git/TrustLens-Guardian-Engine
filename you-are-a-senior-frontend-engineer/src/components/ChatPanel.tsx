import { useEffect, useRef } from "react";
import { ChatMessage } from "../types/demo";

interface ChatPanelProps {
  conversation: ChatMessage[];
  message: string;
  loading: boolean;
  onMessageChange: (value: string) => void;
  onSend: () => void;
}

export function ChatPanel({
  conversation,
  message,
  loading,
  onMessageChange,
  onSend,
}: ChatPanelProps) {
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [conversation, loading]);

  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">

      <h2 className="mb-6 text-xl font-semibold">
        Conversation
      </h2>

      <div className="mb-6 h-[500px] overflow-y-auto rounded-xl border border-white/10 bg-[#0F1325] p-4">

        <div className="space-y-4">

          {conversation.length === 0 ? (
            <p className="text-slate-500">
              Start typing or choose a demo scenario...
            </p>
          ) : (
            conversation.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-700 text-white"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="flex justify-start">
              <div className="animate-pulse rounded-2xl bg-slate-700 px-4 py-3">
                🔍 Analyzing conversation...
              </div>
            </div>
          )}

          <div ref={chatEndRef} />

        </div>

      </div>

      <div className="flex gap-3">

        <input
          value={message}
          onChange={(e) => onMessageChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              onSend();
            }
          }}
          placeholder="Type a message..."
          className="flex-1 rounded-xl border border-white/10 bg-[#11162B] px-4 py-3 outline-none"
        />

        <button
          onClick={onSend}
          disabled={loading}
          className="rounded-xl bg-indigo-600 px-6 font-medium hover:bg-indigo-500 disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Send"}
        </button>

      </div>

    </section>
  );
}