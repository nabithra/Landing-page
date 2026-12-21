import type { ChannelId } from "@/components/landing/ChannelIcon";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message";

export type ThreadTone = ChannelId | "agent";

export type ThreadMessage = {
  from: "Customer" | "Agent";
  text: string;
  time?: string;
};

export function Thread({
  label,
  messages,
  tone = "agent",
}: {
  label: string;
  messages: ThreadMessage[];
  tone?: ThreadTone;
}) {
  return (
    <MessageGroup aria-label={label} className="gap-3">
      {messages.map((message, index) => {
        const agent = message.from === "Agent";
        const align = agent ? "end" : "start";

        return (
          <Message key={`${message.from}-${index}`} align={align}>
            <MessageContent className="gap-1">
              <MessageHeader>{message.from}</MessageHeader>
              <Bubble variant={agent ? tone : "muted"} align={align}>
                <BubbleContent>{message.text}</BubbleContent>
              </Bubble>
              {message.time ? (
                <MessageFooter className="font-mono text-caption">{message.time}</MessageFooter>
              ) : null}
            </MessageContent>
          </Message>
        );
      })}
    </MessageGroup>
  );
}
