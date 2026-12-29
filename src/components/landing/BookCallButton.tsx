import { ArrowRight, CalendarDays } from "lucide-react";
import { bookingUrl, CTA_LABEL, CTA_LABEL_COMPACT } from "@/lib/config";
import { cn } from "@/lib/utils";

export function BookCallButton({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <a
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("cta", compact && "cta-compact", className)}
    >
      <CalendarDays size={18} aria-hidden="true" />
      {compact ? CTA_LABEL_COMPACT : CTA_LABEL}
      {compact ? null : <ArrowRight size={16} aria-hidden="true" />}
    </a>
  );
}
