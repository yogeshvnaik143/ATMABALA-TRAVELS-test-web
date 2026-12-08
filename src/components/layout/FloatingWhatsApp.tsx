import React from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, getContextualWhatsAppMessage } from '../../utils/businessLogic';

export function FloatingWhatsApp() {
  const location = useLocation();
  const message = getContextualWhatsAppMessage(location.pathname);
  const href = buildWhatsAppUrl(message);

  const label = location.pathname.startsWith('/travels')
    ? 'WhatsApp Cab Quote'
    : location.pathname.startsWith('/stays') || location.pathname.startsWith('/rooms')
    ? 'WhatsApp Room Desk'
    : location.pathname.startsWith('/insurance')
    ? 'WhatsApp Policy Desk'
    : location.pathname.startsWith('/digital')
    ? 'WhatsApp Digital Desk'
    : 'WhatsApp Desk';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-5 right-5 z-30 inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-4 text-xs font-bold text-black shadow-lg transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden whitespace-nowrap sm:inline">{label}</span>
    </a>
  );
}
