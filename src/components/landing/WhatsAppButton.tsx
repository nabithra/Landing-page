import { ArrowRight } from "lucide-react";
import { CTA_LABEL, WHATSAPP_URL } from "@/lib/config";
import { WhatsAppIcon } from "@/components/landing/WhatsAppIcon";
import { cn } from "@/lib/utils";

export function WhatsAppButton({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("cta", compact && "cta-compact", className)}
    >
      <WhatsAppIcon />
      {CTA_LABEL}
      {compact ? null : <ArrowRight size={16} aria-hidden="true" />}
    </a>
  );
}
