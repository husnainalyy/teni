import Link from 'next/link'
import { CheckCircleIcon } from '@heroicons/react/24/outline'

export default function PricingPage() {
  const plans = [
    {
      name: 'Starter',
      price: '$49',
      period: '/month',
      description: 'Perfect for solo practitioners',
      features: [
        '50 consultations/month',
        'Basic AI transcription',
        'Clinical notes generation',
        'Patient record management',
        'Email support',
        '14-day free trial',
      ],
    },
    {
      name: 'Professional',
      price: '$99',
      period: '/month',
      description: 'For growing practices',
      features: [
        '200 consultations/month',
        'Advanced AI analysis',
        'All documentation types',
        'Custom templates',
        'Priority support',
        'API access',
        '14-day free trial',
      ],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: '$199',
      period: '/month',
      description: 'For large clinics',
      features: [
        'Unlimited consultations',
        'Custom AI training',
        'Full API access',
        'HIPAA compliance audit',
        'Dedicated support',
        'Custom integrations',
        '14-day free trial',
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <span className="text-2xl font-bold text-primary-600">🦷 DrReport</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-gray-700 hover:text-primary-600 font-medium">
                Sign In
              </Link>
              <Link href="/signup" className="btn-primary">
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Pricing Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start with a free 14-day trial. No credit card required. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`card text-center ${
                plan.highlighted ? 'ring-2 ring-primary-600 transform scale-105' : ''
              }`}
            >
              {plan.highlighted && (
                <div className="mb-4">
                  <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-gray-600 mb-6">{plan.description}</p>

              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-600">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8 text-left">
                {plan.features.map((feature, fi) => (
                  <li key={fi} className="flex items-start">
                    <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href="/signup" className="block w-full text-center btn-primary">
                Start Free Trial
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            {[
              {
                question: 'Do I need a credit card to start?',
                answer: 'No, you can start your 14-day free trial without a credit card.',
              },
              {
                question: 'Can I change plans later?',
                answer: 'Yes, you can upgrade or downgrade your plan at any time from the dashboard.',
              },
              {
                question: 'What happens if I exceed my plan limits?',
                answer: 'You\'ll be notified before reaching your limit. You can upgrade your plan or purchase additional consultations.',
              },
              {
                question: 'Is my data secure?',
                answer: 'Yes, we use enterprise-grade encryption and are HIPAA compliant. Your data is never shared with third parties.',
              },
            ].map((faq, i) => (
              <div key={i} className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-xl text-gray-700 mb-6">
            Still have questions?
          </p>
          <Link href="mailto:support@drreport.com" className="btn-primary inline-block">
            Contact Support
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 DrReport Dental AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
