export default function CTA() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-600 px-8 py-16 sm:px-16 shadow-xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Ready to get started?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-lg text-indigo-100">
            Join thousands of teams already building faster with Acme. Start your free trial today — no credit card required.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/hire"
              className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-base font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50 transition-colors"
            >
              Hire Me — $25
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
            >
              View Pricing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
