/** Post text: blank line = new paragraph, a line starting with "## " = sub heading. Always safe text. */
export default function BlogContent({ text }: { text: string }) {
  const blocks = text.replace(/\r\n/g, "\n").split(/\n{2,}/).map((block) => block.trim()).filter(Boolean);

  return (
    <div className="blog-content">
      {blocks.map((block, index) =>
        block.startsWith("## ") ? (
          <h2 key={index} className="display">
            {block.slice(3)}
          </h2>
        ) : (
          <p key={index}>{block}</p>
        ),
      )}
    </div>
  );
}
