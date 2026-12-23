"use client";

import { Check, Store } from "lucide-react";
import { ChatReveal } from "@/components/motion/chat-reveal";

function Bubble({
  from,
  time,
  delay,
  children,
}: {
  from: "outgoing" | "incoming";
  time: string;
  delay: number;
  children: string;
}) {
  return (
    <ChatReveal className={`bubble-slot ${from}`} delay={delay}>
      <p className={`bubble ${from}`}>
        {children}
        <small>
          {time}
          {from === "outgoing" ? <Check size={10} aria-hidden="true" /> : null}
        </small>
      </p>
    </ChatReveal>
  );
}

export function ConversationCard() {
  return (
    <div className="conversation">
      <div className="conversation-header">
        <span className="chat-avatar" aria-hidden="true">
          <Store size={20} />
        </span>
        <div>
          <strong>Demo Boutique</strong>
          <span>Your shop assistant · online</span>
        </div>
        <span className="sample-badge">SAMPLE</span>
      </div>
      <div className="conversation-body">
        <ChatReveal className="chat-date-slot" delay={0.05}>
          <p className="chat-date">Today</p>
        </ChatReveal>
        <Bubble from="outgoing" time="10:02" delay={0.16}>
          Hi, do you have the teal blouse in size L?
        </Bubble>
        <Bubble from="incoming" time="10:02" delay={0.34}>
          Hi! Yes, size L is available ✨ We can help with small alterations too.
        </Bubble>
        <Bubble from="outgoing" time="10:03" delay={0.52}>
          Perfect. I’ll take it!
        </Bubble>
        <Bubble from="incoming" time="10:03" delay={0.7}>
          Lovely choice! I’ll share your payment link and confirm once it’s received.
        </Bubble>
        <Bubble from="outgoing" time="10:05" delay={0.88}>
          Paid. Thank you 😊
        </Bubble>
        <Bubble from="incoming" time="10:05" delay={1.06}>
          Payment received. Thank you! We’ll let you know when it’s ready.
        </Bubble>
        <ChatReveal className="chat-date-slot" delay={1.22}>
          <p className="chat-date">The next day</p>
        </ChatReveal>
        <Bubble from="incoming" time="11:30" delay={1.38}>
          Your blouse is ready for pickup! 🛍️ Drop in any time after 5 pm.
        </Bubble>
      </div>
      <p className="conversation-footer">Your customer experience. Your way.</p>
    </div>
  );
}
