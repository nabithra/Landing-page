import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";

const collection = [
  { src: "/samples/sample-silk-saree.webp", alt: "Silk saree" },
  { src: "/samples/sample-teal-blouse.webp", alt: "Embroidered blouse" },
  { src: "/samples/sample-kurti-set.webp", alt: "Cotton kurti set" },
];

export function ChatDemo() {
  return (
    <section id="chat" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-12 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:px-6 md:py-16">
        <Reveal>
          <h2 className="text-3xl font-bold">See it work</h2>
          <p className="mt-3 max-w-md text-base leading-7 text-muted-foreground">
            This is a sample chat with <b className="text-foreground">Demo Boutique</b> (not a real
            shop).
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="overflow-hidden rounded-[18px] bg-chat">
            <div className="bg-chat-top px-4 py-3 font-semibold text-white">
              Demo Boutique (sample)
              <small className="block font-normal opacity-85">Shop Agent · online</small>
            </div>
            <div className="flex flex-col gap-2 p-3">
              <p className="self-center rounded-lg bg-[#d1ecf5] px-2.5 py-0.5 text-xs text-[#223344]">
                Today
              </p>
              <Bubble from="customer">Hi, any new arrivals?</Bubble>
              <Bubble from="agent" time="10:02">
                Hi! Here is our new collection this week:
                <div className="mt-2 grid grid-cols-3 gap-1">
                  {collection.map((item) => (
                    <Image
                      key={item.src}
                      src={item.src}
                      alt={item.alt}
                      width={160}
                      height={160}
                      className="aspect-square w-full rounded-lg object-cover"
                    />
                  ))}
                </div>
                <span className="mt-1 block">Silk saree · Embroidered blouse · Cotton kurti set</span>
              </Bubble>
              <Bubble from="customer" time="10:03">
                Is the teal blouse there in size L?
              </Bubble>
              <Bubble from="agent" time="10:03">
                Yes, size L is in stock. We can also do small alterations.
              </Bubble>
              <Bubble from="customer" time="10:04">
                I’ll take it
              </Bubble>
              <Bubble from="agent" time="10:04">
                Great choice! Pay here: pay.demo-link/blouse-L
                <br />
                Payment Agent will confirm when done.
              </Bubble>
              <Bubble from="customer" time="10:06">
                Paid
              </Bubble>
              <Bubble from="agent" time="10:06">
                Payment received. Thank you. We will tell you when it is ready.
              </Bubble>
              <p className="self-center rounded-lg bg-[#d1ecf5] px-2.5 py-0.5 text-xs text-[#223344]">
                Next day
              </p>
              <Bubble from="agent" time="11:30">
                Hi! Your blouse is ready for pickup. Come any time after 5 pm.
              </Bubble>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Bubble({
  from,
  time,
  children,
}: {
  from: "customer" | "agent";
  time?: string;
  children: ReactNode;
}) {
  const customer = from === "customer";
  return (
    <div
      className={`max-w-[82%] rounded-[10px] px-2.5 py-2 text-[15px] leading-snug text-[#1f1f1f] ${
        customer ? "self-end bg-bubble-customer" : "self-start bg-bubble-agent"
      }`}
    >
      {children}
      {time ? <div className="text-right text-[11px] text-[#777]">{time}</div> : null}
    </div>
  );
}
