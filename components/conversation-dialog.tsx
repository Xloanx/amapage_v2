"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ConversationDialog({ name, phone }: { name: string; phone: string }) {
  const [message, setMessage] = useState("");
  const whatsappUrl = `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message.trim())}`;

  return (
    <Dialog>
      <DialogTrigger className="button-ghost">Start a conversation</DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto border-white/15 bg-[#0d110f] p-6 sm:p-8">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle className="font-serif text-2xl leading-tight">
            Chat with {name}
          </DialogTitle>
          <DialogDescription className="text-[var(--text-soft)]">
            Write a message here, then open WhatsApp in a new tab to send it and receive replies.
          </DialogDescription>
        </DialogHeader>
        <label className="grid gap-2 text-sm font-medium">
          Your message
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={4}
            maxLength={1500}
            placeholder="Hi, I’d like to talk about…"
            className="w-full resize-y rounded-md border border-white/20 bg-background p-3 text-base font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
          />
        </label>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="button-primary w-full">
          Continue in WhatsApp
        </a>
      </DialogContent>
    </Dialog>
  );
}
