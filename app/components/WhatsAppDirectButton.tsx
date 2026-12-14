"use client";

import React from "react";
import { buildDirectWhatsAppUrl } from "../utils/whatsapp";

interface WhatsAppDirectButtonProps {
  label: string;
  message?: string;
  className?: string;
}

export function WhatsAppDirectButton({
  label,
  message,
  className = "",
}: WhatsAppDirectButtonProps) {
  const href = buildDirectWhatsAppUrl(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${className}`}
    >
      <span>{label}</span>
    </a>
  );
}