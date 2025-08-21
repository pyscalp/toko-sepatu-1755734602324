import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import { Package, Truck, ShoppingCart } from 'lucide-react';

const Home = () => {
  const services = [
    {
      icon: <Package />,
      title: 'Koleksi Terbaru',
      description: 'Temukan tren sepatu terkini dari merek-merek ternama.',
    },
    {
      icon: <Truck />,
      title: 'Pengiriman Cepat',
      description: 'Pesanan Anda akan tiba dengan aman dan tepat waktu.',
    },
    {
      icon: <ShoppingCart />,
      title: 'Belanja Mudah',
      description: 'Pengalaman belanja online yang nyaman dan aman.',
    },
  ];

  const testimonials = [
    {
      quote: 'Sepatu dari Toko Sepatu sangat nyaman dan stylish! Pelayanannya juga cepat.',
      author: 'Andi Pratama',
      role: 'Pelanggan Setia',
      rating: 5,
    },
    {
      quote: 'Kualitasnya tidak diragukan lagi. Saya sudah beberapa kali beli di sini dan selalu puas.',
      author: 'Budi Santoso',
      role: 'Pembeli Online',
      rating: 5,
    },
    {
      quote: 'Pilihan sepatunya banyak, dari kasual sampai formal ada semua. Rekomendasi banget!',
      author: 'Citra Dewi',
      role: 'Fashion Enthusiast',
      rating: 4,
    },
  ];

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-secondary-50">
      <Hero
        title="Langkah Anda, Gaya Kami"
        description="Temukan koleksi sepatu terbaik yang memadukan kenyamanan, kualitas, dan gaya untuk setiap momen dalam hidup Anda."
        ctaText="Lihat Koleksi"
        ctaLink="/gallery"
      />

      {/* Services Preview */}
      <motion.section
        className="container mx-auto px-4 py-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <SectionHeader
          subtitle="Layanan Kami"
          title="Apa yang Kami Tawarkan"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} icon={service.icon} title={service.title} description={service.description} />
          ))}
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section
        className="bg-primary-50 py-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4">
          <SectionHeader
            subtitle="Kata Mereka"
            title="Apa Kata Pelanggan Kami"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                author={testimonial.author}
                role={testimonial.role}
                rating={testimonial.rating}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section
        className="bg-primary-700 text-white py-16 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Siap Melangkah dengan Gaya Baru?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Jelajahi koleksi lengkap kami dan temukan sepatu impian Anda hari ini!
          </p>
          <Link to="/gallery">
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary-700">
              Mulai Belanja Sekarang
            </Button>
          </Link>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;