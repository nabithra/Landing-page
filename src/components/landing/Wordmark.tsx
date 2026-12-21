import Image from "next/image";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <Image
        src="/actionpackd-wordmark-black.png"
        alt=""
        width={949}
        height={185}
        priority
        className="h-6 w-auto dark:hidden"
      />
      <Image
        src="/actionpackd-wordmark-white.png"
        alt=""
        width={718}
        height={142}
        className="hidden h-6 w-auto dark:block"
      />
    </span>
  );
}
