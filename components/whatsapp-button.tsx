"use client"

import { MessageCircle } from "lucide-react"

interface WhatsAppButtonProps {
    phoneNumber?: string
    message?: string
}

export function WhatsAppButton({
    phoneNumber = "233257669095",
    message = "Hello! I'd like to book an auto service at Lil Shurface.",
}: WhatsAppButtonProps) {
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#20b858] text-white font-semibold px-4 py-3 rounded-full shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:scale-105 group"
        >
            <MessageCircle className="w-5 h-5 flex-shrink-0" />
            <span className="hidden sm:inline text-sm whitespace-nowrap">Chat with us</span>
        </a>
    )
}
