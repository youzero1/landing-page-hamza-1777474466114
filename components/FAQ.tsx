'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'Is there a free tier?',
    answer: 'Yes! Our Starter plan is completely free and includes up to 3 projects with community support.',
  },
  {
    question: 'Can I cancel my subscription at any time?',
    answer: 'Absolutely. There are no long-term contracts. You can upgrade, downgrade, or cancel any time from your dashboard.',
  },
  {
    question: 'Do you offer refunds?',
    answer: 'We offer a 14-day money-back guarantee on all paid plans. If you are not satisfied, just reach out to support.',
  },
  {
    question: 'What kind of support do you offer?',
    answer: 'Starter plans have access to our community forum. Pro plans get priority email support, and Enterprise plans receive dedicated Slack support with SLA.',
  },
  {
    question: 'Can I use Acme for commercial projects?',
    answer: 'Yes, all plans allow commercial use. There are no restrictions on the type of projects you can build.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">FAQ</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Frequently asked questions
          </h2>
        </div>

        <dl className="mt-12 space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl border border-gray-200 bg-white">
              <dt>
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                  onClick={() => toggle(i)}
                  aria-expanded={openIndex === i}
                >
                  <span className="text-sm font-medium text-gray-900">{faq.question}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-5 w-5 flex-shrink-0 text-gray-400 transition-transform duration-200 ${openIndex === i ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </dt>
              {openIndex === i && (
                <dd className="px-6 pb-5 text-sm text-gray-600 leading-relaxed">{faq.answer}</dd>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
