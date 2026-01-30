/**
 * WhatsApp utility functions
 * Generates WhatsApp URLs for CTA buttons
 */

import { companyConfig } from "@/config/company";

/**
 * Generate a WhatsApp URL with a custom message
 * @param message - Optional custom message. If not provided, uses default from config
 * @returns WhatsApp URL that opens in a new tab
 */
export function getWhatsAppURL(message?: string): string {
    const { whatsappNumber, whatsappDefaultMessage } = companyConfig;
    const finalMessage = message || whatsappDefaultMessage;
    const encodedMessage = encodeURIComponent(finalMessage);

    return `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
}

/**
 * Open WhatsApp in a new tab
 * @param message - Optional custom message
 */
export function openWhatsApp(message?: string): void {
    const url = getWhatsAppURL(message);
    window.open(url, '_blank', 'noopener,noreferrer');
}
