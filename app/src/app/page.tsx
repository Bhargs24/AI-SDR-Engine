'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'

export default function LaunchpadPage() {
  const [formData, setFormData] = useState({
    industry: '',
    persona: '',
    region: '',
    count: 10,
    tone: '',
    mode: 'cached' as 'cached' | 'live'
  })

  const [isGenerating, setIsGenerating] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsGenerating(true)

    try {
      const response = await fetch('/api/generate-campaign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        const data = await response.json()
        console.log('Campaign generated:', data)
        // Redirect to feed page to show progress
        window.location.href = '/feed?runId=' + data.runId
      }
    } catch (error) {
      console.error('Error generating campaign:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Generate Outreach Campaign</h2>
            <p className="text-gray-600">
              Enter your ICP details to generate personalized multichannel outreach in under 3 minutes
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Industry */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Industry <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select industry...</option>
                <option value="saas">SaaS</option>
                <option value="agency">Agency</option>
                <option value="software">Software</option>
                <option value="marketing">Marketing</option>
              </select>
            </div>

            {/* Persona */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Persona <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Head of Growth, VP of Sales, CRO"
                value={formData.persona}
                onChange={(e) => setFormData({ ...formData, persona: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Region */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Region
              </label>
              <input
                type="text"
                placeholder="e.g., United States, Europe, Global"
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Output Count */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Leads
              </label>
              <input
                type="number"
                min="1"
                max="50"
                value={formData.count}
                onChange={(e) => setFormData({ ...formData, count: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Tone of Voice */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tone of Voice (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Paste a sample email to match your founder's tone..."
                value={formData.tone}
                onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                AI will analyze and match this writing style
              </p>
            </div>

            {/* Mode Toggle */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Generation Mode
              </label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="cached"
                    checked={formData.mode === 'cached'}
                    onChange={(e) => setFormData({ ...formData, mode: 'cached' })}
                    className="mr-2"
                  />
                  <span className="text-sm">
                    Cached (Fast, ~3 min)
                    <span className="block text-xs text-gray-500">Pre-verified sample data</span>
                  </span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="live"
                    checked={formData.mode === 'live'}
                    onChange={(e) => setFormData({ ...formData, mode: 'live' })}
                    className="mr-2"
                  />
                  <span className="text-sm">
                    Live (Slower, ~5 min)
                    <span className="block text-xs text-gray-500">Real API calls for 1-2 leads</span>
                  </span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isGenerating ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating Campaign...
                </span>
              ) : (
                '🚀 Generate Leads + Outreach Pack'
              )}
            </button>
          </form>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">&lt; 3 min</div>
            <div className="text-sm text-gray-600">Generation Time</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">3 variants</div>
            <div className="text-sm text-gray-600">Per Lead</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">90%+</div>
            <div className="text-sm text-gray-600">Quality Score</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
