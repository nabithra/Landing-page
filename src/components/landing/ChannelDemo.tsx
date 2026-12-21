"use client";

import { useEffect, useId, useRef, useState, type FocusEvent, type MouseEvent } from "react";
import { CheckIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { easeOut } from "@/components/motion/ease";
import { ChannelIcon, type ChannelId } from "@/components/landing/ChannelIcon";
import { channelThreads } from "@/components/landing/channel-threads";
import { Thread } from "@/components/landing/Thread";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const initialChannel: ChannelId = "whatsapp";

function nextChannel(current: ChannelId) {
  const index = channelThreads.findIndex((item) => item.value === current);
  return channelThreads[(index + 1) % channelThreads.length].value;
}

export function ChannelDemo() {
  const indicatorId = useId();
  const [channel, setChannel] = useState<ChannelId>(initialChannel);
  const [held, setHeld] = useState(false);
  const [autoplay, setAutoplay] = useState(false);
  const [userControlled, setUserControlled] = useState(false);
  const [hasSwitched, setHasSwitched] = useState(false);
  const cyclingRef = useRef(false);
  const cycling = autoplay && !userControlled;

  const active = channelThreads.find((item) => item.value === channel) ?? channelThreads[0];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAutoplay(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    cyclingRef.current = cycling;
  }, [cycling]);

  function stopAutoCycle() {
    cyclingRef.current = false;
    setUserControlled(true);
  }

  function showChannel(next: ChannelId) {
    setHasSwitched(true);
    setChannel(next);
  }

  function release(event: FocusEvent<HTMLElement> | MouseEvent<HTMLElement>) {
    const next = event.relatedTarget;
    if (next instanceof Node && event.currentTarget.contains(next)) return;
    setHeld(false);
  }

  return (
    <Card
      className="shadow-xs ring-border"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={release}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={release}
    >
      <CardContent>
        <Tabs
          value={channel}
          onValueChange={(value, details) => {
            if (details.reason === "none") stopAutoCycle();
            showChannel(value as ChannelId);
          }}
        >
          <TabsList className="h-11! w-full">
            {channelThreads.map((item) => (
              <TabsTrigger
                key={item.value}
                value={item.value}
                id={`channel-tab-${item.value}`}
                aria-controls={`channel-panel-${item.value}`}
                onClick={stopAutoCycle}
                className="relative flex-1 cursor-pointer bg-transparent shadow-none focus-visible:ring-2 focus-visible:ring-brand/40 data-active:bg-transparent! data-active:shadow-none!"
              >
                {item.value === channel ? (
                  <motion.span
                    layoutId={indicatorId}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md bg-background shadow-sm"
                    transition={{ type: "spring", bounce: 0, visualDuration: 0.4 }}
                  />
                ) : null}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <ChannelIcon channel={item.value} className="size-5" />
                  {item.label}
                </span>
                {cycling && item.value === channel ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-1.5 bottom-0.5 z-10 h-0.5 overflow-hidden rounded-full bg-foreground/15"
                  >
                    <span
                      className="block h-full w-full origin-left animate-[channel-tab-progress_6s_linear_forwards] bg-foreground"
                      style={{ animationPlayState: held ? "paused" : "running" }}
                      onAnimationEnd={(event) => {
                        if (!cyclingRef.current) return;
                        if (!event.currentTarget.isConnected) return;
                        if (event.animationName !== "channel-tab-progress") return;
                        setHasSwitched(true);
                        setChannel((current) => nextChannel(current));
                      }}
                    />
                  </span>
                ) : null}
              </TabsTrigger>
            ))}
          </TabsList>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.value}
              role="tabpanel"
              id={`channel-panel-${active.value}`}
              aria-labelledby={`channel-tab-${active.value}`}
              tabIndex={0}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: easeOut }}
              className="flex flex-col gap-4 pt-2 outline-none"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <ChannelIcon channel={active.value} />
                  <div className="flex min-w-0 flex-col">
                    <p className="text-sm font-medium">Actionpackd Agent</p>
                    <p className="inline-flex items-center gap-1.5 font-mono text-xs text-caption">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-status-online" />
                      {active.status}
                    </p>
                  </div>
                </div>
                <Badge variant="outline">{active.role}</Badge>
              </div>
              <Thread
                label={`${active.role} on ${active.label}`}
                tone={active.value}
                messages={active.messages}
                stagger={hasSwitched}
              />
              <Badge
                variant="outline"
                className="h-auto max-w-full overflow-visible px-2.5 py-1 whitespace-normal"
              >
                <CheckIcon data-icon="inline-start" />
                {active.confirmation}
              </Badge>
            </motion.div>
          </AnimatePresence>
        </Tabs>
      </CardContent>
    </Card>
  );
}
