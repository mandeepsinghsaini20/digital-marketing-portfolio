'use client'

import { MessageCircle } from 'lucide-react'

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/918837568784"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-r from-[#25D366] to-[#128C7E] rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl hover:scale-110 smooth-transition group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="absolute -left-32 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#5B21B6] via-[#7C3AED] to-[#A855F7] text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 smooth-transition pointer-events-none">
        Chat with us
      </span>
    </a>
  )
}
