"use client";

import { useEffect, useState, type FocusEvent, type MouseEvent } from "react";
import { CheckIcon } from "lucide-react";
import { ChannelIcon, type ChannelId } from "@/components/landing/ChannelIcon";
import { channelThreads } from "@/components/landing/channel-threads";
import { Thread } from "@/components/landing/Thread";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function nextChannel(current: ChannelId) {
  const index = channelThreads.findIndex((channel) => channel.value === current);
  return channelThreads[(index + 1) % channelThreads.length].value;
}

export function ChannelDemo() {
  const [channel, setChannel] = useState<ChannelId>("whatsapp");
  const [held, setHeld] = useState(false);
  const [autoplay, setAutoplay] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAutoplay(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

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
          onValueChange={(value) => setChannel(value as ChannelId)}
        >
          <TabsList className="h-11! w-full">
            {channelThreads.map((item) => (
              <TabsTrigger
                key={item.value}
                value={item.value}
                className="flex-1 cursor-pointer transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                <ChannelIcon channel={item.value} className="size-5" />
                {item.label}
                {autoplay && item.value === channel ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-1.5 bottom-0.5 h-0.5 overflow-hidden rounded-full bg-foreground/15"
                  >
                    <span
                      className="block h-full w-full origin-left bg-foreground animate-[channel-tab-progress_3s_linear_forwards]"
                      style={{ animationPlayState: held ? "paused" : "running" }}
                      onAnimationEnd={(event) => {
                        if (!event.currentTarget.isConnected) return;
                        if (event.animationName !== "channel-tab-progress") return;
                        setChannel((current) => nextChannel(current));
                      }}
                    />
                  </span>
                ) : null}
              </TabsTrigger>
            ))}
          </TabsList>
          {channelThreads.map((channel) => (
            <TabsContent key={channel.value} value={channel.value} className="flex flex-col gap-4 pt-2">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <ChannelIcon channel={channel.value} />
                  <div className="flex min-w-0 flex-col">
                    <p className="text-sm font-medium">Actionpackd Agent</p>
                    <p className="inline-flex items-center gap-1.5 font-mono text-xs text-caption">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-status-online" />
                      {channel.status}
                    </p>
                  </div>
                </div>
                <Badge variant="outline">{channel.role}</Badge>
              </div>
              <Thread
                label={`${channel.role} on ${channel.label}`}
                tone={channel.value}
                messages={channel.messages}
              />
              <Badge variant="outline" className="h-auto max-w-full overflow-visible px-2.5 py-1 whitespace-normal">
                <CheckIcon data-icon="inline-start" />
                {channel.confirmation}
              </Badge>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
