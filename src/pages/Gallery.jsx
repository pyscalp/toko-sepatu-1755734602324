import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import GalleryGrid from '../components/GalleryGrid';
import Lightbox from '../components/Lightbox';

const Gallery = () => {
  const allImages = [
    { src: '/images/shoe1.svg', alt: 'Sneakers Modern', category: 'Sneakers' },
    { src: '/images/shoe2.svg', alt: 'Sepatu Formal Kulit', category: 'Formal' },
    { src: '/images/shoe3.svg', alt: 'Boots Hiking', category: 'Boots' },
    { src: '/images/shoe4.svg', alt: 'Sepatu Lari Ringan', category: 'Sport' },
    { src: '/images/shoe5.svg', alt: 'Sandal Musim Panas', category: 'Sandal' },
    { src: '/images/shoe6.svg', alt: 'High Heels Elegan', category: 'Heels' },
    { src: 'https://via.placeholder.com/400x300/60a5fa/ffffff?text=Sneaker+Classic', alt: 'Sneaker Classic', category: 'Sneakers' },
    { src: 'https://via.placeholder.com/400x300/3b82f6/ffffff?text=Loafers+Casual', alt: 'Loafers Casual', category: 'Formal' },
    { src: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Winter+Boots', alt: 'Winter Boots', category: 'Boots' },
    { src: 'https://via.placeholder.com/400x300/1d4ed8/ffffff?text=Running+Shoes', alt: 'Running Shoes', category: 'Sport' },
  ];

  const categories = ['Semua', 'Sneakers', 'Formal', 'Boots', 'Sport', 'Sandal', 'Heels'];
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages = selectedCategory === 'Semua'
    ? allImages
    : allImages.filter(image => image.category === selectedCategory);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-secondary-50 py-16">
      <div className="container mx-auto px-4">
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <SectionHeader
            subtitle="Koleksi Kami"
            title="Jelajahi Galeri Sepatu Terbaik"
          />

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200
                  ${selectedCategory === category
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-white text-secondary-700 hover:bg-primary-100 hover:text-primary-700 border border-secondary-200'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <GalleryGrid images={filteredImages} onImageClick={setSelectedImage} />
        </motion.section>
      </div>

      <Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
    </div>
  );
};

export default Gallery;