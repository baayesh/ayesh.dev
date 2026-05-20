'use client';

import { motion } from 'framer-motion';
import React from 'react';

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant;
  icon?: React.ReactNode;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-indigo-500 text-white shadow-[0_16px_32px_-24px_rgba(99,102,241,0.8)] ring-1 ring-indigo-400/30 hover:bg-indigo-400",
  secondary:
    "border border-white/10 bg-white/5 text-white shadow-none hover:bg-white/10",
  ghost:
    "border border-white/10 bg-transparent text-white/80 hover:bg-white/10",
};

const Button = React.forwardRef<HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = "primary",
      className = "",
      children,
      icon,
      ...props
    },
    ref
  ) => {
    return (
      <motion.a
        ref={ref}
        className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${variantClasses[variant]} ${className}`}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
        {...(props as any)}
      >
        {children}
        {icon}
      </motion.a>
    );
  }
);

Button.displayName = "Button";

export default Button;
