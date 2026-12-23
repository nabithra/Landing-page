import Image from "next/image";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";
import { FadeIn } from "@/components/motion/reveal";
import { ACTIONPACKD_WHATSAPP_DISPLAY } from "@/lib/config";

export function Hero() {
  return (
    <section id="top" className="scroll-mt-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:px-6 md:py-16">
        <div className="flex flex-col items-start gap-5">
          <FadeIn>
            <p className="inline-flex rounded-full bg-brand px-3 py-1 text-[13px] font-medium text-brand-foreground">
              Actionpackd · Chennai
            </p>
          </FadeIn>
          <FadeIn delay={0.06}>
            <h1 className="text-4xl font-bold text-balance md:text-5xl md:leading-[1.12]">
              Your boutique, answering customers 24 hours.
            </h1>
          </FadeIn>
          <FadeIn delay={0.12}>
            <p className="max-w-xl text-base leading-7 text-pretty text-muted-foreground md:text-lg md:leading-8">
              “Price?” “Size?” “Is this available?” Our agents reply on WhatsApp for you. They share
              new arrivals, send payment links and remind customers about pickup.
            </p>
          </FadeIn>
          <FadeIn delay={0.18} className="flex w-full flex-col items-start gap-3">
            <WhatsAppButton size="large" className="w-full sm:w-auto" />
            <p className="text-sm text-muted-foreground">
              One tap opens WhatsApp. We reply from {ACTIONPACKD_WHATSAPP_DISPLAY}.
            </p>
          </FadeIn>
        </div>
        <FadeIn delay={0.12}>
          <Image
            src="/kit/hero-phone.webp"
            alt="Phone showing a boutique WhatsApp chat"
            width={420}
            height={747}
            priority
            className="mx-auto h-auto w-full max-w-md rounded-[18px]"
          />
        </FadeIn>
      </div>
    </section>
  );
}
