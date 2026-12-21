import { MessageCircleIcon } from "lucide-react";
import { BookButton } from "@/components/landing/BookButton";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/config";

const steps = [
  "You pick a time.",
  "We spend 15 minutes on one workflow: who messages you, what they ask, and what a good reply is.",
  "You see a working demo of that workflow on the channel you actually use.",
];

export function OfferCta() {
  const whatsapp = WHATSAPP_URL.length > 0;
  const external = WHATSAPP_URL.startsWith("http");

  return (
    <section id="book" className="scroll-mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-16 md:px-6 md:py-20">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-sm font-medium text-primary-foreground/70">
            A first step that does not ask you to buy
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            Free 15-minute automation audit. You leave with a blueprint for one agent.
          </h2>
          <p className="text-base leading-7 text-pretty text-primary-foreground/80 md:text-lg md:leading-8">
            One channel. One job: sales, support, care, or reminders. We will say what the agent will answer, what it will book, and where a person still has to step in.
          </p>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step} className="flex flex-col gap-2">
              <span className="font-mono text-sm text-primary-foreground/70">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-6 text-pretty">{step}</p>
            </li>
          ))}
        </ol>
        <div className="flex flex-col items-start gap-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <BookButton variant="secondary">Book a free audit</BookButton>
            {whatsapp ? (
              <Button
                variant="outline"
                size="lg"
                className="h-11 px-4"
                nativeButton={false}
                render={
                  <a
                    href={WHATSAPP_URL}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  />
                }
              >
                <MessageCircleIcon data-icon="inline-start" />
                Message us on WhatsApp
              </Button>
            ) : null}
          </div>
          <p className="text-sm text-primary-foreground/70">[TODO: booking link]</p>
        </div>
      </div>
    </section>
  );
}
