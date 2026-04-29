import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Booking Confirmed!',
  description: 'Your freelance booking has been confirmed.',
};

export default function HireSuccessPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 pt-32 pb-20 bg-gradient-to-b from-indigo-50 via-white to-white">
        <div className="max-w-lg mx-auto px-4 sm:px-6 text-center">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
            Payment Successful!
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Your freelance booking has been confirmed. Thank you for your payment of{' '}
            <span className="font-semibold text-indigo-600">$25</span>. I&apos;ll be in touch with you shortly.
          </p>
          <a
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
      <Footer />
    </main>
  );
}
