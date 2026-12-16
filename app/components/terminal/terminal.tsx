"use client";
import { useState, useRef, useEffect, type FormEvent } from "react";
import { ChevronUp, Minus, Send, Sparkles } from "lucide-react";
import type { MessageResp } from "~/api/models/MessageResp";
import { Message } from "./message";

type MessageData = {
  text: string;
  sender: "user" | "assistant";
};

const welcomeMessage: MessageData = {
  text: "Hi! I'm Hichem's AI assistant. I've read his CV and his projects, so you can ask me anything about his experience, skills or availability.",
  sender: "assistant",
};

// Shown as one-click buttons until the visitor asks a first question
const SUGGESTIONS = [
  "Who is Hichem, in two sentences?",
  "What did he build at GETS?",
  "What are his strongest skills?",
  "When is he available for an internship?",
];

type TerminalProps = {
  isMinimized: boolean;
  onToggleMinimize: () => void;
};

// The AI assistant of the About page. (Still named Terminal so the rest of
// the page keeps working; it now looks and behaves like a normal chat.)
export function Terminal({ isMinimized, onToggleMinimize }: TerminalProps) {
  const [messages, setMessages] = useState<MessageData[]>([welcomeMessage]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Keep the newest message in view, inside the chat only (never the page)
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  const ask = async (question: string) => {
    const text = question.trim();
    if (!text || isLoading) return;

    setMessages((prev) => [...prev, { text, sender: "user" }]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      if (!response.ok) throw new Error("API request failed");
      const data = (await response.json()) as MessageResp;
      setMessages((prev) => [
        ...prev,
        { text: data.reply, sender: "assistant" },
      ]);
    } catch (error) {
      console.error("Error fetching response:", error);
      setMessages((prev) => [
        ...prev,
        {
          text: "Sorry, I couldn't answer just now. Please try again in a moment, or write to Hichem from the Contact page.",
          sender: "assistant",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void ask(input);
  };

  if (isMinimized) {
    return (
      <button
        onClick={onToggleMinimize}
        className="border-border bg-card text-foreground hover:bg-border flex h-full w-full items-center gap-2 border-t px-4 text-sm"
      >
        <Sparkles className="text-accent h-4 w-4" />
        <span className="font-medium">Ask my AI assistant</span>
        <span className="text-muted-foreground hidden sm:inline">
          It has read my CV and projects
        </span>
        <ChevronUp className="text-muted-foreground ml-auto h-4 w-4" />
      </button>
    );
  }

  const showSuggestions = messages.length === 1 && !isLoading;

  return (
    <div className="bg-card flex h-full flex-col text-sm">
      {/* Title bar: says what this panel is */}
      <div className="border-border bg-background/50 flex items-center justify-between gap-3 border-b px-4 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <Sparkles className="text-accent h-4 w-4 shrink-0" />
          <span className="text-foreground font-display font-semibold">
            Ask my AI assistant
          </span>
          <span className="text-muted-foreground hidden truncate md:inline">
            It has read my CV and projects. Ask in your own words.
          </span>
        </div>
        <button
          onClick={onToggleMinimize}
          aria-label="Hide the assistant"
          className="text-muted-foreground hover:text-foreground shrink-0 p-1"
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>

      {/* Conversation */}
      <div
        ref={scrollRef}
        className="flex flex-grow flex-col gap-3 overflow-y-auto p-4"
      >
        {messages.map((msg, index) => (
          <Message key={index} text={msg.text} sender={msg.sender} />
        ))}

        {showSuggestions && (
          <div className="flex flex-wrap gap-2 pt-1">
            {SUGGESTIONS.map((question) => (
              <button
                key={question}
                onClick={() => void ask(question)}
                className="border-accent/40 text-foreground hover:bg-accent/15 rounded-full border px-3 py-1.5 text-left transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        )}

        {isLoading && (
          <p className="text-muted-foreground animate-pulse">Thinking…</p>
        )}
      </div>

      {/* Question box */}
      <form
        onSubmit={handleSubmit}
        className="border-border flex items-center gap-2 border-t p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="Your question"
          placeholder="Type your question about Hichem…"
          className="border-border bg-background/60 text-foreground placeholder:text-muted-foreground/70 focus:border-accent h-10 w-full flex-grow rounded-lg border px-3 outline-none"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-accent text-accent-foreground flex h-10 shrink-0 items-center gap-2 rounded-lg px-4 font-semibold transition-opacity disabled:opacity-40"
        >
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">Ask</span>
        </button>
      </form>
    </div>
  );
}
