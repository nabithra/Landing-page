import { whatsappUrl } from "@/lib/config";

export function WhatsAppTextLink({ className }: { className?: string }) {
  return (
    <p className={className}>
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline">
        Prefer WhatsApp? Message us
      </a>
    </p>
  );
}
