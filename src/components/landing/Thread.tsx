import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageContent,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message";

export type ThreadMessage = {
  from: "Customer" | "Agent";
  text: string;
};

export function Thread({
  label,
  messages,
}: {
  label: string;
  messages: ThreadMessage[];
}) {
  return (
    <MessageGroup aria-label={label}>
      {messages.map((message, index) => {
        const agent = message.from === "Agent";
        const align = agent ? "end" : "start";

        return (
          <Message key={`${message.from}-${index}`} align={align}>
            <MessageContent>
              <MessageHeader>{message.from}</MessageHeader>
              <Bubble variant={agent ? "default" : "outline"} align={align}>
                <BubbleContent>{message.text}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        );
      })}
    </MessageGroup>
  );
}
