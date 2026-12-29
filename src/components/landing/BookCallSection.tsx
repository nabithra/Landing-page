import { DecisionCountdown } from "@/components/landing/DecisionCountdown";
import { BookCallButton } from "@/components/landing/BookCallButton";
import { WhatsAppTextLink } from "@/components/landing/WhatsAppTextLink";
import { Reveal } from "@/components/motion/reveal";
import { bookingQuestions } from "@/lib/offer";

export function BookCallSection() {
  return (
    <section className="book-call-section" id="book">
      <div className="container section book-call-inner">
        <Reveal className="book-call-copy">
          <p className="eyebrow">BOOK THE CALL</p>
          <h2>
            Have these answers ready.
            <br />
            <em>Then book the call.</em>
          </h2>
          <p>
            Pick a time that suits you. We’ll check fit, look at your shop, and explain the cost
            before you commit.
          </p>
          <ol className="booking-questions">
            {bookingQuestions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ol>
          <BookCallButton />
          <WhatsAppTextLink className="cta-note" />
        </Reveal>
        <Reveal className="book-call-timer">
          <DecisionCountdown />
        </Reveal>
      </div>
    </section>
  );
}
