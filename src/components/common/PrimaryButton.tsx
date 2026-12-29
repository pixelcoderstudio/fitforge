import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface PrimaryButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "lime" | "dark" | "white";
  size?: "sm" | "md" | "lg";
  showArrow?: boolean;
  icon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
  ariaLabel?: string;
}

export function PrimaryButton({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "lime",
  size = "md",
  showArrow = false,
  icon,
  disabled = false,
  className = "",
  fullWidth = false,
  ariaLabel,
}: PrimaryButtonProps) {
  const variants = {
    lime: "btn-shine bg-lime text-obsidian border border-lime hover:bg-[#d7ff75] hover:border-[#d7ff75] shadow-[0_0_0_rgba(198,255,61,0)] hover:shadow-[0_8px_30px_-8px_rgba(198,255,61,0.45)]",
    dark: "bg-obsidian text-white border border-obsidian hover:bg-graphite",
    white: "bg-white text-obsidian border border-white hover:bg-lime hover:border-lime",
  };

  const sizes = {
    sm: "px-4 py-2.5 text-xs",
    md: "px-6 py-3.5 text-xs sm:text-sm",
    lg: "px-7 py-4 sm:px-8 sm:py-4.5 text-sm",
  };

  const classes = `group inline-flex items-center justify-center gap-2.5 font-heading font-semibold uppercase tracking-[0.1em] rounded-sm transition-all duration-300 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none ${
    variants[variant]
  } ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`;

  const content = (
    <>
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} aria-label={ariaLabel}>
      {content}
    </button>
  );
}
