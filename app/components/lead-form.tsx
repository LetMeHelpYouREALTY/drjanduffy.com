'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { trackLead, trackCompleteRegistration } from '@/lib/config/analytics'

interface LeadFormProps {
  source: string
  onSubmit?: (data: LeadFormData) => void
  buttonText?: string
  showAddress?: boolean
}

export interface LeadFormData {
  name: string
  email: string
  phone: string
  address?: string
}

export default function LeadForm({
  source,
  onSubmit,
  buttonText = 'Request a listing review',
  showAddress = true,
}: LeadFormProps) {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    email: '',
    phone: '',
    address: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Track lead
      trackLead(source)

      // Submit to API
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          source,
        }),
      })

      if (response.ok) {
        trackCompleteRegistration(source)
        setSubmitted(true)
        if (onSubmit) {
          onSubmit(formData)
        }
      }
    } catch (error) {
      console.error('Error submitting lead:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="border border-stone-300 bg-[#f3efe6] p-8 text-center">
        <h3 className="font-display text-3xl font-normal text-stone-950">
          Received
        </h3>
        <p className="mt-3 text-stone-700">
          We will call within one business day about the expired listing.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          type="text"
          placeholder="Your Name"
          required
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          className="w-full border border-stone-300 bg-white px-4 py-3 text-stone-950 focus:border-stone-950 focus:outline-none"
        />
      </div>
      <div>
        <input
          type="email"
          placeholder="Your Email"
          required
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          className="w-full border border-stone-300 bg-white px-4 py-3 text-stone-950 focus:border-stone-950 focus:outline-none"
        />
      </div>
      <div>
        <input
          type="tel"
          placeholder="Your Phone"
          required
          value={formData.phone}
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
          className="w-full border border-stone-300 bg-white px-4 py-3 text-stone-950 focus:border-stone-950 focus:outline-none"
        />
      </div>
      {showAddress && (
        <div>
          <input
            type="text"
            placeholder="Property Address (Optional)"
            value={formData.address}
            onChange={(e) =>
              setFormData({ ...formData, address: e.target.value })
            }
            className="w-full border border-stone-300 bg-white px-4 py-3 text-stone-950 focus:border-stone-950 focus:outline-none"
          />
        </div>
      )}
      <Button
        type="submit"
        disabled={isSubmitting}
        variant="cta"
        className="w-full bg-stone-950 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-white hover:bg-stone-800"
      >
        {isSubmitting ? 'Sending' : buttonText}
      </Button>
    </form>
  )
}

