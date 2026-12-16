"use client";

import { memo } from "react";
import ReactMarkdown from "react-markdown";

type MessageProps = {
  text: string;
  sender: "user" | "assistant";
};

// One chat bubble: the visitor's questions on the right, answers on the left
export const Message = memo(({ text, sender }: MessageProps) => {
  if (sender === "user") {
    return (
      <div className="flex justify-end">
        <div className="bg-accent/15 border-accent/30 text-foreground max-w-[85%] rounded-2xl rounded-br-sm border px-4 py-2 leading-relaxed">
          {text}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <div className="bg-background/70 border-border text-foreground/90 max-w-[85%] rounded-2xl rounded-bl-sm border px-4 py-2 leading-relaxed [&_li]:ml-4 [&_li]:list-disc [&_p+p]:mt-2 [&_strong]:font-semibold [&_strong]:text-white [&_ul]:my-1">
        <ReactMarkdown>{text}</ReactMarkdown>
      </div>
    </div>
  );
});

Message.displayName = "Message";
