import BackButton from "@/components/back-button"

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <BackButton />
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">Last updated: {new Date().toLocaleDateString()}</p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Acceptance of Terms</h2>
            <p className="text-gray-700 mb-4">
              By accessing and using this website, you accept and agree to be bound by the terms and provision of this
              agreement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Products and Services</h2>
            <p className="text-gray-700 mb-4">
              All products are subject to availability. We reserve the right to discontinue any product at any time.
              Prices are subject to change without notice.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Orders and Payment</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>All orders are subject to acceptance and availability</li>
              <li>Payment must be received before products are shipped</li>
              <li>We accept major credit cards and PayPal</li>
              <li>Prices include applicable taxes</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Shipping and Delivery</h2>
            <p className="text-gray-700 mb-4">
              We ship to addresses within the United States. Shipping times vary by location and shipping method
              selected. Risk of loss passes to you upon delivery.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Returns and Refunds</h2>
            <p className="text-gray-700 mb-4">
              Items may be returned within 30 days of purchase in original condition. Refunds will be processed within
              5-7 business days of receiving returned items.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Information</h2>
            <p className="text-gray-700">
              For questions about these Terms of Service, contact us at{" "}
              <a href="mailto:legal@yerbamatestore.com" className="text-green-600 hover:text-green-700">
                legal@yerbamatestore.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
