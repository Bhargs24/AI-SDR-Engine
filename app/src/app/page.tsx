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
      <div className="max-w-2xl">
        {/* Clean Header */}
        <div className="mb-12">
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 mb-2">
            Generate Campaign
          </h1>
          <p className="text-sm text-neutral-600">
            Define your ideal customer profile to generate personalized outreach messages
          </p>
        </div>

        {/* Clean Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Industry */}
          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-2">
              Industry
            </label>
            <select
              required
              value={formData.industry}
              onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent transition-shadow"
            >
              <option value="">Select industry</option>
              <option value="saas">B2B SaaS</option>
              <option value="agency">Agency & Consulting</option>
              <option value="software">Software & Technology</option>
              <option value="marketing">Marketing Services</option>
            </select>
          </div>

          {/* Target Persona */}
          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-2">
              Target Persona
            </label>
            <input
              type="text"
              required
              placeholder="Head of Growth, VP Sales, CRO"
              value={formData.persona}
              onChange={(e) => setFormData({ ...formData, persona: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent transition-shadow"
            />
          </div>

          {/* Two column layout for Region and Count */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">
                Region
              </label>
              <input
                type="text"
                placeholder="United States"
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent transition-shadow"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">
                Lead Count
              </label>
              <input
                type="number"
                min="1"
                max="50"
                value={formData.count}
                onChange={(e) => setFormData({ ...formData, count: parseInt(e.target.value) })}
                className="w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent transition-shadow"
              />
            </div>
          </div>

          {/* Tone - Optional */}
          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-2">
              Writing Style <span className="text-neutral-500 font-normal">(Optional)</span>
            </label>
            <textarea
              rows={3}
              placeholder="Paste a sample message to match your tone..."
              value={formData.tone}
              onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent transition-shadow resize-none"
            />
          </div>

          {/* Mode Toggle - Minimal Radio */}
          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-3">
              Data Source
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="relative cursor-pointer">
                <input
                  type="radio"
                  value="cached"
                  checked={formData.mode === 'cached'}
                  onChange={(e) => setFormData({ ...formData, mode: 'cached' })}
                  className="peer sr-only"
                />
                <div className="px-4 py-3 border border-neutral-300 rounded-lg peer-checked:border-neutral-900 peer-checked:bg-neutral-50 transition-all">
                  <div className="text-sm font-medium text-neutral-900 mb-0.5">Cached</div>
                  <div className="text-xs text-neutral-500">Pre-verified sample data</div>
                </div>
              </label>
              <label className="relative cursor-pointer">
                <input
                  type="radio"
                  value="live"
                  checked={formData.mode === 'live'}
                  onChange={(e) => setFormData({ ...formData, mode: 'live' })}
                  className="peer sr-only"
                />
                <div className="px-4 py-3 border border-neutral-300 rounded-lg peer-checked:border-neutral-900 peer-checked:bg-neutral-50 transition-all">
                  <div className="text-sm font-medium text-neutral-900 mb-0.5">Live</div>
                  <div className="text-xs text-neutral-500">Real-time API enrichment</div>
                </div>
              </label>
            </div>
          </div>

          {/* Submit Button - Clean Black */}
          <button
            type="submit"
            disabled={isGenerating}
            className="w-full bg-neutral-900 text-white text-sm font-medium py-2.5 px-4 rounded-lg hover:bg-neutral-800 disabled:bg-neutral-300 disabled:cursor-not-allowed transition-colors"
          >
            {isGenerating ? 'Generating...' : 'Generate Campaign'}
          </button>
        </form>

        {/* Minimal Stats */}
        <div className="mt-16 pt-8 border-t border-neutral-200">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-2xl font-semibold text-neutral-900 mb-1">&lt;3min</div>
              <div className="text-xs text-neutral-500">Generation</div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-neutral-900 mb-1">3x</div>
              <div className="text-xs text-neutral-500">Variants</div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-neutral-900 mb-1">90%+</div>
              <div className="text-xs text-neutral-500">Quality</div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
