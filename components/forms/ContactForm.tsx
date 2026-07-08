'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Send } from 'lucide-react'

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'general',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: 'general',
          message: '',
        })
        setTimeout(() => setStatus('idle'), 3000)
      } else {
        throw new Error('Failed to send message')
      }
    } catch (error) {
      setStatus('error')
      setErrorMessage(
        error instanceof Error ? error.message : 'An error occurred'
      )
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      {/* Status Messages */}
      {status === 'success' && (
        <div className="p-4 bg-[rgba(16,185,129,0.1)] border border-[#10B981] rounded-lg text-[#10B981]">
          Message sent successfully! I&apos;ll get back to you soon.
        </div>
      )}
      {status === 'error' && (
        <div className="p-4 bg-[rgba(239,68,68,0.1)] border border-[#EF4444] rounded-lg text-[#FCA5A5]">
          {errorMessage}
        </div>
      )}

      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-heading-cyber font-medium mb-2">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 glass rounded-lg text-heading-cyber placeholder-body-cyber focus:outline-none focus:ring-2 focus:ring-[#C084FC] smooth-transition"
          placeholder="Your name"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-heading-cyber font-medium mb-2">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 glass rounded-lg text-heading-cyber placeholder-body-cyber focus:outline-none focus:ring-2 focus:ring-[#C084FC] smooth-transition"
          placeholder="you@example.com"
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-heading-cyber font-medium mb-2">
          Phone Number (Optional)
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-3 glass rounded-lg text-heading-cyber placeholder-body-cyber focus:outline-none focus:ring-2 focus:ring-[#C084FC] smooth-transition"
          placeholder="+91 XXXXXXXXXX"
        />
      </div>

      {/* Service */}
      <div>
        <label htmlFor="service" className="block text-heading-cyber font-medium mb-2">
          Service Interested In
        </label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full px-4 py-3 glass rounded-lg text-heading-cyber focus:outline-none focus:ring-2 focus:ring-[#C084FC] smooth-transition"
        >
          <option value="general">General Inquiry</option>
          <option value="seo-audit">SEO Audit</option>
          <option value="on-page">On-Page SEO</option>
          <option value="off-page">Off-Page SEO</option>
          <option value="technical">Technical SEO</option>
          <option value="content">Content Optimization</option>
          <option value="email-marketing">Email Marketing</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-heading-cyber font-medium mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-4 py-3 glass rounded-lg text-heading-cyber placeholder-body-cyber focus:outline-none focus:ring-2 focus:ring-[#C084FC] smooth-transition resize-none"
          placeholder="Tell me about your project..."
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        size="lg"
        disabled={status === 'loading'}
        className="w-full group"
      >
        {status === 'loading' ? 'Sending...' : 'Send Message'}
        {status !== 'loading' && (
          <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 smooth-transition" />
        )}
      </Button>
    </form>
  )
}
