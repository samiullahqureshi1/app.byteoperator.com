"use client";

import React from "react";
import { Mail, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

interface ContactUsButtonProps {
  label?: string;
  defaultTopic?: string;
  className?: string;
  showIcon?: boolean;
  showArrow?: boolean;
  onAfterClick?: () => void;
}

export function ContactUsButton({
  label = "Contact Us",
  defaultTopic,
  className,
  showIcon = true,
  showArrow = false,
  onAfterClick,
}: ContactUsButtonProps) {
  const email = siteConfig.contact.email;
  const subject = defaultTopic
    ? `Inquiry: ${defaultTopic} — ByteOperator Apps`
    : "Inquiry — ByteOperator Apps";
  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(subject)}`;

  return (
    <a
      href={mailtoHref}
      onClick={() => onAfterClick?.()}
      className={
        className ||
        "inline-flex items-center justify-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none cursor-pointer"
      }
    >
      {showIcon && <Mail className="w-4 h-4 shrink-0" />}
      <span>{label}</span>
      {showArrow && <ArrowRight className="w-4 h-4 shrink-0" />}
    </a>
  );
}
