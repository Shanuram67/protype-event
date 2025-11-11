import faqData from "../data/faqData";

export default function FAQ() {
  return (
    <section id="faq" className="py-16 bg-accent/10">
      <div className="max-w-5xl mx-auto px-5">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">FAQs</h2>

        <div className="space-y-4">
          {faqData.map((faq, i) => (
            <details key={i} className="bg-white p-4 rounded-lg shadow-md">
              <summary className="cursor-pointer font-semibold text-primary">{faq.q}</summary>
              <p className="mt-2 text-gray-700">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
