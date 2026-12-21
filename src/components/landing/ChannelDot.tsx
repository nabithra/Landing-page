import { cn } from "@/lib/utils";

const dotClass = {
  whatsapp: "bg-channel-whatsapp",
  instagram: "bg-channel-instagram",
  web: "bg-channel-web",
} as const;

export type ChannelId = keyof typeof dotClass;

export function ChannelDot({ channel }: { channel: ChannelId }) {
  return (
    <span aria-hidden className={cn("size-2 shrink-0 rounded-full", dotClass[channel])} />
  );
}
