import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

/**
 * @typedef {object} GalleryImage
 * @property {string} src - The source URL of the image.
 * @property {string} alt - The alt text for the image.
 * @property {string} category - The category of the image.
 */

/**
 * GalleryGrid component to display images in a responsive grid.
 * @param {object} props
 * @param {GalleryImage[]} props.images - An array of image objects.
 * @param {(image: GalleryImage) => void} props.onImageClick - Callback when an image is clicked.
 * @param {string} [props.className=''] - Additional CSS classes.
 */
const GalleryGrid = ({ images, onImageClick, className = '' }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className={cn('grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6', className)}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {images.map((image, index) => (
        <motion.div
          key={index}
          className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onImageClick(image)}
        >
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <p className="text-white font-semibold text-lg">{image.alt}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default GalleryGrid;