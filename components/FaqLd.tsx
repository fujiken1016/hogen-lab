/**
 * 画面に出している Q&A（各ページの const FAQ）と同じ配列から FAQPage の JSON-LD を作る（J664 の積み・2026-12-04）。
 * 🔴 JSON-LD だけに Q&A を足さない＝必ず「画面に同じ文言で出している配列」を渡す（ToolIntro.tsx と同じ流儀）。
 */
export default function FaqLd({ faq }: { faq: { q: string; a: string }[] }) {
  if (!faq || faq.length === 0) return null;
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
    />
  );
}
