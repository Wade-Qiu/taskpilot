import { ListTodo } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
}

export default function EmptyState({
  title,
  description,
}: EmptyStateProps) {
  return (
    <div
      role="status"
      className="flex min-h-32 flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-white/60 px-4 py-6 text-center"
    >
      <ListTodo aria-hidden="true" className="mb-2 size-5 text-gray-400" />
      <p className="text-sm font-medium text-gray-700">{title}</p>
      <p className="mt-1 text-xs text-gray-500">{description}</p>
    </div>
  );
}
