import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "gray";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "gray",
  className = "",
}) => {
  const baseClasses =
    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide border transition-all duration-200";

  const variantClasses = {
    primary: "bg-primary-50 text-primary-700 border-primary-200 shadow-xs",
    secondary: "bg-secondary-100 text-secondary-700 border-secondary-200",
    success: "bg-success-50 text-success-700 border-success-200 shadow-xs",
    warning:
      "bg-warning-50 text-warning-700 border-warning-200 shadow-xs animate-pulse-subtle",
    danger: "bg-danger-50 text-danger-700 border-danger-200 shadow-xs",
    info: "bg-blue-50 text-blue-700 border-blue-200",
    gray: "bg-secondary-50 text-secondary-600 border-secondary-200",
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
};
