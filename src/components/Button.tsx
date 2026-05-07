'use client'

/**
 * Button Component
 * Reusable button with primary, outline, and ghost variants
 */

import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  className?: string
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  children,
  ...props
}: ButtonProps) {
  const baseStyles = 'font-inter font-semibold transition-colors duration-200 rounded-lg'

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  const variantStyles = {
    primary: `bg-tigmi-terracotta text-tigmi-sand hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed`,
    outline: `border-2 border-tigmi-gold text-tigmi-gold hover:bg-tigmi-gold hover:text-tigmi-dark disabled:opacity-50 disabled:cursor-not-allowed`,
    ghost: `text-tigmi-stone hover:text-tigmi-terracotta disabled:opacity-50 disabled:cursor-not-allowed`,
  }

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
