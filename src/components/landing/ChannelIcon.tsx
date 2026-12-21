import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const frameClass = {
  whatsapp: "bg-channel-whatsapp-soft text-channel-whatsapp",
  instagram: "bg-channel-instagram-soft text-channel-instagram",
  web: "bg-channel-web-soft text-channel-web",
} as const;

export type ChannelId = keyof typeof frameClass;

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="currentColor">
      <path d="M12 3.2a8.7 8.7 0 0 0-7.5 13l-1.3 4.6 4.7-1.2a8.7 8.7 0 0 0 4.1 1 8.8 8.8 0 0 0 0-17.4Zm0 16a7.2 7.2 0 0 1-3.7-1l-.3-.2-2.8.7.7-2.7-.2-.3A7.2 7.2 0 1 1 12 19.2Z" />
      <path d="M9.1 8.6c.2-.4.3-.4.5-.4h.4c.1 0 .3 0 .5.4.2.4.6 1.5.7 1.6.1.1.1.2 0 .4l-.2.3-.4.4c-.1.1-.2.2-.1.4.1.2.6 1 1.3 1.6.9.8 1.6 1 1.9 1.2.2.1.4.1.5-.1.1-.2.6-.7.7-.9.2-.2.3-.2.5-.1.2.1 1.3.6 1.6.7.2.1.4.2.4.3.1.1.1.6-.1 1.1-.2.6-1.2 1.1-1.6 1.1-.4.1-1 .1-1.5-.1-.4-.1-.8-.3-1.4-.5-2.4-1-4-3.5-4.1-3.7-.1-.2-1-1.3-1-2.5 0-1.1.6-1.7.8-2Z" />
    </svg>
  );
}

function InstagramMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none">
      <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16.6" cy="7.5" r="1" fill="currentColor" />
    </svg>
  );
}

function WebMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none">
      <rect x="3" y="4.5" width="18" height="15" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 8.5h18" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="6.2" cy="6.6" r="0.7" fill="currentColor" />
      <circle cx="8.4" cy="6.6" r="0.7" fill="currentColor" />
      <path d="M8 13.6h5.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 16.2h3.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

const marks = {
  whatsapp: WhatsAppMark,
  instagram: InstagramMark,
  web: WebMark,
} as const;

export function ChannelIcon({
  channel,
  presentation = "pill",
  className,
  ...props
}: ComponentProps<"span"> & {
  channel: ChannelId;
  presentation?: "pill" | "mark";
}) {
  const Mark = marks[channel];

  if (presentation === "mark") {
    return (
      <span aria-hidden="true" className={cn("inline-flex", frameClass[channel], "bg-transparent", className)} {...props}>
        <Mark />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-full",
        frameClass[channel],
        className,
      )}
      {...props}
    >
      <Mark />
    </span>
  );
}
