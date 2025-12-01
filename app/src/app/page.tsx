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
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">Generate Campaign</h2>
          <p className="text-slate-600 text-lg">
            Define your ICP and generate personalized multichannel outreach in under 3 minutes
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200/60 p-10">

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Industry */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                Industry <span className="text-rose-500">*</span>
              </label>
              <select
                required
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-900 font-medium shadow-sm hover:border-slate-400"
              >
                <option value="">Select industry...</option>
                <option value="saas">B2B SaaS</option>
                <option value="agency">Agency & Consulting</option>
                <option value="software">Software & Tech</option>
                <option value="marketing">Marketing Services</option>
              </select>
            </div>

            {/* Persona */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                Target Persona <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Head of Growth, VP of Sales, CRO"
                value={formData.persona}
                onChange={(e) => setFormData({ ...formData, persona: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder:text-slate-400 text-slate-900 shadow-sm hover:border-slate-400"
              />
            </div>

            {/* Region */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                Region
              </label>
              <input
                type="text"
                placeholder="e.g., United States, Europe, Global"
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder:text-slate-400 text-slate-900 shadow-sm hover:border-slate-400"
              />
            </div>

            {/* Output Count */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                Number of Leads
              </label>
              <input
                type="number"
                min="1"
                max="50"
                value={formData.count}
                onChange={(e) => setFormData({ ...formData, count: parseInt(e.target.value) })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-900 shadow-sm hover:border-slate-400"
              />
            </div>

            {/* Tone of Voice */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                Tone of Voice <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <textarea
                rows={4}
                placeholder="Paste a sample email to match your founder's tone..."
                value={formData.tone}
                onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder:text-slate-400 text-slate-900 shadow-sm hover:border-slate-400 resize-none"
              />
              <p className="text-xs text-slate-500 mt-2 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                AI will analyze and match this writing style
              </p>
            </div>

            {/* Mode Toggle */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Generation Mode
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label className="relative cursor-pointer">
                  <input
                    type="radio"
                    value="cached"
                    checked={formData.mode === 'cached'}
                    onChange={(e) => setFormData({ ...formData, mode: 'cached' })}
                    className="peer sr-only"
                  />
                  <div className="px-5 py-4 border-2 border-slate-300 rounded-xl peer-checked:border-blue-500 peer-checked:bg-blue-50 transition-all hover:border-slate-400 peer-checked:shadow-md">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <div className="w-5 h-5 rounded-full border-2 border-slate-400 peer-checked:border-blue-500 peer-checked:bg-blue-500 flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100"></div>
                        </div>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 mb-1">Cached <span className="text-xs text-emerald-600 font-medium ml-1.5">⚡ Fast</span></div>
                        <div className="text-xs text-slate-600">~3 minutes • Pre-verified data</div>
                      </div>
                    </div>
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
                  <div className="px-5 py-4 border-2 border-slate-300 rounded-xl peer-checked:border-blue-500 peer-checked:bg-blue-50 transition-all hover:border-slate-400 peer-checked:shadow-md">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <div className="w-5 h-5 rounded-full border-2 border-slate-400 peer-checked:border-blue-500 peer-checked:bg-blue-500 flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100"></div>
                        </div>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 mb-1">Live <span className="text-xs text-amber-600 font-medium ml-1.5">🔄 Real-time</span></div>
                        <div className="text-xs text-slate-600">~5 minutes • API calls for 1-2 leads</div>
                      </div>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-4 px-8 rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:from-slate-400 disabled:to-slate-400 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 disabled:shadow-none transform hover:-translate-y-0.5 active:translate-y-0"
            >
              {isGenerating ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Generating Campaign...</span>
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2.5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Generate Leads + Outreach Pack</span>
                </span>
              )}
            </button>
          </form>
        </div>

        {/* Quick Stats */}
        <div className="mt-10 grid grid-cols-3 gap-5">
          <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-2xl shadow-md shadow-slate-200/50 border border-slate-200/60 p-6 text-center hover:shadow-lg transition-shadow">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-1.5">&lt; 3 min</div>
            <div className="text-sm font-medium text-slate-600">Generation Time</div>
          </div>
          <div className="bg-gradient-to-br from-white to-indigo-50/50 rounded-2xl shadow-md shadow-slate-200/50 border border-slate-200/60 p-6 text-center hover:shadow-lg transition-shadow">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-1.5">3 variants</div>
            <div className="text-sm font-medium text-slate-600">Per Lead</div>
          </div>
          <div className="bg-gradient-to-br from-white to-emerald-50/50 rounded-2xl shadow-md shadow-slate-200/50 border border-slate-200/60 p-6 text-center hover:shadow-lg transition-shadow">
            <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-1.5">90%+</div>
            <div className="text-sm font-medium text-slate-600">Quality Score</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
