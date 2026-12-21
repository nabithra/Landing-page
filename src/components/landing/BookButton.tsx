import { ArrowRightIcon } from "lucide-react";
import { ChannelIcon } from "@/components/landing/ChannelIcon";
import { Pressable } from "@/components/motion/pressable";
import { Button } from "@/components/ui/button";
import { BOOKING_URL, WHATSAPP_URL } from "@/lib/config";
import { cn } from "@/lib/utils";

export function BookButton({
  children = "Book a free audit",
  variant = "brand",
  className,
}: {
  children?: string;
  variant?: "brand" | "secondary" | "outline";
  className?: string;
}) {
  const external = BOOKING_URL.startsWith("http");

  return (
    <Pressable className={cn("w-fit", className)}>
      <Button
        variant={variant}
        size="lg"
        className={cn("h-11 w-fit px-4", className)}
        nativeButton={false}
        render={
          <a
            href={BOOKING_URL}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          />
        }
      >
        {children}
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </Pressable>
  );
}

export function WhatsAppButton({
  children = "Try our WhatsApp agent",
  className,
  hideWhenEmpty = false,
}: {
  children?: string;
  className?: string;
  hideWhenEmpty?: boolean;
}) {
  if (hideWhenEmpty && !WHATSAPP_URL) return null;

  const external = WHATSAPP_URL.startsWith("http");
  const ready = WHATSAPP_URL.length > 0;

  const button = (
    <Button
      variant="outline"
      size="lg"
      className={cn("h-11 w-fit px-4", className)}
      disabled={!ready}
      nativeButton={!ready}
      render={
        ready ? (
          <a
            href={WHATSAPP_URL}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          />
        ) : undefined
      }
    >
      <ChannelIcon channel="whatsapp" presentation="mark" data-icon="inline-start" />
      {children}
    </Button>
  );

  if (!ready) return button;

  return <Pressable className={cn("w-fit", className)}>{button}</Pressable>;
}
