interface BadgeProps {
  text: string;
  color?: string;
}

export default function Badge({ text, color = "bg-gray-800" }: BadgeProps) {
  return (
    <span className={`${color} text-white px-3 py-1 rounded-full text-sm`}>
      {text}
    </span>
  );
}
