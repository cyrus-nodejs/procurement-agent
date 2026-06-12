interface Props {
  role: string;
  content: string;
}

export function MessageBubble({
  role,
  content,
}: Props) {
  return (
    <div
      className={`p-3 rounded-xl ${
        role === 'user'
          ? 'bg-primary text-primary-foreground'
          : 'bg-muted'
      }`}
    >
      {content}
    </div>
  );
}