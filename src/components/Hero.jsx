import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

/**
 * Hero section component.
 * @param {object} props
 * @param {string} props.title - The main headline.
 * @param {string} props.description - The value proposition.
 * @param {string} props.ctaText - Text for the CTA button.
 * @param {string} props.ctaLink - Link for the CTA button.
 */
const Hero = ({ title, description, ctaText, ctaLink }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden bg-gradient-to-br from-primary-600 to-primary-800">
      {/* Background Image/Gradient */}
      <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'url(/images/shoe-pattern.svg)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary-600 to-primary-800 opacity-80"></div>

      <div className="relative z-10 text-white px-4 max-w-4xl mx-auto">
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {title.split(' ').map((word, i) => (
            <motion.span key={i} className="inline-block mr-2" variants={itemVariants}>
              {word}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          className="text-lg sm:text-xl lg:text-2xl mb-8 opacity-90"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
        >
          {description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6, ease: 'easeOut' }}
        >
          <Link to={ctaLink}>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
              {ctaText}
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;