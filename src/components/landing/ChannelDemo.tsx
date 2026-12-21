"use client";

import { CameraIcon, GlobeIcon, MessageCircleIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Thread, type ThreadMessage } from "@/components/landing/Thread";

const channels: {
  value: string;
  label: string;
  icon: typeof MessageCircleIcon;
  role: string;
  messages: ThreadMessage[];
}[] = [
  {
    value: "whatsapp",
    label: "WhatsApp",
    icon: MessageCircleIcon,
    role: "Sales",
    messages: [
      {
        from: "Customer",
        text: "Do you install, or is it pickup only? What's the price if I take two?",
      },
      {
        from: "Agent",
        text: "Install is inside the city. Pickup is free. I'll send today's price for two, and I can hold an install slot this week or text you the pickup address.",
      },
      { from: "Customer", text: "Install. Thursday afternoon if you have it." },
      {
        from: "Agent",
        text: "Thursday 2–5pm is open. I need your area and a phone number, then I'll lock it. A person confirms the slot if the job needs a site visit.",
      },
    ],
  },
  {
    value: "instagram",
    label: "Instagram",
    icon: CameraIcon,
    role: "Support",
    messages: [
      { from: "Customer", text: "Order 1842 still isn't here. The page said Tuesday." },
      {
        from: "Agent",
        text: "1842 left the warehouse yesterday and is out for delivery today. If it isn't with you by 6pm, I'll hand this to the team with the tracking note already on it.",
      },
      { from: "Customer", text: "Ok. Can I change the address if I'm not home?" },
      {
        from: "Agent",
        text: "Not once it's on the van. If you miss it, reply here and I'll book a redelivery. I won't guess a new address.",
      },
    ],
  },
  {
    value: "web",
    label: "Web",
    icon: GlobeIcon,
    role: "Customer care",
    messages: [
      { from: "Customer", text: "It arrived. Which setting should I start on?" },
      {
        from: "Agent",
        text: "Low for the first two uses. If it smells hot or stops mid-cycle, turn it off and tell me. I'll get a person, not a guess.",
      },
      { from: "Customer", text: "Fine. Will someone check that I actually got it going?" },
      {
        from: "Agent",
        text: "I'll message you Friday and ask how the first uses went. You can ignore it if everything's fine.",
      },
    ],
  },
];

export function ChannelDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Card>
        <CardContent>
          <Tabs defaultValue="whatsapp">
            <TabsList className="w-full max-w-full overflow-x-auto">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <TabsTrigger key={channel.value} value={channel.value} className="flex-1">
                    <Icon data-icon="inline-start" />
                    {channel.label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
            {channels.map((channel) => (
              <TabsContent key={channel.value} value={channel.value} className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium">{channel.label}</p>
                  <Badge variant="secondary">{channel.role} · Example</Badge>
                </div>
                <Thread
                  label={`${channel.role} on ${channel.label}`}
                  messages={channel.messages}
                />
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Reminders, same chat</CardTitle>
          <CardAction>
            <Badge variant="outline">Example</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Thread
            label="Reminder sample"
            messages={[
              { from: "Customer", text: "Can we move Thursday's 4pm?" },
              {
                from: "Agent",
                text: "Thursday 4pm is released. I have Friday 11am or Monday 2pm. Which should I book?",
              },
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
}
