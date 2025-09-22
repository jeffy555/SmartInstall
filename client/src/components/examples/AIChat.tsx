import AIChat from '../AIChat';

export default function AIChatExample() {
  const handleSoftwareSuggestions = (suggestions: string[]) => {
    console.log('AI suggested software:', suggestions);
  };

  return (
    <div className="max-w-2xl">
      <AIChat onSoftwareSuggestions={handleSoftwareSuggestions} />
    </div>
  );
}