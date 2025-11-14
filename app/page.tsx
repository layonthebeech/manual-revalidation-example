'use client'

import { useState } from 'react'

export default function Home() {
  const [path, setPath] = useState('')
  const [endpoint, setEndpoint] = useState('')
  const [secret, setSecret] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  
  // Check if secret is available from environment variable
  const envSecret = process.env.NEXT_PUBLIC_REVALIDATE_SECRET
  const hasEnvSecret = !!envSecret

  const handleRevalidate = async () => {
    if (!path.trim()) {
      setMessage({ type: 'error', text: 'Please enter a path to revalidate' })
      return
    }

    setLoading(true)
    setMessage(null)

    try {
      // Use input override, then env var, then default
      const envEndpoint = process.env.NEXT_PUBLIC_REVALIDATE_ENDPOINT
      const targetEndpoint = endpoint.trim() || envEndpoint || '/api/revalidate'
      
      // Use manual input if provided, otherwise use env var
      const secretToUse = secret.trim() || envSecret || ''
      
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      }
      
      // Add secret header if provided
      if (secretToUse) {
        headers['x-revalidate-secret'] = secretToUse
      }
      
      const response = await fetch(targetEndpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({ path: path.trim() }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage({ type: 'success', text: data.message || 'Path revalidated successfully!' })
        setPath('')
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to revalidate path' })
      }
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error instanceof Error ? error.message : 'An error occurred while revalidating' 
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Manual Path Revalidation
        </h1>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="path" className="block text-sm font-medium text-gray-700 mb-2">
              Path to Revalidate
            </label>
            <input
              id="path"
              type="text"
              value={path}
              onChange={(e) => setPath(e.target.value)}
              placeholder="/example-page"
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="endpoint" className="block text-sm font-medium text-gray-700 mb-2">
              Endpoint (optional - overrides NEXT_PUBLIC_REVALIDATE_ENDPOINT env var)
            </label>
            <input
              id="endpoint"
              type="text"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              placeholder="/api/revalidate (default)"
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              disabled={loading}
            />
          </div>

          {!hasEnvSecret && (
            <div>
              <label htmlFor="secret" className="block text-sm font-medium text-gray-700 mb-2">
                Secret Token (required if REVALIDATE_SECRET env var is set)
              </label>
              <input
                id="secret"
                type="password"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                placeholder="Enter secret token"
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                disabled={loading}
              />
              <p className="mt-1 text-xs text-gray-500">
                Set NEXT_PUBLIC_REVALIDATE_SECRET env var to use secret automatically
              </p>
            </div>
          )}
          
          {hasEnvSecret && (
            <div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-md mb-3">
                <p className="text-sm text-blue-800">
                  ✓ Secret token loaded from environment variable
                </p>
              </div>
              <details className="text-sm">
                <summary className="cursor-pointer text-gray-600 hover:text-gray-800 mb-2">
                  Override secret token (optional)
                </summary>
                <input
                  id="secret-override"
                  type="password"
                  value={secret}
                  onChange={(e) => setSecret(e.target.value)}
                  placeholder="Enter secret token to override"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 mt-2"
                  disabled={loading}
                />
              </details>
            </div>
          )}

          <button
            onClick={handleRevalidate}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Revalidating...' : 'Revalidate Path'}
          </button>

          {message && (
            <div
              className={`p-3 rounded-md ${
                message.type === 'success'
                  ? 'bg-green-50 text-green-800 border border-green-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {message.text}
            </div>
          )}
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            {hasEnvSecret 
              ? 'Secret token is configured via NEXT_PUBLIC_REVALIDATE_SECRET environment variable.'
              : 'Set NEXT_PUBLIC_REVALIDATE_SECRET environment variable to automatically use a secret token, or enter it manually above.'
            }
          </p>
        </div>
      </div>
    </main>
  )
}

