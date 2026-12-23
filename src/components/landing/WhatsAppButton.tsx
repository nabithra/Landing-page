import { Pressable } from "@/components/motion/pressable";
import { WHATSAPP_URL } from "@/lib/config";
import { cn } from "@/lib/utils";

export function WhatsAppButton({
  className,
  size = "default",
}: {
  className?: string;
  size?: "default" | "large";
}) {
  return (
    <Pressable className={cn("w-fit", className)}>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center justify-center rounded-[14px] bg-whatsapp font-bold text-white transition-colors duration-200 hover:bg-whatsapp-hover focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none",
          size === "large" ? "h-14 w-full max-w-xs px-6 text-lg" : "h-11 px-4 text-sm",
          className,
        )}
      >
        Message us on WhatsApp
      </a>
    </Pressable>
  );
}
