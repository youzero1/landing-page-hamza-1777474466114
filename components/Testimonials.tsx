const testimonials = [
  {
    quote: 'Acme cut our development time in half. We shipped our MVP in two weeks instead of two months.',
    name: 'Sarah Chen',
    title: 'CTO at LaunchPad',
  },
  {
    quote: 'The component library is incredible. Every piece is polished, accessible, and easy to customize.',
    name: 'Marcus Rodriguez',
    title: 'Lead Designer at Pixel',
  },
  {
    quote: 'We switched from three different tools to just Acme. Our team has never been more productive.',
    name: 'Emily Nakamura',
    title: 'Engineering Manager at Scale',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">Testimonials</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Loved by teams everywhere
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border border-gray-200 bg-gray-50 p-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.3 2.6C6 5.1 2.7 9.8 2.7 15c0 3 2 5.4 4.6 5.4 2.4 0 4.2-1.8 4.2-4.2 0-2.2-1.6-4-3.8-4.2.4-2.6 2.4-5.2 5.2-6.8L11.3 2.6zm10 0C16 5.1 12.7 9.8 12.7 15c0 3 2 5.4 4.6 5.4 2.4 0 4.2-1.8 4.2-4.2 0-2.2-1.6-4-3.8-4.2.4-2.6 2.4-5.2 5.2-6.8L21.3 2.6z" />
              </svg>
              <p className="text-gray-700 leading-relaxed">{t.quote}</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
