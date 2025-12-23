interface SummaryInfoProps {
  text?: string | null;
}

export default function SummaryInfo({ text }: SummaryInfoProps) {
  return (
    <div className="prose prose-rose max-w-none">
      {text ? (
        <p>{text}</p>
      ) : (
        <p className="text-gray-500 italic">No summary text available.</p>
      )}
    </div>
  );
}
