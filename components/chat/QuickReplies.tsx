import type { QuickReply } from "@/types/chat";

interface QuickRepliesProps {
  replies: QuickReply[];
  onSelect: (reply: QuickReply) => void;
}

export default function QuickReplies({ replies, onSelect }: QuickRepliesProps) {
  return (
    <div className="flex shrink-0 flex-wrap gap-2 px-3 pb-2">
      {replies.map((reply) => (
        <button
          key={reply.id}
          type="button"
          onClick={() => onSelect(reply)}
          className="min-h-11 shrink-0 rounded-full border border-[#E2C9A8] bg-white px-3 text-sm text-[#003d4d] transition-colors hover:bg-transparent"
        >
          {reply.label}
        </button>
      ))}
    </div>
  );
}
