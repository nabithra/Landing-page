import type { ChannelId } from "@/components/landing/ChannelIcon";
import { BubbleEntrance } from "@/components/motion/bubble-entrance";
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

function ThreadMessageView({
  message,
  tone,
}: {
  message: ThreadMessage;
  tone: ThreadTone;
}) {
  const agent = message.from === "Agent";
  const align = agent ? "end" : "start";

  return (
    <Message align={align}>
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
}

export function Thread({
  label,
  messages,
  tone = "agent",
  stagger = false,
}: {
  label: string;
  messages: ThreadMessage[];
  tone?: ThreadTone;
  stagger?: boolean;
}) {
  return (
    <MessageGroup aria-label={label} className="gap-3">
      {messages.map((message, index) => {
        const key = `${message.from}-${index}`;

        if (!stagger) {
          return <ThreadMessageView key={key} message={message} tone={tone} />;
        }

        return (
          <BubbleEntrance key={key} index={index}>
            <ThreadMessageView message={message} tone={tone} />
          </BubbleEntrance>
        );
      })}
    </MessageGroup>
  );
}
