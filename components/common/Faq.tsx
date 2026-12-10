import JsonLd from "./JsonLd";
import type { Faq as FaqItem } from "@/constants/content/types";
import { faqSchema } from "@/lib/seo";

/** Questions and answers. All answers stay in the HTML for search engines. */
type FaqProps = {
  title: string;
  items: FaqItem[];
  /** Anchor of the section, used by links on the FAQ page */
  id?: string;
  /** Set to false when the page adds one combined FAQ schema itself */
  schema?: boolean;
};

export default function Faq({ title, items, id, schema = true }: FaqProps) {
  return (
    <section className="section" id={id}>
      <div className="container faq">
        <h2 className="display title faq-title">{title}</h2>
        <div className="faq-list">
          {items.map((item) => (
            <details key={item.question} className="faq-item">
              <summary>
                <h3 className="faq-question">{item.question}</h3>
              </summary>
              <p className="faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
      {schema && <JsonLd data={faqSchema(items)} />}
    </section>
  );
}
