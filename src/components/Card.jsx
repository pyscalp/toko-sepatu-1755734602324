import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

/**
 * Reusable Card component.
 * @param {object} props
 * @param {React.ReactNode} props.children - The content of the card.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {boolean} [props.hoverEffect=false] - If true, adds a subtle hover effect.
 * @param {import('framer-motion').HTMLMotionProps<'div'>} [props.rest] - Other motion div props.
 */
const Card = ({ children, className = '', hoverEffect = false, ...rest }) => {
  return (
    <motion.div
      className={cn(
        'bg-white rounded-lg shadow-md p-6',
        hoverEffect && 'hover:shadow-lg transition-shadow duration-300',
        className
      )}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

export default Card;