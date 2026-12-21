"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChannelDot, type ChannelId } from "@/components/landing/ChannelDot";
import { Thread, type ThreadMessage } from "@/components/landing/Thread";

const channels: {
  value: ChannelId;
  label: string;
  role: string;
  messages: ThreadMessage[];
}[] = [
  {
    value: "whatsapp",
    label: "WhatsApp",
    role: "Sales",
    messages: [
      { from: "Customer", text: "Do you install, or is it pickup? What is the price for two?" },
      {
        from: "Agent",
        text: "Install is inside the city. I will send today's price for two and hold a Thursday slot, or text you the pickup address.",
      },
    ],
  },
  {
    value: "instagram",
    label: "Instagram",
    role: "Support",
    messages: [
      { from: "Customer", text: "Order 1842 still is not here. The page said Tuesday." },
      {
        from: "Agent",
        text: "It is out for delivery today. If it misses 6pm, I hand this to the team with the tracking note already on it.",
      },
    ],
  },
  {
    value: "web",
    label: "Web",
    role: "Customer care",
    messages: [
      { from: "Customer", text: "It arrived. Which setting should I start on?" },
      {
        from: "Agent",
        text: "Low for the first two uses. I will check in on Friday. If it stops, tell me and a person takes it.",
      },
    ],
  },
];

export function ChannelDemo() {
  return (
    <Card>
      <CardContent>
        <Tabs defaultValue="whatsapp">
          <TabsList className="w-full max-w-full overflow-x-auto">
            {channels.map((channel) => (
              <TabsTrigger key={channel.value} value={channel.value} className="flex-1">
                <ChannelDot channel={channel.value} />
                {channel.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {channels.map((channel) => (
            <TabsContent key={channel.value} value={channel.value} className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-sm font-medium">
                  <ChannelDot channel={channel.value} />
                  {channel.label}
                </p>
                <Badge variant="secondary">{channel.role}</Badge>
              </div>
              <Thread label={`${channel.role} on ${channel.label}`} messages={channel.messages} />
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
