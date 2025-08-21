import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

/**
 * @typedef {'primary' | 'secondary' | 'outline' | 'ghost'} ButtonVariant
 * @typedef {'sm' | 'md' | 'lg'} ButtonSize
 */

/**
 * Reusable Button component.
 * @param {object} props
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {ButtonVariant} [props.variant='primary'] - The visual style of the button.
 * @param {ButtonSize} [props.size='md'] - The size of the button.
 * @param {boolean} [props.fullWidth=false] - If true, the button will take full width.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ButtonHTMLAttributes<HTMLButtonElement>} [props.rest] - Other button HTML attributes.
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...rest
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantStyles = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500',
    secondary: 'bg-secondary-600 text-white hover:bg-secondary-700 focus:ring-secondary-500',
    outline: 'bg-transparent border border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500',
    ghost: 'bg-transparent text-primary-600 hover:bg-primary-50 focus:ring-primary-500',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        fullWidth && 'w-full',
        className
      )}
      {...rest}
    >
      {children}
    </motion.button>
  );
};

export default Button;