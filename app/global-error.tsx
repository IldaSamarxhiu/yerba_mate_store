"use client"

import { Button } from "@/components/ui/button"
import { RefreshCw, AlertTriangle } from "lucide-react"

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html>
      <body>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
          <div className="max-w-md w-full text-center">
            <div className="mb-8">
              <div className="h-24 w-24 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
                <AlertTriangle className="h-12 w-12 text-red-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Critical Error</h1>
              <p className="text-gray-600 mb-8">
                We're experiencing technical difficulties. Please try refreshing the page or contact support if the
                problem persists.
              </p>
            </div>

            <div className="space-y-4">
              <Button onClick={reset} className="w-full bg-green-600 hover:bg-green-700">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh Page
              </Button>

              <div className="pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-4">Emergency Contact:</p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-700">
                    Email:{" "}
                    <a href="mailto:support@yerbamatestore.com" className="text-green-600 hover:text-green-700">
                      support@yerbamatestore.com
                    </a>
                  </p>
                  <p className="text-sm text-gray-700">Phone: 1-800-YERBA-MATE</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  )
}
