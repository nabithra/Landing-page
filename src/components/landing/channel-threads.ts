import type { ChannelId } from "@/components/landing/ChannelIcon";
import type { ThreadMessage } from "@/components/landing/Thread";

export type ChannelThread = {
  value: ChannelId;
  label: string;
  role: string;
  status: string;
  confirmation: string;
  messages: ThreadMessage[];
};

export const channelThreads: ChannelThread[] = [
  {
    value: "whatsapp",
    label: "WhatsApp",
    role: "Sales",
    status: "Online · Replies in <3s",
    confirmation: "Thursday 4:00 PM slot held · Synced to calendar",
    messages: [
      {
        from: "Customer",
        time: "10:41 PM",
        text: "Do you install, or is it pickup? What is the price for two?",
      },
      {
        from: "Agent",
        time: "10:41 PM",
        text: "Install is inside the city. I will send today's price for two, or the pickup address if you would rather collect them.",
      },
      {
        from: "Customer",
        time: "10:42 PM",
        text: "Install, please. Can you hold Thursday at 4?",
      },
      {
        from: "Agent",
        time: "10:42 PM",
        text: "Thursday 4:00 PM is open. I am holding it, and the address pin comes in this chat.",
      },
    ],
  },
  {
    value: "instagram",
    label: "Instagram",
    role: "Support",
    status: "Online · Replies in <3s",
    confirmation: "Escalated to human with order #1842 context",
    messages: [
      {
        from: "Customer",
        time: "2:14 PM",
        text: "Order 1842 still is not here. The page said Tuesday.",
      },
      {
        from: "Agent",
        time: "2:14 PM",
        text: "It left the depot this morning and is out for delivery today.",
      },
      {
        from: "Customer",
        time: "2:15 PM",
        text: "If it misses today I need a person, not another update.",
      },
      {
        from: "Agent",
        time: "2:15 PM",
        text: "Understood. I am handing this to the team with the tracking note and order 1842 already attached.",
      },
    ],
  },
  {
    value: "web",
    label: "Web",
    role: "Customer care",
    status: "Online · Replies in <3s",
    confirmation: "Follow-up reminder scheduled for Friday",
    messages: [
      {
        from: "Customer",
        time: "9:05 AM",
        text: "It arrived. Which setting should I start on?",
      },
      {
        from: "Agent",
        time: "9:05 AM",
        text: "Start on low for the first two uses. That is the setting most people keep.",
      },
      {
        from: "Customer",
        time: "9:06 AM",
        text: "And if it stops working?",
      },
      {
        from: "Agent",
        time: "9:06 AM",
        text: "Tell me here and a person takes the chat. I will also check in on Friday.",
      },
    ],
  },
];
