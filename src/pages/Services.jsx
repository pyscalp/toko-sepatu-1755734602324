import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { Package, Truck, ShoppingCart, Settings, Zap, Star } from 'lucide-react';

const Services = () => {
  const servicesList = [
    {
      icon: <Package />,
      title: 'Koleksi Eksklusif',
      description: 'Akses ke koleksi sepatu edisi terbatas dan desain unik yang tidak ditemukan di tempat lain.',
    },
    {
      icon: <Truck />,
      title: 'Pengiriman Prioritas',
      description: 'Nikmati pengiriman super cepat untuk pesanan Anda, langsung ke pintu rumah Anda.',
    },
    {
      icon: <ShoppingCart />,
      title: 'Personal Shopper',
      description: 'Dapatkan rekomendasi sepatu yang disesuaikan dengan gaya dan kebutuhan Anda dari ahli kami.',
    },
    {
      icon: <Settings />,
      title: 'Perawatan Sepatu',
      description: 'Layanan profesional untuk membersihkan, memperbaiki, dan merawat sepatu kesayangan Anda.',
    },
    {
      icon: <Zap />,
      title: 'Custom Design',
      description: 'Wujudkan sepatu impian Anda dengan layanan desain kustom kami yang inovatif.',
    },
    {
      icon: <Star />,
      title: 'Garansi Kepuasan',
      description: 'Kami menjamin kepuasan Anda dengan setiap pembelian atau uang kembali.',
    },
  ];

  const pricingTiers = [
    {
      name: 'Basic',
      price: 'Rp 50.000',
      features: ['Perawatan Dasar', 'Pembersihan Reguler', 'Pengkilap Sepatu'],
      buttonText: 'Pilih Basic',
    },
    {
      name: 'Premium',
      price: 'Rp 150.000',
      features: ['Perawatan Lengkap', 'Pembersihan Mendalam', 'Perbaikan Minor', 'Anti Air Coating'],
      buttonText: 'Pilih Premium',
      highlight: true,
    },
    {
      name: 'Luxury',
      price: 'Rp 300.000',
      features: ['Perawatan Eksklusif', 'Restorasi Penuh', 'Custom Treatment', 'Antar Jemput Gratis'],
      buttonText: 'Pilih Luxury',
    },
  ];

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-secondary-50 py-16">
      <div className="container mx-auto px-4">
        {/* Services List */}
        <motion.section
          className="mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <SectionHeader
            subtitle="Layanan Kami"
            title="Solusi Lengkap untuk Sepatu Anda"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </motion.section>

        {/* Pricing */}
        <motion.section
          className="mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <SectionHeader
            subtitle="Harga Layanan"
            title="Pilih Paket yang Sesuai Kebutuhan Anda"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <div
                key={index}
                className={`bg-white rounded-lg shadow-lg p-8 text-center flex flex-col ${
                  tier.highlight ? 'border-2 border-primary-600 scale-105' : ''
                }`}
              >
                <h3 className="text-2xl font-bold text-secondary-900 mb-4">{tier.name}</h3>
                <p className="text-4xl font-extrabold text-primary-600 mb-6">
                  {tier.price}
                  <span className="text-lg text-secondary-500">/bulan</span>
                </p>
                <ul className="text-secondary-700 space-y-3 mb-8 flex-grow">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant={tier.highlight ? 'primary' : 'outline'} fullWidth>
                  {tier.buttonText}
                </Button>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Features */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <SectionHeader
            subtitle="Keunggulan Kami"
            title="Mengapa Memilih Toko Sepatu?"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://via.placeholder.com/600x400/2563eb/ffffff?text=Why+Choose+Us"
                alt="Why Choose Us"
                className="rounded-lg shadow-lg w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            <ul className="space-y-6 text-secondary-700 text-lg">
              <li className="flex items-start">
                <Check size={24} className="text-primary-600 mr-3 mt-1 flex-shrink-0" />
                <span>Koleksi Terlengkap: Dari sneakers hingga formal, kami punya semuanya.</span>
              </li>
              <li className="flex items-start">
                <Check size={24} className="text-primary-600 mr-3 mt-1 flex-shrink-0" />
                <span>Jaminan Kualitas: Setiap sepatu melewati kontrol kualitas ketat.</span>
              </li>
              <li className="flex items-start">
                <Check size={24} className="text-primary-600 mr-3 mt-1 flex-shrink-0" />
                <span>Harga Kompetitif: Dapatkan nilai terbaik untuk uang Anda.</span>
              </li>
              <li className="flex items-start">
                <Check size={24} className="text-primary-600 mr-3 mt-1 flex-shrink-0" />
                <span>Dukungan Pelanggan 24/7: Kami selalu siap membantu Anda.</span>
              </li>
            </ul>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

// Import Check icon
import { Check } from 'lucide-react';

export default Services;