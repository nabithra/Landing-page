import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BOOKING_URL } from "@/lib/config";
import { cn } from "@/lib/utils";

export function BookButton({
  children = "Book a free audit",
  variant = "default",
  className,
}: {
  children?: string;
  variant?: "default" | "secondary" | "outline";
  className?: string;
}) {
  const external = BOOKING_URL.startsWith("http");

  return (
    <Button
      variant={variant}
      size="lg"
      className={cn("h-11 px-4", className)}
      nativeButton={false}
      render={
        <a
          href={BOOKING_URL}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        />
      }
    >
      {children}
      <ArrowRightIcon data-icon="inline-end" />
    </Button>
  );
}
