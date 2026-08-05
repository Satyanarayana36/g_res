import React, { useCallback, useEffect, useRef, useState } from "react";
import "./chat-widget.css";

/**
 * Biryani Buddy — Rasa chat widget for GKVSS Restaurant.
 * Start Rasa with:  rasa run --enable-api --cors "*"
 */
const RASA_URL =
  (import.meta.env.VITE_RASA_URL as string | undefined) ??
  "http://localhost:5005/webhooks/rest/webhook";

const USER_ID = "web-user-" + Math.random().toString(36).slice(2, 8);

type RasaButton = { title: string; payload: string };

type Message = {
  from: "user" | "bot";
  text?: string;
  buttons?: RasaButton[] | null;
  image?: string;
  time: string;
};

/** Quick replies mirroring the live restaurant menu (used until Rasa sends its own buttons). */
const QUICK_REPLIES: RasaButton[] = [
  { title: "🍽️ See Menu", payload: "/ask_menu" },
  { title: "🍚 Biryani Specials", payload: '/ask_dish{"category":"Main Course"}' },
  { title: "🥘 Starters", payload: '/ask_dish{"category":"Starters"}' },
  { title: "🍨 Desserts", payload: '/ask_dish{"category":"Desserts"}' },
  { title: "🥤 Drinks", payload: '/ask_dish{"category":"Drinks"}' },
  { title: "📅 Book a Table", payload: "/book_table" },
  { title: "🕒 Timings", payload: "/ask_timings" },
  { title: "📍 Location", payload: "/ask_location" },
];

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
  const timer = setTimeout(() => {
    setShowTooltip(false);
  }, 5000);

  return () => clearTimeout(timer);
}, []);

  const send = useCallback(
    async (text: string, opts: { silent?: boolean; label?: string } = {}) => {
      if (!opts.silent) {
        setMessages((m) => [...m, { from: "user", text: opts.label ?? text, time: nowTime() }]);
      }
      setTyping(true);
      try {
        const res = await fetch(RASA_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sender: USER_ID, message: text }),
        });
        const data = (await res.json()) as Array<{
          text?: string;
          image?: string;
          buttons?: RasaButton[];
        }>;
        await new Promise((r) => setTimeout(r, 350));
        if (!Array.isArray(data) || data.length === 0) {
          setMessages((m) => [
            ...m,
            {
              from: "bot",
              text: "Sorry, I didn't quite get that. Try asking about our menu, timings or booking a table.",
              buttons: QUICK_REPLIES.slice(0, 4),
              time: nowTime(),
            },
          ]);
        } else {
          setMessages((m) => [
            ...m,
            ...data.map((msg) => ({
              from: "bot" as const,
              text: msg.text ?? "",
              image: msg.image,
              buttons: msg.buttons ?? null,
              time: nowTime(),
            })),
          ]);
        }
      } catch {
        setMessages((m) => [
          ...m,
          {
            from: "bot",
            text: "⚠️ I can't reach the kitchen right now. Make sure the Rasa server is running (rasa run --enable-api --cors \"*\").",
            time: nowTime(),
          },
        ]);
      } finally {
        setTyping(false);
      }
    },
    [],
  );

  // Greet on first open
  useEffect(() => {
    if (!open) return;
    if (messages.length === 0) void send("/greet", { silent: true });
    const t = setTimeout(() => inputRef.current?.focus(), 120);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || typing) return;
    setInput("");
    void send(trimmed);
  }

  const lastBot = [...messages].reverse().find((m) => m.from === "bot");
  const showQuickReplies =
    !typing && messages.some((m) => m.from === "bot") && !lastBot?.buttons?.length;

 if (!open) {
  return (
    <div
  className="chat-fab-wrapper"
  onMouseEnter={() => setShowTooltip(true)}
  onMouseLeave={() => setShowTooltip(false)}
>
  {showTooltip && (
    <div className="chat-tooltip">
      👨‍🍳 Biryani Buddy

      <br />
      <span>Your Personal Food Guide</span>
    </div>
  )}

  <button
    className="chat-fab"
    onClick={() => setOpen(true)}
    aria-label="Open chat"
  >
    <span className="chat-fab-logo">🍚</span>
  </button>
</div>
  );
}

  return (
    <div className="bb-root">
      <div className="bb-window" role="dialog" aria-label="Biryani Buddy chat">
        <div className="bb-header">
          <button className="bb-back" onClick={() => setOpen(false)} aria-label="Minimise">
            ←
          </button>
          <div className="bb-avatar">
  <span>🍚</span>
</div>
          <div className="bb-title">
            <b>Biryani Buddy</b>
            <span>GKVSS Assistant · Online</span>
          </div>
          <button className="bb-close" onClick={() => setOpen(false)} aria-label="Close">
            ×
          </button>
        </div>

        <div className="bb-body" ref={bodyRef}>
          {messages.map((m, i) => (
            <React.Fragment key={i}>
              <div className={`bb-row ${m.from}`}>
                {m.from === "bot" && <div className="bb-bot-avatar">🍚</div>}
                <div className="bb-stack">
                  {m.text ? <div className="bb-bubble">{m.text}</div> : null}
                  {m.image ? <img className="bb-img" src={m.image} alt="" /> : null}
                  {m.buttons?.length ? (
                    <div className="bb-buttons">
                      {m.buttons.map((b, j) => (
                        <button
                          className="bb-chip"
                          key={j}
                          onClick={() => void send(b.payload, { label: b.title })}
                        >
                          {b.title}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
              {i === messages.length - 1 && <div className="bb-time">{m.time}</div>}
            </React.Fragment>
          ))}

          {showQuickReplies && (
            <div className="bb-buttons" style={{ paddingLeft: 36 }}>
              {QUICK_REPLIES.map((b) => (
                <button
                  className="bb-chip"
                  key={b.payload}
                  onClick={() => void send(b.payload, { label: b.title })}
                >
                  {b.title}
                </button>
              ))}
            </div>
          )}

          {typing && (
            <div className="bb-row bot">
              <div className="bb-bot-avatar">🍚</div>
              <div className="bb-bubble">
                <span className="bb-typing">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            </div>
          )}
        </div>

        <form className="bb-input" onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type here and press enter.."
          />
          <button className="bb-send" type="submit" aria-label="Send" disabled={typing}>
            ➤
          </button>
        </form>
      </div>
      
    </div>

    
    
  );
}
