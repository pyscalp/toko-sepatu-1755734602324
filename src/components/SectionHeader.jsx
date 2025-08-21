import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

/**
 * SectionHeader component for consistent section titles.
 * @param {object} props
 * @param {string} props.title - The main title of the section.
 * @param {string} [props.subtitle] - An optional subtitle.
 * @param {string} [props.className=''] - Additional CSS classes for the container.
 */
const SectionHeader = ({ title, subtitle, className = '' }) => {
  const headerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <motion.div
      className={cn('text-center mb-12', className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={headerVariants}
    >
      {subtitle && (
        <p className="text-primary-600 text-lg font-semibold mb-2">{subtitle}</p>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 leading-tight">
        {title}
      </h2>
    </motion.div>
  );
};

export default SectionHeader;