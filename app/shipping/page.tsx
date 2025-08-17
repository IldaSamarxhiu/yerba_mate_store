import BackButton from "@/components/back-button"

export default function ShippingReturns() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <BackButton />
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Shipping & Returns</h1>
        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-900 mb-6">Shipping Information</h2>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Shipping Options</h3>
              <div className="bg-gray-50 p-6 rounded-lg">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex justify-between">
                    <span>Standard Shipping (5-7 business days)</span>
                    <span className="font-semibold">$5.99</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Express Shipping (2-3 business days)</span>
                    <span className="font-semibold">$12.99</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Overnight Shipping (1 business day)</span>
                    <span className="font-semibold">$24.99</span>
                  </li>
                  <li className="flex justify-between border-t pt-3">
                    <span className="font-semibold">Free Shipping on orders over $75</span>
                    <span className="font-semibold text-green-600">FREE</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Processing Time</h3>
              <p className="text-gray-700 mb-4">
                Orders are typically processed within 1-2 business days. You will receive a tracking number via email
                once your order ships.
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">International Shipping</h3>
              <p className="text-gray-700 mb-4">
                Currently, we only ship within the United States. International shipping will be available soon.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-900 mb-6">Returns & Exchanges</h2>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Return Policy</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Items can be returned within 30 days of delivery</li>
                <li>Products must be in original, unused condition</li>
                <li>Original packaging and tags must be included</li>
                <li>Custom or personalized items cannot be returned</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">How to Return</h3>
              <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                <li>Contact our customer service team</li>
                <li>Receive your return authorization and shipping label</li>
                <li>Package items securely with original packaging</li>
                <li>Ship using the provided return label</li>
              </ol>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Refunds</h3>
              <p className="text-gray-700 mb-4">
                Refunds are processed within 5-7 business days after we receive your returned items. Original shipping
                costs are non-refundable unless the return is due to our error.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-gray-900 mb-6">Contact Us</h2>
            <p className="text-gray-700 mb-4">Have questions about shipping or returns? We're here to help!</p>
            <div className="bg-green-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-2">
                <strong>Email:</strong>{" "}
                <a href="mailto:support@yerbamatestore.com" className="text-green-600 hover:text-green-700">
                  support@yerbamatestore.com
                </a>
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Phone:</strong> 1-800-YERBA-MATE
              </p>
              <p className="text-gray-700">
                <strong>Hours:</strong> Monday - Friday, 9 AM - 6 PM EST
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
