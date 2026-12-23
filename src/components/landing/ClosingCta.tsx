import { WhatsAppButton } from "@/components/landing/WhatsAppButton";
import { Reveal } from "@/components/motion/reveal";
import { ACTIONPACKD_WHATSAPP_DISPLAY, AAVARNA_DEMO_URL } from "@/lib/config";

export function ClosingCta() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-5 py-16 text-center md:px-6">
        <Reveal className="flex flex-col items-center">
          <h2 className="text-3xl font-bold text-balance md:text-4xl">Ready to try it on your shop?</h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            Message us on WhatsApp. We will show the boutique agent and set it up with your photos.
            The live sample is{" "}
            <a
              href={AAVARNA_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand underline-offset-4 hover:underline"
            >
              Aavarna
            </a>
            : custom stitching, blouses, and an assistant, in English, Tamil, and Tanglish.
          </p>
          <div className="mt-8">
            <WhatsAppButton size="large" />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{ACTIONPACKD_WHATSAPP_DISPLAY}</p>
        </Reveal>
      </div>
    </section>
  );
}
