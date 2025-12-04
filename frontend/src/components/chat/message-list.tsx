import { useEffect, useRef, useState } from 'react';
import MessageBubble from './message-bubble';
import ScrollToBottomButton from '@/components/chat/scroll-to-bottom';
import { useChatStore } from '@/store/chat-store';
import EmptyState from '@/components/chat/empty-state';

type Props = {
  onPromptClick: (content: string) => Promise<void>;
};

export default function MessageList({ onPromptClick }: Props) {
  const { messages, setScrollLocked } = useChatStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  // Scroll to bottom when AI responds
  const scrollToBottom = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  // Check if user is near bottom
  const isNearBottom = () => {
    if (!containerRef.current) return false;
    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
    return scrollHeight - scrollTop - clientHeight < 100;
  };

  // Handle scroll event
  const handleScroll = () => {
    const nearBottom = isNearBottom();
    setShowScrollButton(!nearBottom);
    setScrollLocked(!nearBottom);
  };

  // Scroll to top when new user message is added
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.role === 'user') {
      setTimeout(scrollToBottom, 100);
    }
  }, [messages]);

  const handlePromptClick = async (prompt: string) => {
    await onPromptClick(prompt);
  };

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="flex-1 overflow-y-auto space-y-4 p-4 scroll-smooth custom-scroll px-[calc(100vw-75rem)] "
    >
      {messages.length === 0 ? (
        <EmptyState onPromptClick={handlePromptClick} />
      ) : (
        <>
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          <div className="h-[90%]" />
        </>
      )}

      {showScrollButton && <ScrollToBottomButton onClick={scrollToBottom} />}
    </div>
  );
}
