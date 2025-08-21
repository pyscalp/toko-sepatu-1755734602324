// src/components/Lightbox.jsx
import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * @typedef {object} LightboxImage
 * @property {string} src - The source URL of the image.
 * @property {string} alt - The alt text for the image.
 */

/**
 * Lightbox component for displaying a single image in a modal.
 * @param {object} props
 * @param {LightboxImage | null} props.image - The image object to display, or null if closed.
 * @param {() => void} props.onClose - Callback function to close the lightbox.
 */
const Lightbox = ({ image, onClose }) => {
  const ref = useRef(null);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (typeof window !== 'undefined') {
      if (image) {
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleEscape);
      } else {
        document.body.style.overflow = 'unset';
      }
    }

    return () => {
      if (typeof window !== 'undefined') {
        document.body.style.overflow = 'unset';
        window.removeEventListener('keydown', handleEscape);
      }
    };
  }, [image, onClose]);

  const handleOverlayClick = (e) => {
    if (ref.current && !ref.current.contains(e.target)) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleOverlayClick}
        >
          <motion.div
            ref={ref}
            className="relative bg-white rounded-lg p-4 max-w-3xl max-h-[90vh] overflow-hidden"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          >
            <button
              onClick={onClose}
              className="absolute top-2 right-2 text-secondary-700 hover:text-secondary-900 bg-white rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>
            <img
              src={image.src}
              alt={image.alt}
              className="max-w-full max-h-[80vh] object-contain rounded-md"
            />
            <p className="text-center text-secondary-800 mt-2 font-medium">{image.alt}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;