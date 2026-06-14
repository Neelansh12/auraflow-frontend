// Path: src/app/advisor/page.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AdvisorChat } from "@/components/advisor/AdvisorChat";
import { SuggestionChips } from "@/components/advisor/SuggestionChips";
import { Bot, User, Send, Sparkles } from "lucide-react";
import { post } from "@/lib/api";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "ai";
  content: string;
  timestamp: Date;
}


export default function AdvisorPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      content:
        "Hi! I'm AuraFlow's AI Campaign Advisor, powered by Gemini 2.5 Flash. I can help you make smarter decisions about your campaigns, customer segments, and engagement strategy. What would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text?: string) {
    const question = (text ?? input).trim();
    if (!question) return;

    const userMsg: Message = { role: "user", content: question, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await post<{ success: boolean; data: { answer: string } }>("/advisor/ask", {
        question,
      });
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: res.data.answer, timestamp: new Date() },
      ]);
    } catch (err: unknown) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: "Sorry, I couldn't fetch a response. Please try again.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageShell
      title="AI Advisor"
      description="Ask AuraFlow's AI anything about your campaigns and customers"
    >
      <div className="flex flex-col h-[calc(100vh-10rem)] max-w-3xl">
        <AdvisorChat
          messages={messages.map(m => ({ role: m.role, content: m.content, timestamp: m.timestamp }))}
          input={input}
          loading={loading}
          onInput={v => setInput(v)}
          onSend={() => sendMessage()}
        />

        {messages.length <= 1 && (
          <div className="mb-4">
            <SuggestionChips onSelect={(q) => sendMessage(q)} disabled={loading} />
          </div>
        )}
      </div>
    </PageShell>
  );
}