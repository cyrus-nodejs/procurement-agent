interface MessageBubbleProps {
  role: string;
  content: string;
}

export function MessageBubble({
  role,
  content,
}: MessageBubbleProps) {
  const isUser = role === 'user';

  return (
    <div
      className={`p-3 rounded mb-2 ${
        isUser
          ? 'bg-blue-100'
          : 'bg-gray-100'
      }`}
    >
      <strong>{role}</strong>

      <p>{content}</p>
    </div>
  );
}