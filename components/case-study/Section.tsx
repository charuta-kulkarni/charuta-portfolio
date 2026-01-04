interface SectionProps {
  title: string;
  content: string;
  images?: string[];
  isLast?: boolean;
}

export default function Section({ title, content, images, isLast }: SectionProps) {
  // Simple markdown-like parsing for bold text
  const parseContent = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} className="font-semibold text-navy-900">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  // Split content into paragraphs
  const paragraphs = content.split("\n\n");

  return (
    <section className={`${isLast ? "" : "mb-16 pb-16 border-b border-gray-100"}`}>
      <h2 className="heading-3 mb-6">{title}</h2>
      <div className="prose prose-lg max-w-none">
        {paragraphs.map((paragraph, index) => {
          // Check if it's a list item
          if (paragraph.startsWith("- ") || paragraph.match(/^\d\./)) {
            const items = paragraph.split("\n").filter((item) => item.trim());
            return (
              <ul key={index} className="space-y-2 mb-6">
                {items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="flex items-start gap-3 text-gray-600"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                    <span>{parseContent(item.replace(/^[-\d.]\s*/, ""))}</span>
                  </li>
                ))}
              </ul>
            );
          }

          return (
            <p key={index} className="text-gray-600 leading-relaxed mb-6">
              {parseContent(paragraph)}
            </p>
          );
        })}
      </div>

      {/* Image Gallery */}
      {images && images.length > 0 && (
        <div className="mt-8 grid gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center"
            >
              <span className="text-gray-400">Image: {image}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
