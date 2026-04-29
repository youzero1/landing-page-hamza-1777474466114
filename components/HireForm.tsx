'use client';

import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

const FREELANCE_AMOUNT = 25;

function PaymentForm({
  name,
  phone,
  paymentIntentId,
  onSuccess,
}: {
  name: string;
  phone: string;
  paymentIntentId: string;
  onSuccess: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setSubmitting(true);
    setError(null);

    const { error: stripeError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/hire/success`,
      },
      redirect: 'if_required',
    });

    if (stripeError) {
      setError(stripeError.message || 'Payment failed');
      setSubmitting(false);
      return;
    }

    // Payment succeeded — save booking to DB
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          payment_intent_id: paymentIntentId,
          amount: FREELANCE_AMOUNT,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to save booking');
      }

      onSuccess();
    } catch (err: any) {
      console.error('Booking save error:', err);
      // Payment went through but booking save failed – still show success
      // since money was collected
      onSuccess();
    }

    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <PaymentElement />
      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={!stripe || !elements || submitting}
        className="w-full rounded-lg bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitting ? 'Processing...' : `Pay $${FREELANCE_AMOUNT}`}
      </button>
    </form>
  );
}

export default function HireForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentIntentId, setPaymentIntentId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleProceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!name.trim()) {
      setFormError('Please enter your name');
      return;
    }
    if (!phone.trim()) {
      setFormError('Please enter your phone number');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/stripe/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: FREELANCE_AMOUNT, name: name.trim(), phone: phone.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to initialize payment');
      }

      setClientSecret(data.clientSecret);
      setPaymentIntentId(data.paymentIntentId);
    } catch (err: any) {
      setFormError(err.message || 'Something went wrong');
    }

    setLoading(false);
  };

  if (success) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900">Booking Confirmed!</h3>
        <p className="mt-3 text-gray-600">
          Thank you, <span className="font-semibold">{name}</span>! Your freelance booking has been
          confirmed and payment of <span className="font-semibold">${FREELANCE_AMOUNT}</span> has been
          processed successfully.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          We&apos;ll reach out to you at <span className="font-medium">{phone}</span> shortly.
        </p>
        <a
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors"
        >
          Back to Home
        </a>
      </div>
    );
  }

  return (
    <div>
      {/* Contact info form */}
      {!clientSecret && (
        <form onSubmit={handleProceedToPayment} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-colors"
              required
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 123-4567"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-colors"
              required
            />
          </div>

          {formError && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
              {formError}
            </p>
          )}

          <div className="rounded-lg bg-indigo-50 border border-indigo-100 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Freelance Hire Fee</span>
              <span className="text-2xl font-bold text-indigo-600">${FREELANCE_AMOUNT}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Initializing...' : 'Proceed to Payment'}
          </button>
        </form>
      )}

      {/* Payment form */}
      {clientSecret && (
        <div>
          <div className="mb-6 rounded-lg bg-gray-50 border border-gray-200 p-4">
            <p className="text-sm text-gray-600">
              <span className="font-medium">Name:</span> {name}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              <span className="font-medium">Phone:</span> {phone}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              <span className="font-medium">Amount:</span> ${FREELANCE_AMOUNT}
            </p>
            <button
              type="button"
              onClick={() => {
                setClientSecret(null);
                setPaymentIntentId('');
              }}
              className="mt-2 text-sm text-indigo-600 hover:text-indigo-500 font-medium"
            >
              ← Edit details
            </button>
          </div>

          <Elements
            stripe={stripePromise}
            options={{
              clientSecret,
              appearance: { theme: 'stripe' },
            }}
          >
            <PaymentForm
              name={name}
              phone={phone}
              paymentIntentId={paymentIntentId}
              onSuccess={() => setSuccess(true)}
            />
          </Elements>
        </div>
      )}
    </div>
  );
}
