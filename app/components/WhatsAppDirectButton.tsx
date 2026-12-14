"use client";

import React from "react";
import { buildDirectWhatsAppUrl } from "../utils/whatsapp";
import { trackEvent } from "../utils/analytics";

interface WhatsAppDirectButtonProps {
  label: string;
  message?: string;
  className?: string;
  trackingLocation?: string;
}

export function WhatsAppDirectButton({
  label,
  message,
  className = "",
  trackingLocation = "whatsapp_button",
}: WhatsAppDirectButtonProps) {
  const href = buildDirectWhatsAppUrl(message);

  const handleClick = () => {
    trackEvent("whatsapp_click", {
      button_location: trackingLocation,
      button_label: label,
    });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${className}`}
    >
      <span>{label}</span>
    </a>
  );
}